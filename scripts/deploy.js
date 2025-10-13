import hre from "hardhat";

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying with account:", deployer.address);

  const FinSphere = await hre.ethers.getContractFactory("FinSphere");
  const finsphere = await FinSphere.deploy();

  await finsphere.waitForDeployment();
  console.log("FinSphere deployed to:", await finsphere.getAddress());
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
