const { ethers } = require("hardhat");

describe("FPG Contracts", function () {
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

  it("Should create a new FPG agreement", async function () {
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
    
    // Check that the agreement was created
    const agreements = await fpgFactory.getAllAgreements();
    expect(agreements.length).to.equal(1);
  });

  it("Should fund milestones", async function () {
    // First create an agreement
    const reviewPeriod = 86400;
    const equityBacked = false;
    const expectedTotalFunding = ethers.utils.parseEther("1.0");
    const companyName = "Test Company";
    const technology = "React";
    const titles = ["Milestone 1", "Milestone 2"];
    const revenues = [
      ethers.utils.parseEther("0.5"),
      ethers.utils.parseEther("0.5")
    ];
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

    // Fund the first milestone
    const milestoneAmount = ethers.utils.parseEther("0.5");
    await agreement.connect(founder).fundMilestone(0, { value: milestoneAmount });

    // Check that the milestone is funded
    const isFunded = await agreement.isMilestoneFunded(0);
    expect(isFunded).to.equal(true);
  });

  it("Should require bounty payment", async function () {
    // Create an agreement with bounty requirement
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

    // Try to sign agreement with bounty
    const bountyAmount = ethers.utils.parseEther("0.01");
    await agreement.connect(freelancer).signAgreementWithBounty({ value: bountyAmount });

    // Check bounty status
    const bountyStatus = await agreement.getBountyStatus();
    expect(bountyStatus.paid).to.equal(true);
    expect(bountyStatus.amount).to.equal(bountyAmount);
  });
}); 