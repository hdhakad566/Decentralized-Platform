const { ethers } = require("hardhat");

async function main() {
  console.log("🚀 Starting FPG Factory deployment...");

  // Get the deployer account
  const [deployer] = await ethers.getSigners();
  console.log("📝 Deploying contracts with account:", deployer.address);
  console.log("💰 Account balance:", (await ethers.provider.getBalance(deployer.address)).toString());

  // Deploy FPGFactory
  console.log("\n🏭 Deploying FPGFactory...");
  const FPGFactory = await ethers.getContractFactory("FPGFactory");
  const factory = await FPGFactory.deploy();
  await factory.waitForDeployment();
  
  const factoryAddress = await factory.getAddress();
  console.log("✅ FPGFactory deployed to:", factoryAddress);

  // Verify deployment
  console.log("\n🔍 Verifying deployment...");
  const factoryCode = await ethers.provider.getCode(factoryAddress);
  if (factoryCode === "0x") {
    console.log("❌ Factory deployment failed - no code at address");
    return;
  }
  console.log("✅ Factory deployment verified - code found at address");

  // Display deployment summary
  console.log("\n🎉 Deployment Summary:");
  console.log("================================");
  console.log("🏭 FPGFactory:", factoryAddress);
  console.log("📝 Deployer:", deployer.address);
  console.log("💰 Deployer Balance:", (await ethers.provider.getBalance(deployer.address)).toString());
  console.log("================================");
  
  console.log("\n📋 Next Steps:");
  console.log("1. Update FPGFactoryAddress in contracts.ts");
  console.log("2. Test agreement creation via UI");
  console.log("3. Verify all functionality works correctly");
  
  console.log("\n✅ Deployment completed successfully!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });
