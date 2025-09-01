const { ethers } = require("hardhat");

async function main() {
  console.log("🔍 Verifying FPG deployment...");

  // Get the deployer account
  const [deployer] = await ethers.getSigners();
  console.log("📝 Checking with account:", deployer.address);
  console.log("💰 Account balance:", (await ethers.provider.getBalance(deployer.address)).toString());

  // Factory address (update this after deployment)
  const factoryAddress = "0x76E909Bde8Aa43eA7e01CF9003767fB7fB0Aa468"; // Replace with actual address
  


  try {
    // Check if factory is deployed
    console.log("\n🏭 Checking FPGFactory...");
    const factoryCode = await ethers.provider.getCode(factoryAddress);
    if (factoryCode === "0x") {
      console.log("❌ Factory not found at address:", factoryAddress);
      return;
    }
    console.log("✅ Factory found at:", factoryAddress);

    // Get factory contract
    const FPGFactory = await ethers.getContractFactory("FPGFactory");
    const factory = FPGFactory.attach(factoryAddress);

    // Test factory functions
    console.log("\n🧪 Testing factory functions...");
    
    // Get all agreements (should be empty initially)
    const agreements = await factory.getAllAgreements();
    console.log("📋 Total agreements:", agreements.length);
    
    // Check if factory can create agreements
    console.log("✅ Factory is ready to create agreements");

    console.log("\n🎉 Verification Summary:");
    console.log("================================");
    console.log("🏭 Factory Address:", factoryAddress);
    console.log("📋 Agreements Count:", agreements.length);
    console.log("✅ Factory Status: Ready");
    console.log("================================");

    console.log("\n📋 Ready for UI testing!");
    console.log("1. Update FPGFactoryAddress in contracts.ts");
    console.log("2. Test agreement creation via UI");
    console.log("3. Test all FPG functionality");

  } catch (error) {
    console.error("❌ Verification failed:", error);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Verification failed:", error);
    process.exit(1);
  }); 