import hre from "hardhat";

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contracts with account:", deployer.address);

  // 1️⃣ Deploy Reputation
  const Reputation = await hre.ethers.getContractFactory("Reputation");
  const reputation = await Reputation.deploy();
  await reputation.waitForDeployment();
  console.log("Reputation deployed to:", await reputation.getAddress());

  // 2️⃣ Deploy UdhaarLedger with Reputation address
  const UdhaarLedger = await hre.ethers.getContractFactory("UdhaarLedger");
  const udhaarLedger = await UdhaarLedger.deploy(await reputation.getAddress());
  await udhaarLedger.waitForDeployment();
  console.log("UdhaarLedger deployed to:", await udhaarLedger.getAddress());

  // 3️⃣ Deploy FinSphere
  const FinSphere = await hre.ethers.getContractFactory("FinSphere");
  const finSphere = await FinSphere.deploy();
  await finSphere.waitForDeployment();
  console.log("FinSphere deployed to:", await finSphere.getAddress());

  // 4️⃣ Deploy EscrowLoan (example with placeholder lender/borrower and amount)
  // Replace these addresses with real accounts as needed
  const [lender, borrower] = await hre.ethers.getSigners();
  const loanAmount = hre.ethers.parseEther("1"); // 1 ETH for example
  const EscrowLoan = await hre.ethers.getContractFactory("EscrowLoan");
  const escrowLoan = await EscrowLoan.deploy(lender.address, borrower.address, loanAmount);
  await escrowLoan.waitForDeployment();
  console.log("EscrowLoan deployed to:", await escrowLoan.getAddress());
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
