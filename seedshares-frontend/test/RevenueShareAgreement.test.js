const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("RevenueShareAgreement", function () {
  let agreement;
  let founder;
  let freelancer;
  let admin;
  let factory;

  const sharePercent = 20;
  const reviewPeriod = 7 * 24 * 60 * 60; // 7 days
  const equityBacked = false;
  const expectedFunding = ethers.parseEther("1.0");
  const companyName = "Test Company";
  const technology = "Web3 Development";
  const titles = ["Frontend Development", "Smart Contract Integration"];
  const revenues = [ethers.parseEther("0.5"), ethers.parseEther("0.5")];
  const escrowAmount = ethers.parseEther("1.0");

  beforeEach(async function () {
    [founder, freelancer, admin] = await ethers.getSigners();
    
    // Deploy factory
    const RSGFactory = await ethers.getContractFactory("RSGFactory");
    factory = await RSGFactory.deploy();
    await factory.waitForDeployment();

    // Deploy agreement
    const RevenueShareAgreement = await ethers.getContractFactory("RevenueShareAgreement");
    agreement = await RevenueShareAgreement.deploy(
      founder.address,
      await factory.getAddress(),
      sharePercent,
      reviewPeriod,
      equityBacked,
      expectedFunding,
      companyName,
      technology,
      titles,
      revenues,
      { value: escrowAmount }
    );
    await agreement.waitForDeployment();
  });

  describe("Bounty Functionality", function () {
    it("Should calculate correct bounty amount (10% of expected funding)", async function () {
      const bountyAmount = await agreement.getBountyAmount();
      const expectedBounty = expectedFunding * 10n / 100n;
      expect(bountyAmount).to.equal(expectedBounty);
    });

    it("Should allow freelancer to sign with bounty", async function () {
      const bountyAmount = await agreement.getBountyAmount();
      
      // Check initial bounty status
      const initialStatus = await agreement.getBountyStatus();
      expect(initialStatus[0]).to.be.false; // paid
      expect(initialStatus[1]).to.be.false; // returned
      expect(initialStatus[2]).to.equal(0n); // amount

      // Sign with bounty
      await agreement.connect(freelancer).signAgreementWithBounty({ value: bountyAmount });

      // Check updated bounty status
      const updatedStatus = await agreement.getBountyStatus();
      expect(updatedStatus[0]).to.be.true; // paid
      expect(updatedStatus[1]).to.be.false; // returned
      expect(updatedStatus[2]).to.equal(bountyAmount); // amount

      // Check freelancer is set
      expect(await agreement.freelancer()).to.equal(freelancer.address);
      expect(await agreement.agreement().then(a => a.isSignedByFreelancer)).to.be.true;
    });

    it("Should reject incorrect bounty amount", async function () {
      const incorrectBounty = ethers.parseEther("0.05"); // 5% instead of 10%
      
      await expect(
        agreement.connect(freelancer).signAgreementWithBounty({ value: incorrectBounty })
      ).to.be.revertedWith("Incorrect bounty amount");
    });

    it("Should return bounty on agreement completion", async function () {
      const bountyAmount = await agreement.getBountyAmount();
      
      // Sign with bounty
      await agreement.connect(freelancer).signAgreementWithBounty({ value: bountyAmount });

      // Complete all milestones (simulate)
      for (let i = 1; i <= titles.length; i++) {
        await agreement.connect(freelancer).submitMilestone(i, "Completed");
        await agreement.connect(founder).approveMilestone(i);
        await agreement.connect(founder).releaseFunds(i);
      }

      // Mark agreement complete
      await agreement.connect(founder).markAgreementComplete();

      // Check bounty is returned
      const finalStatus = await agreement.getBountyStatus();
      expect(finalStatus[1]).to.be.true; // returned
    });

    it("Should return bounty on agreement cancellation", async function () {
      const bountyAmount = await agreement.getBountyAmount();
      
      // Sign with bounty
      await agreement.connect(freelancer).signAgreementWithBounty({ value: bountyAmount });

      // Cancel agreement
      await agreement.connect(founder).cancelAgreement();

      // Check bounty is returned
      const finalStatus = await agreement.getBountyStatus();
      expect(finalStatus[1]).to.be.true; // returned
    });

    it("Should maintain backward compatibility with original signAgreement", async function () {
      // Sign without bounty (original method)
      await agreement.connect(freelancer).signAgreement();

      // Check freelancer is set
      expect(await agreement.freelancer()).to.equal(freelancer.address);
      expect(await agreement.agreement().then(a => a.isSignedByFreelancer)).to.be.true;

      // Check bounty status remains unchanged
      const bountyStatus = await agreement.getBountyStatus();
      expect(bountyStatus[0]).to.be.false; // paid
      expect(bountyStatus[1]).to.be.false; // returned
      expect(bountyStatus[2]).to.equal(0n); // amount
    });
  });

  it("should allow funding escrow", async () => {
    const contract = await createAndSignAgreement();
    const more = hre.ethers.parseEther("1");
    await contract.connect(founder).fundEscrow({ value: more });
    const a = await contract.agreement();
    expect(a.escrowedAmount).to.equal(initialFunding + more);
  });

  it("should allow milestone submission", async () => {
    const contract = await createAndSignAgreement();
    await contract.connect(freelancer).submitMilestone(0, "ipfs://proof");
    const m = await contract.getMilestones();
    expect(m[0].proofOfWorkURI).to.equal("ipfs://proof");
  });

  it("should approve milestone and release payment", async () => {
    const contract = await createAndSignAgreement();
    await contract.connect(freelancer).submitMilestone(0, "ipfs://proof");
    const revenue = hre.ethers.parseEther("5");
    const payout = revenue / BigInt(10);
    const before = await hre.ethers.provider.getBalance(freelancer.address);
    await contract.connect(founder).approveMilestone(0, revenue);
    const tx = await contract.connect(freelancer).claimPayout(0);
    await tx.wait();
    const after = await hre.ethers.provider.getBalance(freelancer.address);
    const m = await contract.getMilestones();
    expect(m[0].status).to.equal(4); // Paid
    expect(after - before).to.be.closeTo(payout, hre.ethers.parseEther("0.01"));
  });

  it("should disapprove milestone with reason", async () => {
    const contract = await createAndSignAgreement();
    await contract.connect(freelancer).submitMilestone(1, "ipfs://proof");
    await contract.connect(founder).disapproveMilestone(1, "Bad work", hre.ethers.parseEther("5"));
    const m = await contract.getMilestones();
    expect(m[1].status).to.equal(2); // Disapproved
    expect(m[1].disapprovalReason).to.equal("Bad work");
  });

  it("should allow resubmission after disapproval", async () => {
    const contract = await createAndSignAgreement();
    await contract.connect(freelancer).submitMilestone(0, "ipfs://old");
    await contract.connect(founder).disapproveMilestone(0, "Fix", hre.ethers.parseEther("5"));
    await contract.connect(freelancer).resubmitMilestone(0, "ipfs://new");
    const m = await contract.getMilestones();
    expect(m[0].proofOfWorkURI).to.equal("ipfs://new");
    expect(m[0].status).to.equal(0); // Pending
  });

  it("should resolve dispute with approval", async () => {
  const contract = await createAndSignAgreement();

  const revenue = hre.ethers.parseEther("5"); // Set revenue for payout calculation
  const expectedPayout = revenue / BigInt(10); // 10% of 5 ETH

  // Step 1: Freelancer submits milestone
  await contract.connect(freelancer).submitMilestone(2, "ipfs://proof");

  // Step 2: Founder disapproves milestone (sets revenue here)
  await contract.connect(founder).disapproveMilestone(2, "Invalid", revenue);

  // Step 3: Freelancer raises dispute
  await contract.connect(freelancer).raiseDispute(2);

  // Step 4: Admin resolves the dispute with approval
  const before = await hre.ethers.provider.getBalance(freelancer.address);
  const tx = await contract.connect(admin).resolveDispute(2, true);
  await tx.wait();
  const after = await hre.ethers.provider.getBalance(freelancer.address);

  // Step 5: Check milestone status and payout was received
  const m = await contract.getMilestones();
  expect(m[2].status).to.equal(4); // Paid
  expect(after - before).to.be.closeTo(expectedPayout, hre.ethers.parseEther("0.01"));
});





  it("should auto-approve if founder is silent and escrow is enough", async () => {
    const contract = await createAndSignAgreement();
    await contract.connect(freelancer).submitMilestone(4, "ipfs://proof");
    await contract.connect(founder).setMilestoneRevenue(4, hre.ethers.parseEther("5"));
    await hre.network.provider.send("evm_increaseTime", [2]);
    await hre.network.provider.send("evm_mine");
    await contract.connect(freelancer).checkAutoApproval(4);
    await contract.connect(freelancer).claimPayout(4);
    const m = await contract.getMilestones();
    expect(m[4].status).to.equal(4); // Paid
  });

  it("should mark FundingPending if escrow is low", async () => {
    const contract = await createAndSignAgreement({ milestones: 1, funding: hre.ethers.parseEther("0.1") });
    await contract.connect(freelancer).submitMilestone(0, "ipfs://low");
    await contract.connect(founder).setMilestoneRevenue(0, hre.ethers.parseEther("5"));
    await hre.network.provider.send("evm_increaseTime", [2]);
    await hre.network.provider.send("evm_mine");
    await contract.connect(freelancer).checkAutoApproval(0);
    const m = await contract.getMilestones();
    expect(m[0].status).to.equal(5); // FundingPending
  });

  it("admin should resolve FundingPending and release payment", async () => {
  const contract = await createAndSignAgreement({ milestones: 1, funding: hre.ethers.parseEther("0.1") });

  const revenue = hre.ethers.parseEther("5");

  await contract.connect(freelancer).submitMilestone(0, "ipfs://late");
  await contract.connect(founder).setMilestoneRevenue(0, revenue);

  await hre.network.provider.send("evm_increaseTime", [2]);
  await hre.network.provider.send("evm_mine");

  await contract.connect(freelancer).checkAutoApproval(0); // becomes FundingPending

  await contract.connect(founder).fundEscrow({ value: hre.ethers.parseEther("5") });

  // Revenue already set before, now resolve
  await contract.connect(admin).resolveDispute(0, true);

  const m = await contract.getMilestones();
  expect(m[0].status).to.equal(4); // Paid
});



  it("should cancel and refund to founder", async () => {
    const contract = await createAndSignAgreement();
    const before = await hre.ethers.provider.getBalance(founder.address);
    const tx = await contract.connect(founder).cancelAgreement("Stop");
    await tx.wait();
    const after = await hre.ethers.provider.getBalance(founder.address);
    const a = await contract.agreement();
    expect(a.cancelled).to.be.true;
    expect(a.escrowedAmount).to.equal(0);
    expect(after - before).to.be.above(hre.ethers.parseEther("0.01"));
  });

  it("should revert cancel if unauthorized", async () => {
    const contract = await createAndSignAgreement();
    await expect(contract.connect(outsider).cancelAgreement("No"))
      .to.be.revertedWith("Unauthorized");
  });

  it("should revert fallback call", async () => {
    const contract = await createAndSignAgreement();
    await expect(freelancer.sendTransaction({
      to: contract.target,
      value: hre.ethers.parseEther("0.1"),
      data: "0x1234"
    })).to.be.revertedWith("Use fundEscrow()");
  });

  it("factory should record agreements correctly", async () => {
    const a1 = await createAndSignAgreement({ milestones: 1 });
    const a2 = await createAndSignAgreement({ milestones: 1 });
    const fList = await factory.getFounderAgreements(founder.address);
    const rList = await factory.getFreelancerAgreements(freelancer.address);
    expect(fList.length).to.equal(2);
    expect(rList.length).to.equal(2);
    expect(fList[0]).to.not.equal(fList[1]);
    expect(fList[0]).to.equal(rList[0]);
  });

  it("should return correct agreement details", async () => {
    const contract = await createAndSignAgreement();
    const details = await contract.getAgreementDetails();
    expect(details[0]).to.equal(founder.address);
    expect(details[1]).to.equal(freelancer.address);
    expect(details[2]).to.equal(admin.address);
    expect(details[3].totalMilestones).to.equal(5);
  });

  it("should return correct milestone details", async () => {
    const contract = await createAndSignAgreement();
    await contract.connect(freelancer).submitMilestone(0, "ipfs://milestone");
    const m = await contract.getMilestoneDetails(0);
    expect(m.proofOfWorkURI).to.equal("ipfs://milestone");
  });

  it("should return correct participant roles", async () => {
    const contract = await createAndSignAgreement();
    expect(await contract.getParticipantRole(founder.address)).to.equal("Founder");
    expect(await contract.getParticipantRole(freelancer.address)).to.equal("Freelancer");
    expect(await contract.getParticipantRole(admin.address)).to.equal("Admin");
    expect(await contract.getParticipantRole(outsider.address)).to.equal("None");
  });

  it("should return correct freelancer payouts", async () => {
    const contract = await createAndSignAgreement();
    const payouts = await contract.getFreelancerPayouts();
    expect(payouts.length).to.equal(5);
  });

  it("should return correct submission timestamps", async () => {
    const contract = await createAndSignAgreement();
    await contract.connect(freelancer).submitMilestone(0, "ipfs://ts");
    const timestamps = await contract.getMilestoneSubmissionTimestamps();
    expect(timestamps[0]).to.be.above(0);
  });

  it("should return correct agreement summary stats", async () => {
    const contract = await createAndSignAgreement({ milestones: 1 });
    await contract.connect(freelancer).submitMilestone(0, "ipfs://proof");
    await contract.connect(founder).approveMilestone(0, hre.ethers.parseEther("5"));
    await contract.connect(freelancer).claimPayout(0);
    const stats = await contract.getSummaryStats();
    expect(stats[0]).to.equal(1); // totalMilestones
    expect(stats[1]).to.equal(1); // approvedCount
    expect(stats[2]).to.equal(0); // disapprovedCount
    expect(stats[3]).to.equal(hre.ethers.parseEther("0.5")); // 10% of 5
  });

  it("should revert payMeFast if milestone is not approved", async () => {
  const contract = await createAndSignAgreement();
  await contract.connect(freelancer).submitMilestone(0, "ipfs://proof");
  await expect(
    contract.connect(freelancer).payMeFast(0)
  ).to.be.revertedWith("Milestone not approved");
});

it("should allow admin to set payMeFast fee", async () => {
  const contract = await createAndSignAgreement();
  await contract.connect(admin).setPayMeFastFeePercent(12);
  const fee = await contract.payMeFastFeePercent();
  expect(fee).to.equal(12);
});

it("should revert if non-admin tries to set payMeFast fee", async () => {
  const contract = await createAndSignAgreement();
  await expect(
    contract.connect(freelancer).setPayMeFastFeePercent(10)
  ).to.be.revertedWith("Only admin");
});

it("should allow payMeFast after approval and apply fee", async () => {
  const contract = await createAndSignAgreement();

  const revenue = hre.ethers.parseEther("10"); // 10 ETH
  const expectedPayout = revenue / BigInt(10); // 10% = 1 ETH
  const feePercent = 20; // 20%
  const expectedAfterFee = expectedPayout - (expectedPayout * BigInt(feePercent) / BigInt(100)); // 0.8 ETH

  await contract.connect(admin).setPayMeFastFeePercent(feePercent);

  await contract.connect(freelancer).submitMilestone(0, "ipfs://done");
  await contract.connect(founder).approveMilestone(0, revenue);

  const before = await hre.ethers.provider.getBalance(freelancer.address);
  const tx = await contract.connect(freelancer).payMeFast(0);
  const receipt = await tx.wait();
  const after = await hre.ethers.provider.getBalance(freelancer.address);
  const gas = receipt.gasUsed * receipt.gasPrice;

  const received = after + gas - before;

  expect(received).to.be.closeTo(expectedAfterFee, hre.ethers.parseEther("0.01"));
});
 
 it("should revert payMeFast if already paid", async () => {
  const contract = await createAndSignAgreement();

  // 1. Submit milestone
  await contract.connect(freelancer).submitMilestone(0, "ipfs://proof");

  // 2. Set milestone revenue so founder can approve
  await contract.connect(founder).setMilestoneRevenue(0, hre.ethers.parseEther("5"));

  // 3. Fund escrow so there's enough for payout
  await contract.connect(founder).fundEscrow({ value: hre.ethers.parseEther("5") });

  // 4. Approve milestone
  await contract.connect(founder).approveMilestone(0, hre.ethers.parseEther("5"));

  // 5. Confirm milestone is now Approved
  const m1 = await contract.getMilestoneDetails(0);
  expect(m1.status).to.equal(1); // Approved

  // 6. First payMeFast (should succeed)
  const tx = await contract.connect(freelancer).payMeFast(0);
  await tx.wait();

  // 7. Confirm milestone is now Paid
  const m2 = await contract.getMilestoneDetails(0);
  expect(m2.status).to.equal(4); // Paid

  // 8. Second payMeFast (should revert with "Milestone already paid")
  await expect(
    contract.connect(freelancer).payMeFast(0)
  ).to.be.revertedWith("Milestone already paid");
});


});
