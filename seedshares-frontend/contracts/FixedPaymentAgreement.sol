// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/security/Pausable.sol";

// Forward declaration for the factory interface
interface IFPGFactory {
    function recordMilestoneClaim(address agreement, address freelancer, uint256 milestoneId) external;
}

/**
 * @title FixedPaymentAgreement
 * @dev The complete and final contract for managing a freelance agreement.
 */
contract FixedPaymentAgreement is ReentrancyGuard, Pausable {
    // --- State Variables ---
    address public founder;
    address public factory;
    address public admin;

    uint256 public totalMilestones;
    uint256 public reviewPeriod;
    uint256 public resolutionPeriod;
    uint256 public escrowedAmount;
    uint256 public totalReleased;
    bool public cancelled;
    string public companyName;
    string public technology;
    bool public equityBacked;
    uint256 public expectedTotalFunding;

    // --- Enums ---
    enum GigType { FPG, EPG, RSG, BBG }
    enum PaymentRail { Fiat, Crypto }
    enum MilestoneStatus { Pending, InProgress, Submitted, Approved, Disapproved, Paid }
    enum ClaimStatus { Unclaimed, PendingApproval, Assigned }
    enum DisputeStatus {
        None, AutoResolutionRound1, AutoResolutionRound2, AutoResolutionRound3, 
        PendingEscalation, AdminArbitration
    }

    GigType public gigType;
    PaymentRail public paymentRail;

    // --- Fee & Deposit Structure ---
    uint256 public platformFeePercent;
    uint256 public payMeFastFeePercent;
    uint256 public escrowPaymentAmount;

    // --- Structs ---
    struct Milestone {
        uint256 id;
        string title;
        uint256 revenue;
        uint256 fundedAmount;
        bool funded;
        MilestoneStatus status;
        uint256 submissionTime;
        uint256 approvalTime;
        bool paid;
        ClaimStatus claimStatus;
        address pendingAssignee;
        address assignee;
        bool assigneeAccepted;
        string submissionDetails;
        string disapprovalReason;
        bool founderFeePaid;
        uint256 founderFeeAmount;
        bool founderFeeReleased;
        bool escrowPaymentPaid;
        uint256 escrowPaymentValue;
        bool escrowPaymentReturned;
    }

    struct Dispute {
        DisputeStatus status;
        string founderStatement;
        string freelancerStatement;
        string founderCounterProposal;
        string freelancerCounterProposal;
        string founderFinalProposal;
        string freelancerFinalProposal;
        uint256 lastActionTimestamp;
    }

    mapping(uint256 => Milestone) public milestones;
    mapping(uint256 => Dispute) public disputes;
    mapping(address => bool) public isVerified;

    // --- Events ---
    event MilestoneFunded(uint256 indexed milestoneId, uint256 amount);
    event MilestoneClaimRequested(uint256 indexed milestoneId, address indexed requester);
    event MilestoneClaimApproved(uint256 indexed milestoneId, address indexed assignee);
    event MilestoneClaimRejected(uint256 indexed milestoneId, address indexed requester, uint256 refundedAmount);
    event MilestoneStarted(uint256 indexed milestoneId, address indexed assignee);
    event MilestoneSubmitted(uint256 indexed milestoneId, address indexed assignee);
    event MilestoneApproved(uint256 indexed milestoneId, address indexed actor);
    event MilestoneDisapproved(uint256 indexed milestoneId, address indexed founder, string reason);
    event MilestonePaid(uint256 indexed milestoneId, address indexed recipient, uint256 netAmount, bool fast, uint256 feeAmount);
    event DisputeStatusChanged(uint256 indexed milestoneId, DisputeStatus newStatus);
    event UserVerified(address indexed user, bool status);
    
    // --- Modifiers ---
    modifier onlyFounder() { require(msg.sender == founder, "Only founder"); _; }
    modifier onlyAdmin() { require(msg.sender == admin, "Only admin"); _; }
    modifier validMilestone(uint256 _id) { require(_id < totalMilestones, "Invalid milestone id"); _; }
    modifier onlyAssignee(uint256 _id) { require(milestones[_id].assignee == msg.sender, "Only assignee"); _; }
    modifier onlyVerified() { require(isVerified[msg.sender], "User not verified"); _; }

    // --- Constructor ---
    constructor(
        address _admin, // <-- FIX: Added admin address parameter
        address _founder, 
        address _factory, 
        uint256 _reviewPeriod, 
        bool _equityBacked,
        uint256 _expectedTotalFunding, 
        string memory _companyName, 
        string memory _technology,
        string[] memory _titles, 
        uint256[] memory _revenues, 
        uint256 _platformFee,
        uint256 _payMeFastFee, 
        uint256 _escrowPayment
    ) {
        admin = _admin; // <-- FIX: Set admin from the parameter
        founder = _founder;
        factory = _factory;
        reviewPeriod = _reviewPeriod;
        resolutionPeriod = 3 days;
        equityBacked = _equityBacked;
        expectedTotalFunding = _expectedTotalFunding;
        companyName = _companyName;
        technology = _technology;
        gigType = GigType.FPG;
        paymentRail = PaymentRail.Crypto;
        platformFeePercent = _platformFee;
        payMeFastFeePercent = _payMeFastFee;
        escrowPaymentAmount = _escrowPayment;
        totalMilestones = _titles.length;

        for (uint256 i = 0; i < _titles.length; i++) {
            milestones[i] = Milestone({
                id: i, title: _titles[i], revenue: _revenues[i],
                fundedAmount: 0, funded: false, status: MilestoneStatus.Pending,
                submissionTime: 0, approvalTime: 0, paid: false,
                claimStatus: ClaimStatus.Unclaimed, pendingAssignee: address(0),
                assignee: address(0), assigneeAccepted: false,
                submissionDetails: "", disapprovalReason: "",
                founderFeePaid: false, founderFeeAmount: 0, founderFeeReleased: false,
                escrowPaymentPaid: false, escrowPaymentValue: 0, escrowPaymentReturned: false
            });
        }
    }

    // --- Admin Functions ---
    function pause() external onlyAdmin { _pause(); }
    function unpause() external onlyAdmin { _unpause(); }
    function setVerificationStatus(address _user, bool _status) external onlyAdmin {
        isVerified[_user] = _status;
        emit UserVerified(_user, _status);
    }
    function cancelAgreement() external onlyFounder {
        require(!cancelled, "Agreement already cancelled");
        cancelled = true;
    }
    
    // --- Core Workflow ---
    function fundMilestone(uint256 _id, uint256 _amountToFund) external payable onlyFounder nonReentrant whenNotPaused validMilestone(_id) {
        Milestone storage m = milestones[_id];
        require(!m.funded, "Milestone already funded");
        
        uint256 feeAmount = (m.revenue * platformFeePercent) / 100;
        require(msg.value == _amountToFund + feeAmount, "Incorrect payment for funding + fee");

        m.fundedAmount = _amountToFund;
        m.funded = true;
        m.founderFeeAmount = feeAmount;
        m.founderFeePaid = true;
        escrowedAmount += _amountToFund;
        emit MilestoneFunded(_id, _amountToFund);
    }

    function requestMilestoneClaim(uint256 _id) external payable onlyVerified nonReentrant whenNotPaused validMilestone(_id) {
        Milestone storage m = milestones[_id];
        require(m.funded, "Milestone must be funded first");
        require(m.claimStatus == ClaimStatus.Unclaimed, "Milestone not claimable");
        require(msg.value == escrowPaymentAmount, "Incorrect escrow payment amount");

        m.escrowPaymentPaid = true;
        m.escrowPaymentValue = msg.value;
        m.pendingAssignee = msg.sender;
        m.claimStatus = ClaimStatus.PendingApproval;
        emit MilestoneClaimRequested(_id, msg.sender);
    }

    function approveMilestoneClaim(uint256 _id) external onlyFounder nonReentrant whenNotPaused validMilestone(_id) {
        Milestone storage m = milestones[_id];
        require(m.claimStatus == ClaimStatus.PendingApproval, "No pending claim");

        m.assignee = m.pendingAssignee;
        m.assigneeAccepted = true;
        m.pendingAssignee = address(0);
        m.claimStatus = ClaimStatus.Assigned;

        IFPGFactory(factory).recordMilestoneClaim(address(this), m.assignee, _id);
        emit MilestoneClaimApproved(_id, m.assignee);
    }

    function rejectMilestoneClaim(uint256 _id) external onlyFounder nonReentrant whenNotPaused validMilestone(_id) {
        Milestone storage m = milestones[_id];
        require(m.claimStatus == ClaimStatus.PendingApproval, "No pending claim");

        address requester = m.pendingAssignee;
        uint256 refundAmount = m.escrowPaymentValue;

        m.escrowPaymentReturned = true;
        (bool sent,) = payable(requester).call{value: refundAmount}("");
        require(sent, "Escrow payment refund failed");

        m.escrowPaymentPaid = false;
        m.escrowPaymentValue = 0;
        m.pendingAssignee = address(0);
        m.claimStatus = ClaimStatus.Unclaimed;
        emit MilestoneClaimRejected(_id, requester, refundAmount);
    }

    function startMilestone(uint256 _id) external onlyAssignee(_id) nonReentrant whenNotPaused validMilestone(_id) {
        Milestone storage m = milestones[_id];
        require(m.assigneeAccepted, "Your claim has not been approved");
        require(m.status == MilestoneStatus.Pending, "Milestone not in pending state");
        m.status = MilestoneStatus.InProgress;
        emit MilestoneStarted(_id, msg.sender);
    }

    function submitMilestone(uint256 _id, string calldata _details) external onlyAssignee(_id) nonReentrant whenNotPaused validMilestone(_id) {
        Milestone storage m = milestones[_id];
        require(m.status == MilestoneStatus.InProgress, "Milestone not in progress");
        m.status = MilestoneStatus.Submitted;
        m.submissionTime = block.timestamp;
        m.submissionDetails = _details;
        emit MilestoneSubmitted(_id, msg.sender);
    }

    function approveMilestone(uint256 _id) external onlyFounder nonReentrant whenNotPaused validMilestone(_id) {
        Milestone storage m = milestones[_id];
        require(m.status == MilestoneStatus.Submitted, "Not submitted");
        m.status = MilestoneStatus.Approved;
        m.approvalTime = block.timestamp;
        emit MilestoneApproved(_id, msg.sender);
    }

    function disapproveMilestone(uint256 _id, string calldata _reason) external onlyFounder nonReentrant whenNotPaused validMilestone(_id) {
        Milestone storage m = milestones[_id];
        require(m.status == MilestoneStatus.Submitted, "Not submitted");
        m.status = MilestoneStatus.Disapproved;
        m.disapprovalReason = _reason;
        emit MilestoneDisapproved(_id, msg.sender, _reason);
    }

    function checkAutoApproval(uint256 _id) external nonReentrant whenNotPaused validMilestone(_id) {
        Milestone storage m = milestones[_id];
        require(m.status == MilestoneStatus.Submitted, "Not submitted");
        require(block.timestamp >= m.submissionTime + reviewPeriod, "Review period not elapsed");
        m.status = MilestoneStatus.Approved;
        m.approvalTime = block.timestamp;
        emit MilestoneApproved(_id, address(this));
    }

    // --- Payouts & Escrow Payment Claims ---
    function releaseFunds(uint256 _id) external onlyFounder nonReentrant whenNotPaused validMilestone(_id) {
        _payout(false, _id);
    }

    function payMeFast(uint256 _id) external onlyAssignee(_id) nonReentrant whenNotPaused validMilestone(_id) {
        _payout(true, _id);
    }

    function _payout(bool _isFast, uint256 _id) private {
        Milestone storage m = milestones[_id];
        require(m.status == MilestoneStatus.Approved, "Not approved");
        require(!m.paid, "Already paid");

        uint256 amount = m.fundedAmount;
        uint256 feePercent = _isFast ? payMeFastFeePercent : platformFeePercent;
        uint256 fee = (amount * feePercent) / 100;
        uint256 netAmount = amount - fee;

        m.paid = true;
        m.status = MilestoneStatus.Paid;
        totalReleased += amount;
        escrowedAmount -= amount;

        (bool sentNet,) = payable(m.assignee).call{value: netAmount}("");
        require(sentNet, "Net payment failed");
        if (fee > 0) {
            (bool sentFee,) = payable(admin).call{value: fee}("");
            require(sentFee, "Fee payment failed");
        }
        
        _releaseFounderFee(_id);
        emit MilestonePaid(_id, m.assignee, netAmount, _isFast, fee);
    }

    function _releaseFounderFee(uint256 _id) private {
        Milestone storage m = milestones[_id];
        if (m.founderFeePaid && !m.founderFeeReleased) {
            m.founderFeeReleased = true;
            (bool sent,) = payable(admin).call{value: m.founderFeeAmount}("");
            require(sent, "Founder fee release failed");
        }
    }

    function claimEscrowPayment(uint256 _id) external onlyAssignee(_id) nonReentrant whenNotPaused validMilestone(_id) {
        Milestone storage m = milestones[_id];
        require(m.paid, "Milestone must be paid first");
        require(!m.escrowPaymentReturned, "Escrow payment already returned");

        m.escrowPaymentReturned = true;
        (bool sent,) = payable(m.assignee).call{value: m.escrowPaymentValue}("");
        require(sent, "Escrow payment refund failed");
    }

    // --- Dispute Auto-Resolution Flow ---
    function startDispute(uint256 _id, string calldata _statement) external whenNotPaused validMilestone(_id) {
        Milestone storage m = milestones[_id];
        require(m.status == MilestoneStatus.Disapproved, "Milestone not disapproved");
        require(msg.sender == m.assignee || msg.sender == founder, "Only parties can start dispute");
        Dispute storage d = disputes[_id];
        require(d.status == DisputeStatus.None, "Dispute already active");
        d.status = DisputeStatus.AutoResolutionRound1;
        if (msg.sender == m.assignee) {
            d.freelancerStatement = _statement;
        } else {
            d.founderStatement = _statement;
        }
        d.lastActionTimestamp = block.timestamp;
        emit DisputeStatusChanged(_id, d.status);
    }
    
    function submitProposal(uint256 _id, string calldata _proposal) external whenNotPaused validMilestone(_id) {
        Milestone storage m = milestones[_id];
        require(msg.sender == m.assignee || msg.sender == founder, "Only parties can submit proposals");
        Dispute storage d = disputes[_id];
        require(d.status >= DisputeStatus.AutoResolutionRound1 && d.status <= DisputeStatus.AutoResolutionRound3, "Not in a valid resolution round");
        require(block.timestamp <= d.lastActionTimestamp + resolutionPeriod, "Response period has expired");
        if (d.status == DisputeStatus.AutoResolutionRound1) {
            if (msg.sender == founder) {
                require(bytes(d.founderStatement).length == 0, "Founder statement already submitted");
                d.founderStatement = _proposal;
            } else {
                require(bytes(d.freelancerStatement).length == 0, "Freelancer statement already submitted");
                d.freelancerStatement = _proposal;
            }
            if (bytes(d.founderStatement).length > 0 && bytes(d.freelancerStatement).length > 0) {
                d.status = DisputeStatus.AutoResolutionRound2;
                emit DisputeStatusChanged(_id, d.status);
            }
        } else if (d.status == DisputeStatus.AutoResolutionRound2) {
            if (msg.sender == founder) {
                require(bytes(d.founderCounterProposal).length == 0, "Founder counter-proposal already submitted");
                d.founderCounterProposal = _proposal;
            } else {
                require(bytes(d.freelancerCounterProposal).length == 0, "Freelancer counter-proposal already submitted");
                d.freelancerCounterProposal = _proposal;
            }
            if (bytes(d.founderCounterProposal).length > 0 && bytes(d.freelancerCounterProposal).length > 0) {
                d.status = DisputeStatus.AutoResolutionRound3;
                emit DisputeStatusChanged(_id, d.status);
            }
        } else if (d.status == DisputeStatus.AutoResolutionRound3) {
            if (msg.sender == founder) {
                require(bytes(d.founderFinalProposal).length == 0, "Founder final proposal already submitted");
                d.founderFinalProposal = _proposal;
            } else {
                require(bytes(d.freelancerFinalProposal).length == 0, "Freelancer final proposal already submitted");
                d.freelancerFinalProposal = _proposal;
            }
            if (bytes(d.founderFinalProposal).length > 0 && bytes(d.freelancerFinalProposal).length > 0) {
                d.status = DisputeStatus.PendingEscalation;
                emit DisputeStatusChanged(_id, d.status);
            }
        }
        d.lastActionTimestamp = block.timestamp;
    }

    function checkDisputeTimeout(uint256 _id) external whenNotPaused validMilestone(_id) {
        Dispute storage d = disputes[_id];
        Milestone storage m = milestones[_id];
        require(d.status >= DisputeStatus.AutoResolutionRound1 && d.status <= DisputeStatus.AutoResolutionRound3, "Not in a valid resolution round");
        require(block.timestamp > d.lastActionTimestamp + resolutionPeriod, "Response period has not expired");
        bool founderHasResponded;
        bool freelancerHasResponded;
        if (d.status == DisputeStatus.AutoResolutionRound1) {
            founderHasResponded = bytes(d.founderStatement).length > 0;
            freelancerHasResponded = bytes(d.freelancerStatement).length > 0;
        } else if (d.status == DisputeStatus.AutoResolutionRound2) {
            founderHasResponded = bytes(d.founderCounterProposal).length > 0;
            freelancerHasResponded = bytes(d.freelancerCounterProposal).length > 0;
        } else {
            founderHasResponded = bytes(d.founderFinalProposal).length > 0;
            freelancerHasResponded = bytes(d.freelancerFinalProposal).length > 0;
        }
        if (founderHasResponded && !freelancerHasResponded) {
            m.status = MilestoneStatus.Pending;
            delete disputes[_id];
            emit DisputeStatusChanged(_id, DisputeStatus.None);
        } else if (!founderHasResponded && freelancerHasResponded) {
            m.status = MilestoneStatus.Approved;
            m.approvalTime = block.timestamp;
            delete disputes[_id];
            emit DisputeStatusChanged(_id, DisputeStatus.None);
            emit MilestoneApproved(_id, address(this));
        }
    }

    function escalateToAdmin(uint256 _id) external validMilestone(_id) {
        require(msg.sender == founder || msg.sender == milestones[_id].assignee, "Only parties can escalate");
        Dispute storage d = disputes[_id];
        require(d.status == DisputeStatus.PendingEscalation, "Must complete all auto-resolution rounds first");
        d.status = DisputeStatus.AdminArbitration;
        d.lastActionTimestamp = block.timestamp;
        emit DisputeStatusChanged(_id, d.status);
    }

    function adminResolveDispute(uint256 _id, bool _approve) external onlyAdmin validMilestone(_id) {
        Dispute storage d = disputes[_id];
        require(d.status == DisputeStatus.AdminArbitration, "Dispute not escalated to admin");
        if (_approve) {
            milestones[_id].status = MilestoneStatus.Approved;
            milestones[_id].approvalTime = block.timestamp;
            emit MilestoneApproved(_id, admin);
        }
        delete disputes[_id];
        emit DisputeStatusChanged(_id, DisputeStatus.None);
    }

    // --- View Functions ---
    function getMilestoneDetails(uint256 _id) external view validMilestone(_id) returns (Milestone memory) {
        return milestones[_id];
    }

    function isComplete() public view returns (bool) {
        for (uint256 i = 0; i < totalMilestones; i++) {
            if (milestones[i].status != MilestoneStatus.Paid) return false;
        }
        return true;
    }
}
