import hre from "hardhat";

async function main() {
  const [user] = await hre.ethers.getSigners();
  console.log("Interacting with account:", user.address);

  const contractAddress = "PASTE_YOUR_CONTRACT_ADDRESS_HERE";
  const FinSphere = await hre.ethers.getContractFactory("FinSphere");
  const finsphere = FinSphere.attach(contractAddress);

  // Example: read trustScore of deployer
  const users = await finsphere.users(user.address);
  console.log("User info:", users);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
