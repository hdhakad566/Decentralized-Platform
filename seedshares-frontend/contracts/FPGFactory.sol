// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/security/Pausable.sol";
import "./FixedPaymentAgreement.sol";

/**
 * @title FPGFactory
 * @dev Deploys FixedPaymentAgreement contracts and holds the global, admin-set fee structure.
 */
contract FPGFactory is Pausable {
    address public admin;

    // --- State for Tracking Agreements ---
    address[] public allAgreements;
    mapping(address => address[]) public agreementsByFounder;
    mapping(address => address[]) public agreementsByFreelancer;
    mapping(address => mapping(address => uint256[])) public milestonesByAgreementByFreelancer;

    // --- Global Settings ---
    uint256 public platformFeePercent;
    uint256 public payMeFastFeePercent;
    uint256 public escrowPaymentAmount;

    // --- Events ---
    event AgreementDeployed(address indexed agreement, address indexed founder);
    event PlatformSettingsUpdated(
        uint256 platformFee,
        uint256 payMeFastFee,
        uint256 escrowPayment
    );
    event FreelancerRecorded(address indexed agreement, address indexed freelancer, uint256 milestoneId);

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin");
        _;
    }

    constructor() {
        admin = msg.sender;
        platformFeePercent = 5;
        payMeFastFeePercent = 8;
        escrowPaymentAmount = 0.01 ether;
    }

    /**
     * @dev Allows the admin to set the platform-wide settings for all future agreements.
     */
    function setPlatformSettings(
        uint256 _platformFee,
        uint256 _payMeFastFee,
        uint256 _escrowPayment
    ) external onlyAdmin {
        require(_platformFee <= 100 && _payMeFastFee <= 100, "Percentage invalid");
        platformFeePercent = _platformFee;
        payMeFastFeePercent = _payMeFastFee;
        escrowPaymentAmount = _escrowPayment;
        emit PlatformSettingsUpdated(_platformFee, _payMeFastFee, _escrowPayment);
    }

    function pause() external onlyAdmin { _pause(); }
    function unpause() external onlyAdmin { _unpause(); }

    /**
     * @dev Deploys a new FixedPaymentAgreement for the FPG workflow.
     */
    function createNewAgreement(
        uint256 _reviewPeriod,
        bool _equityBacked,
        string memory _companyName,
        string memory _technology,
        string[] memory _titles,
        uint256[] memory _revenues
    ) external whenNotPaused returns (address) {
        require(_titles.length == _revenues.length, "Milestone arrays mismatch");

        uint256 totalExpectedFunding = 0;
        for(uint i = 0; i < _revenues.length; i++){
            totalExpectedFunding += _revenues[i];
        }

        // FIX: Pass the factory's admin address as the first argument
        FixedPaymentAgreement agreement = new FixedPaymentAgreement(
            admin, // <-- FIX: Pass the admin address
            msg.sender,
            address(this),
            _reviewPeriod,
            _equityBacked,
            totalExpectedFunding,
            _companyName,
            _technology,
            _titles,
            _revenues,
            platformFeePercent,
            payMeFastFeePercent,
            escrowPaymentAmount
        );

        address agreementAddr = address(agreement);
        allAgreements.push(agreementAddr);
        agreementsByFounder[msg.sender].push(agreementAddr);

        emit AgreementDeployed(agreementAddr, msg.sender);
        return agreementAddr;
    }

    /**
     * @dev Called by an agreement contract to record a freelancer's involvement.
     */
    function recordMilestoneClaim(address agreementAddr, address freelancer, uint256 milestoneId) external {
        require(msg.sender == agreementAddr, "Only the agreement contract can call this");

        bool present = false;
        address[] storage list = agreementsByFreelancer[freelancer];
        for (uint256 i = 0; i < list.length; i++) {
            if (list[i] == agreementAddr) {
                present = true;
                break;
            }
        }
        if (!present) {
            agreementsByFreelancer[freelancer].push(agreementAddr);
        }

        milestonesByAgreementByFreelancer[agreementAddr][freelancer].push(milestoneId);
        emit FreelancerRecorded(agreementAddr, freelancer, milestoneId);
    }

    // --- View Functions ---
    function getAllAgreements() external view returns (address[] memory) { return allAgreements; }
    function getFounderAgreements(address founder) external view returns (address[] memory) { return agreementsByFounder[founder]; }
    function getFreelancerAgreements(address freelancer) external view returns (address[] memory) { return agreementsByFreelancer[freelancer]; }
    function getMilestonesForFreelancer(address agreementAddr, address freelancer) external view returns (uint256[] memory) { return milestonesByAgreementByFreelancer[agreementAddr][freelancer]; }
}
