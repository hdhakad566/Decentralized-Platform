const { ethers } = require("hardhat");

describe("FPG Compatibility Tests", function () {
  let FPGFactory;
  let fpgFactory;
  let owner;
  let founder;
  let freelancer;

  beforeEach(async function () {
    [owner, founder, freelancer] = await ethers.getSigners();
    
    const FPGFactoryFactory = await ethers.getContractFactory("FPGFactory");
    fpgFactory = await FPGFactoryFactory.deploy();
    await fpgFactory.deployed();
  });

  describe("Backward Compatibility", function () {
    it("Should maintain existing agreement creation functionality", async function () {
      const reviewPeriod = 86400; // 1 day
      const equityBacked = false;
      const expectedTotalFunding = ethers.utils.parseEther("1.0");
      const companyName = "Test Company";
      const technology = "React";
      const titles = ["Milestone 1", "Milestone 2"];
      const revenues = [
        ethers.utils.parseEther("0.5"),
        ethers.utils.parseEther("0.5")
      ];
      const requiresBounty = false; // Test without bounty requirement

      const tx = await fpgFactory.connect(founder).createNewAgreement(
        reviewPeriod,
        equityBacked,
        expectedTotalFunding,
        companyName,
        technology,
        titles,
        revenues,
        requiresBounty,
        { value: ethers.utils.parseEther("0.1") }
      );

      const receipt = await tx.wait();
      
      // Check that the agreement was created
      const agreements = await fpgFactory.getAllAgreements();
      expect(agreements.length).to.equal(1);
    });

    it("Should maintain existing milestone submission functionality", async function () {
      // Create agreement
      const reviewPeriod = 86400;
      const equityBacked = false;
      const expectedTotalFunding = ethers.utils.parseEther("1.0");
      const companyName = "Test Company";
      const technology = "React";
      const titles = ["Milestone 1"];
      const revenues = [ethers.utils.parseEther("1.0")];
      const requiresBounty = false;

      const tx = await fpgFactory.connect(founder).createNewAgreement(
        reviewPeriod,
        equityBacked,
        expectedTotalFunding,
        companyName,
        technology,
        titles,
        revenues,
        requiresBounty,
        { value: ethers.utils.parseEther("0.1") }
      );

      const receipt = await tx.wait();
      const agreements = await fpgFactory.getAllAgreements();
      const agreementAddress = agreements[0];

      // Get the agreement contract
      const agreement = await ethers.getContractAt("FixedPaymentAgreement", agreementAddress);

      // Fund the milestone first (new requirement)
      const milestoneAmount = ethers.utils.parseEther("1.0");
      await agreement.connect(founder).fundMilestone(0, { value: milestoneAmount });

      // Start the milestone (new requirement)
      await agreement.connect(freelancer).startMilestone(0);

      // Submit milestone (existing functionality)
      const details = "Test submission details";
      await agreement.connect(freelancer).submitMilestone(0, details);

      // Check milestone status
      const milestoneDetails = await agreement.getMilestoneDetails(0);
      expect(milestoneDetails.submissionDetails).to.equal(details);
    });

    it("Should maintain existing approval functionality", async function () {
      // Create agreement
      const reviewPeriod = 86400;
      const equityBacked = false;
      const expectedTotalFunding = ethers.utils.parseEther("1.0");
      const companyName = "Test Company";
      const technology = "React";
      const titles = ["Milestone 1"];
      const revenues = [ethers.utils.parseEther("1.0")];
      const requiresBounty = false;

      const tx = await fpgFactory.connect(founder).createNewAgreement(
        reviewPeriod,
        equityBacked,
        expectedTotalFunding,
        companyName,
        technology,
        titles,
        revenues,
        requiresBounty,
        { value: ethers.utils.parseEther("0.1") }
      );

      const receipt = await tx.wait();
      const agreements = await fpgFactory.getAllAgreements();
      const agreementAddress = agreements[0];

      // Get the agreement contract
      const agreement = await ethers.getContractAt("RevenueShareAgreement", agreementAddress);

      // Fund and start milestone
      const milestoneAmount = ethers.utils.parseEther("1.0");
      await agreement.connect(founder).fundMilestone(0, { value: milestoneAmount });
      await agreement.connect(freelancer).startMilestone(0);

      // Submit milestone
      const details = "Test submission details";
      await agreement.connect(freelancer).submitMilestone(0, details);

      // Approve milestone (existing functionality)
      await agreement.connect(founder).approveMilestone(0);

      // Check milestone status
      const milestoneDetails = await agreement.getMilestoneDetails(0);
      expect(milestoneDetails.status).to.equal(3); // Approved status
    });

    it("Should maintain existing payment functionality", async function () {
      // Create agreement
      const reviewPeriod = 86400;
      const equityBacked = false;
      const expectedTotalFunding = ethers.utils.parseEther("1.0");
      const companyName = "Test Company";
      const technology = "React";
      const titles = ["Milestone 1"];
      const revenues = [ethers.utils.parseEther("1.0")];
      const requiresBounty = false;

      const tx = await fpgFactory.connect(founder).createNewAgreement(
        reviewPeriod,
        equityBacked,
        expectedTotalFunding,
        companyName,
        technology,
        titles,
        revenues,
        requiresBounty,
        { value: ethers.utils.parseEther("0.1") }
      );

      const receipt = await tx.wait();
      const agreements = await fpgFactory.getAllAgreements();
      const agreementAddress = agreements[0];

      // Get the agreement contract
      const agreement = await ethers.getContractAt("FixedPaymentAgreement", agreementAddress);

      // Fund and start milestone
      const milestoneAmount = ethers.utils.parseEther("1.0");
      await agreement.connect(founder).fundMilestone(0, { value: milestoneAmount });
      await agreement.connect(freelancer).startMilestone(0);

      // Submit and approve milestone
      const details = "Test submission details";
      await agreement.connect(freelancer).submitMilestone(0, details);
      await agreement.connect(founder).approveMilestone(0);

      // Release funds (existing functionality)
      await agreement.connect(founder).releaseFunds(0);

      // Check milestone payment status
      const milestoneDetails = await agreement.getMilestoneDetails(0);
      expect(milestoneDetails.paid).to.equal(true);
    });
  });

  describe("New Features Integration", function () {
    it("Should work with bounty requirement", async function () {
      // Create agreement with bounty requirement
      const reviewPeriod = 86400;
      const equityBacked = false;
      const expectedTotalFunding = ethers.utils.parseEther("1.0");
      const companyName = "Test Company";
      const technology = "React";
      const titles = ["Milestone 1"];
      const revenues = [ethers.utils.parseEther("1.0")];
      const requiresBounty = true;

      const tx = await fpgFactory.connect(founder).createNewAgreement(
        reviewPeriod,
        equityBacked,
        expectedTotalFunding,
        companyName,
        technology,
        titles,
        revenues,
        requiresBounty,
        { value: ethers.utils.parseEther("0.1") }
      );

      const receipt = await tx.wait();
      const agreements = await fpgFactory.getAllAgreements();
      const agreementAddress = agreements[0];

      // Get the agreement contract
      const agreement = await ethers.getContractAt("FixedPaymentAgreement", agreementAddress);

      // Pay bounty
      const bountyAmount = ethers.utils.parseEther("0.01");
      await agreement.connect(freelancer).signAgreementWithBounty({ value: bountyAmount });

      // Check bounty status
      const bountyStatus = await agreement.getBountyStatus();
      expect(bountyStatus.paid).to.equal(true);
      expect(bountyStatus.amount).to.equal(bountyAmount);
    });

    it("Should enforce milestone funding requirement", async function () {
      // Create agreement
      const reviewPeriod = 86400;
      const equityBacked = false;
      const expectedTotalFunding = ethers.utils.parseEther("1.0");
      const companyName = "Test Company";
      const technology = "React";
      const titles = ["Milestone 1"];
      const revenues = [ethers.utils.parseEther("1.0")];
      const requiresBounty = false;

      const tx = await fpgFactory.connect(founder).createNewAgreement(
        reviewPeriod,
        equityBacked,
        expectedTotalFunding,
        companyName,
        technology,
        titles,
        revenues,
        requiresBounty,
        { value: ethers.utils.parseEther("0.1") }
      );

      const receipt = await tx.wait();
      const agreements = await fpgFactory.getAllAgreements();
      const agreementAddress = agreements[0];

      // Get the agreement contract
      const agreement = await ethers.getContractAt("FixedPaymentAgreement", agreementAddress);

      // Try to start milestone without funding (should fail)
      await expect(
        agreement.connect(freelancer).startMilestone(0)
      ).to.be.revertedWith("Milestone not funded");

      // Fund the milestone
      const milestoneAmount = ethers.utils.parseEther("1.0");
      await agreement.connect(founder).fundMilestone(0, { value: milestoneAmount });

      // Now should be able to start milestone
      await agreement.connect(freelancer).startMilestone(0);

      // Check milestone status
      const milestoneDetails = await agreement.getMilestoneDetails(0);
      expect(milestoneDetails.funded).to.equal(true);
      expect(milestoneDetails.status).to.equal(1); // InProgress status
    });

    it("Should provide milestone funding status", async function () {
      // Create agreement with multiple milestones
      const reviewPeriod = 86400;
      const equityBacked = false;
      const expectedTotalFunding = ethers.utils.parseEther("2.0");
      const companyName = "Test Company";
      const technology = "React";
      const titles = ["Milestone 1", "Milestone 2"];
      const revenues = [
        ethers.utils.parseEther("1.0"),
        ethers.utils.parseEther("1.0")
      ];
      const requiresBounty = false;

      const tx = await fpgFactory.connect(founder).createNewAgreement(
        reviewPeriod,
        equityBacked,
        expectedTotalFunding,
        companyName,
        technology,
        titles,
        revenues,
        requiresBounty,
        { value: ethers.utils.parseEther("0.1") }
      );

      const receipt = await tx.wait();
      const agreements = await fpgFactory.getAllAgreements();
      const agreementAddress = agreements[0];

      // Get the agreement contract
      const agreement = await ethers.getContractAt("FixedPaymentAgreement", agreementAddress);

      // Check initial funding status
      const initialFundingStatus = await agreement.getMilestoneFundingStatus();
      expect(initialFundingStatus.length).to.equal(2);
      expect(initialFundingStatus[0]).to.equal(false);
      expect(initialFundingStatus[1]).to.equal(false);

      // Fund first milestone
      const milestoneAmount = ethers.utils.parseEther("1.0");
      await agreement.connect(founder).fundMilestone(0, { value: milestoneAmount });

      // Check updated funding status
      const updatedFundingStatus = await agreement.getMilestoneFundingStatus();
      expect(updatedFundingStatus[0]).to.equal(true);
      expect(updatedFundingStatus[1]).to.equal(false);
    });
  });

  describe("Error Handling", function () {
    it("Should prevent funding milestone twice", async function () {
      // Create agreement
      const reviewPeriod = 86400;
      const equityBacked = false;
      const expectedTotalFunding = ethers.utils.parseEther("1.0");
      const companyName = "Test Company";
      const technology = "React";
      const titles = ["Milestone 1"];
      const revenues = [ethers.utils.parseEther("1.0")];
      const requiresBounty = false;

      const tx = await fpgFactory.connect(founder).createNewAgreement(
        reviewPeriod,
        equityBacked,
        expectedTotalFunding,
        companyName,
        technology,
        titles,
        revenues,
        requiresBounty,
        { value: ethers.utils.parseEther("0.1") }
      );

      const receipt = await tx.wait();
      const agreements = await fpgFactory.getAllAgreements();
      const agreementAddress = agreements[0];

      // Get the agreement contract
      const agreement = await ethers.getContractAt("FixedPaymentAgreement", agreementAddress);

      // Fund milestone
      const milestoneAmount = ethers.utils.parseEther("1.0");
      await agreement.connect(founder).fundMilestone(0, { value: milestoneAmount });

      // Try to fund again (should fail)
      await expect(
        agreement.connect(founder).fundMilestone(0, { value: milestoneAmount })
      ).to.be.revertedWith("Milestone already funded");
    });

    it("Should prevent incorrect funding amount", async function () {
      // Create agreement
      const reviewPeriod = 86400;
      const equityBacked = false;
      const expectedTotalFunding = ethers.utils.parseEther("1.0");
      const companyName = "Test Company";
      const technology = "React";
      const titles = ["Milestone 1"];
      const revenues = [ethers.utils.parseEther("1.0")];
      const requiresBounty = false;

      const tx = await fpgFactory.connect(founder).createNewAgreement(
        reviewPeriod,
        equityBacked,
        expectedTotalFunding,
        companyName,
        technology,
        titles,
        revenues,
        requiresBounty,
        { value: ethers.utils.parseEther("0.1") }
      );

      const receipt = await tx.wait();
      const agreements = await fpgFactory.getAllAgreements();
      const agreementAddress = agreements[0];

      // Get the agreement contract
      const agreement = await ethers.getContractAt("FixedPaymentAgreement", agreementAddress);

      // Try to fund with incorrect amount (should fail)
      const incorrectAmount = ethers.utils.parseEther("0.5");
      await expect(
        agreement.connect(founder).fundMilestone(0, { value: incorrectAmount })
      ).to.be.revertedWith("Incorrect funding amount");
    });
  });
}); 