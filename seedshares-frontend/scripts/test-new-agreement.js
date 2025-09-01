const { ethers } = require("hardhat");

async function main() {
  console.log("🧪 Testing new agreement creation with corrected milestone funding...");

  // Get the deployer account
  const [deployer] = await ethers.getSigners();
  console.log("📝 Testing with account:", deployer.address);
  console.log("💰 Account balance:", (await ethers.provider.getBalance(deployer.address)).toString());

  // Factory address
  const factoryAddress = "0x76E909Bde8Aa43eA7e01CF9003767fB7fB0Aa468";

  try {
    // Get factory contract
    const FPGFactory = await ethers.getContractFactory("FPGFactory");
    const factory = FPGFactory.attach(factoryAddress);

    console.log("\n🏭 Creating test agreement...");
    
    // Agreement parameters
    const reviewPeriod = BigInt(7 * 24 * 60 * 60); // 7 days
    const equityBacked = false;
    const expectedTotalFunding = ethers.parseEther("0.005"); // 0.005 ETH
    const companyName = "Test Company";
    const technology = "Test Tech";
    const titles = ["Milestone 1", "Milestone 2"];
    const revenues = [ethers.parseEther("0.003"), ethers.parseEther("0.002")]; // 0.003 + 0.002 = 0.005
    const requiresBounty = true;
    const initialEscrow = ethers.parseEther("0.002"); // 0.002 ETH initial escrow

    console.log("📋 Agreement Details:");
    console.log("- Company:", companyName);
    console.log("- Technology:", technology);
    console.log("- Total Funding:", ethers.formatEther(expectedTotalFunding), "ETH");
    console.log("- Initial Escrow:", ethers.formatEther(initialEscrow), "ETH");
    console.log("- Milestones:", titles.length);
    console.log("- Requires Bounty:", requiresBounty);

    // Create agreement
    const tx = await factory.createNewAgreement(
      reviewPeriod,
      equityBacked,
      expectedTotalFunding,
      companyName,
      technology,
      titles,
      revenues,
      requiresBounty,
      { value: initialEscrow }
    );

    console.log("⏳ Waiting for transaction...");
    const receipt = await tx.wait();

    // Find the agreement address from the event
    let agreementAddress = null;
    for (const log of receipt.logs) {
      try {
        const parsed = factory.interface.parseLog(log);
        if (parsed && parsed.name === 'AgreementDeployed') {
          agreementAddress = parsed.args.agreement;
          break;
        }
      } catch {}
    }

    if (!agreementAddress) {
      console.log("❌ Could not find agreement address in transaction");
      return;
    }

    console.log("✅ Agreement created at:", agreementAddress);

    // Test the milestone funding logic
    console.log("\n🔍 Testing milestone funding logic...");
    
    const FixedPaymentAgreement = await ethers.getContractFactory("FixedPaymentAgreement");
    const agreement = FixedPaymentAgreement.attach(agreementAddress);

    // Get initial escrow amount
    const initialEscrowAmount = await agreement.initialEscrowAmount();
    const remainingEscrowAmount = await agreement.remainingEscrowAmount();
    
    console.log("📊 Initial State:");
    console.log("- Initial Escrow:", ethers.formatEther(initialEscrowAmount), "ETH");
    console.log("- Remaining Escrow:", ethers.formatEther(remainingEscrowAmount), "ETH");

    // Test milestone funding calculations
    console.log("\n📋 Milestone Funding Analysis:");
    
    for (let i = 0; i < 2; i++) {
      const milestone = await agreement.getMilestoneDetails(i);
      const remainingFunding = await agreement.getMilestoneRemainingFunding(i);
      
      console.log(`\n--- Milestone ${i + 1} ---`);
      console.log("Title:", milestone.title);
      console.log("Revenue:", ethers.formatEther(milestone.revenue), "ETH");
      console.log("Funded Amount:", ethers.formatEther(milestone.fundedAmount), "ETH");
      console.log("Remaining Funding:", ethers.formatEther(remainingFunding), "ETH");
      console.log("Is Funded:", milestone.funded);
    }

    console.log("\n🎯 Expected Behavior:");
    console.log("- Milestone 1: Should show 0.001 ETH remaining (0.003 - 0.002 escrow)");
    console.log("- Milestone 2: Should show 0.002 ETH remaining (full amount, escrow reserved for M1)");

    console.log("\n✅ Test completed! Check the milestone funding amounts above.");

  } catch (error) {
    console.error("❌ Test failed:", error);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Test failed:", error);
    process.exit(1);
  }); 