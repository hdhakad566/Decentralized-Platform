// scripts/update-frontend.js (DEBUGGING VERSION)

const fs = require("fs");
const path = require("path");

function updateAbis() {
  console.log("[DEBUG] Starting the update-frontend script...");

  const contractsDir = path.join(__dirname, "..", "artifacts", "contracts");
  const frontendDir = path.join(__dirname, "..", "src", "blockchain");
  const frontendContractsFilePath = path.join(frontendDir, "contracts.ts");

  console.log(`[DEBUG] Artifacts directory set to: ${contractsDir}`);
  console.log(`[DEBUG] Frontend destination file set to: ${frontendContractsFilePath}`);

  const contractsToUpdate = [
    "FPGFactory.sol/FPGFactory.json",
    "FixedPaymentAgreement.sol/FixedPaymentAgreement.json",
  ];

  let newTsContent = `// This file is auto-generated. Do not edit manually.\n\n`;

  contractsToUpdate.forEach(contractPath => {
    const contractJsonPath = path.join(contractsDir, contractPath);
    console.log(`[DEBUG] Processing contract: ${contractPath}`);
    
    try {
      const contractJson = JSON.parse(fs.readFileSync(contractJsonPath, "utf8"));
      console.log(`[DEBUG] Successfully read and parsed: ${contractPath}`);
      
      const contractName = path.basename(contractPath, ".json");
      const variableName = contractName.charAt(0).toLowerCase() + contractName.slice(1) + "Abi";

      newTsContent += `export const ${variableName} = ${JSON.stringify(contractJson.abi, null, 2)} as const;\n\n`;

    } catch (error) {
      console.error(`[ERROR] Failed to process ${contractPath}.`);
      console.error(`[ERROR] Reason: ${error.message}`);
      console.error(`[ERROR] Please ensure this file exists: ${contractJsonPath}`);
      return; 
    }
  });

  console.log(`[DEBUG] Total length of new file content: ${newTsContent.length}`);

  try {
    const existingTsContent = fs.readFileSync(frontendContractsFilePath, "utf8");
    if (existingTsContent === newTsContent) {
      console.log("✅ Frontend ABIs are already up to date. No changes made.");
      return; 
    }
  } catch (error) {
    if (error.code !== 'ENOENT') {
      console.error(`[ERROR] Could not read existing contracts.ts file: ${error.message}`);
      throw error;
    }
    console.log("[DEBUG] contracts.ts does not exist yet. A new file will be created.");
  }

  try {
    if (!fs.existsSync(frontendDir)) {
      fs.mkdirSync(frontendDir, { recursive: true });
    }
    fs.writeFileSync(frontendContractsFilePath, newTsContent);
    console.log("✅ Frontend ABIs updated successfully!");
  } catch (error) {
    console.error(`[ERROR] Failed to write to ${frontendContractsFilePath}: ${error.message}`);
  }
}

updateAbis();