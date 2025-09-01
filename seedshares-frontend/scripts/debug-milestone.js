const { ethers } = require("hardhat");

async function main() {
  console.log("🔍 Debugging milestone funding...");

  // Contract address (update this with your agreement address)
  const agreementAddress = "0x89fCdA6D6D0d64EA4BfA3D016740f91817eEf06b"; // Replace with actual address
  
  if (agreementAddress === "YOUR_AGREEMENT_ADDRESS_HERE" || agreementAddress === "") {
    console.log("❌ Please update the agreement address in this script");
    return;
  }

  try {
    // Get provider
    const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL);
    
    // Get contract
    const FPGFactory = await ethers.getContractFactory("FixedPaymentAgreement");
    const agreement = FPGFactory.attach(agreementAddress);

    console.log("\n📋 Contract State:");
    console.log("================================");
    
    // Get basic info
    const totalMilestones = await agreement.totalMilestones();
    const initialEscrow = await agreement.initialEscrowAmount();
    const remainingEscrow = await agreement.remainingEscrowAmount();
    
    console.log("Total Milestones:", totalMilestones.toString());
    console.log("Initial Escrow Amount:", ethers.formatEther(initialEscrow), "ETH");
    console.log("Remaining Escrow Amount:", ethers.formatEther(remainingEscrow), "ETH");
    
    console.log("\n📊 Milestone Details:");
    console.log("================================");
    
    // Check each milestone
    for (let i = 0; i < totalMilestones; i++) {
      console.log(`\n--- Milestone ${i + 1} ---`);
      
      const milestone = await agreement.getMilestoneDetails(i);
      const isFunded = await agreement.isMilestoneFunded(i);
      const remainingFunding = await agreement.getMilestoneRemainingFunding(i);
      
      console.log("Title:", milestone.title);
      console.log("Revenue:", ethers.formatEther(milestone.revenue), "ETH");
      console.log("Funded Amount:", ethers.formatEther(milestone.fundedAmount), "ETH");
      console.log("Is Funded:", isFunded);
      console.log("Remaining Funding:", ethers.formatEther(remainingFunding), "ETH");
      console.log("Status:", milestone.status.toString());
    }
    
    console.log("\n🎯 Analysis:");
    console.log("================================");
    
    if (remainingEscrow.toString() === "0") {
      console.log("✅ All escrow has been used");
    } else {
      console.log("⚠️  Escrow still available:", ethers.formatEther(remainingEscrow), "ETH");
    }
    
    console.log("\n✅ Debug complete!");

  } catch (error) {
    console.error("❌ Debug failed:", error);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Debug failed:", error);
    process.exit(1);
  }); 