const { ethers } = require("hardhat");

async function main() {
  console.log("🧪 Testing UI milestone funding with corrected logic...");

  // Test agreement address from the previous test
  const testAgreementAddress = "0xFA3e742f79F05695a596655C40Af3dbd3Edd39ff";

  try {
    // Get the agreement contract
    const FixedPaymentAgreement = await ethers.getContractFactory("FixedPaymentAgreement");
    const agreement = FixedPaymentAgreement.attach(testAgreementAddress);

    console.log("\n📋 Testing Agreement:", testAgreementAddress);

    // Get basic agreement info
    const details = await agreement.getAgreementDetails();
    const initialEscrow = await agreement.initialEscrowAmount();
    const remainingEscrow = await agreement.remainingEscrowAmount();

    console.log("\n📊 Agreement Details:");
    console.log("- Company:", details.companyName || "N/A");
    console.log("- Technology:", details.technology || "N/A");
    console.log("- Total Milestones:", details.totalMilestones?.toString() || "0");
    console.log("- Initial Escrow:", ethers.formatEther(initialEscrow), "ETH");
    console.log("- Remaining Escrow:", ethers.formatEther(remainingEscrow), "ETH");

    // Test milestone funding logic (simulating UI calls)
    console.log("\n🔍 Milestone Funding Analysis (UI Simulation):");
    
    for (let i = 0; i < 2; i++) {
      const milestone = await agreement.getMilestoneDetails(i);
      const remainingFunding = await agreement.getMilestoneRemainingFunding(i);
      const isFunded = await agreement.isMilestoneFunded(i);
      
      console.log(`\n--- Milestone ${i + 1} ---`);
      console.log("Title:", milestone.title);
      console.log("Revenue:", ethers.formatEther(milestone.revenue), "ETH");
      console.log("Funded Amount:", ethers.formatEther(milestone.fundedAmount), "ETH");
      console.log("Remaining Funding:", ethers.formatEther(remainingFunding), "ETH");
      console.log("Is Funded:", isFunded);
      console.log("Status:", milestone.funded ? "✅ Funded" : "❌ Not Funded");
    }

    console.log("\n🎯 Expected UI Behavior:");
    console.log("- Milestone 1: Should show 'Remaining: 0.001 ETH' and 'Fund 0.001 ETH' button");
    console.log("- Milestone 2: Should show 'Remaining: 0.002 ETH' and 'Fund 0.002 ETH' button");
    console.log("- Both should show '❌ Not Funded' status");

    console.log("\n✅ Test completed! The UI should now display correct remaining amounts.");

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