export const ContractAddresses = {
  finsphere: " 0x5FbDB2315678afecb367f032d93F642f64180aa3",
  udhaar: "0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9",
  reputation:  "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0",
  escrow: "0xDc64a140Aa3E981100a9becA4E685f962f0cF6C9",
};

export const finsphereABI = [
  "function deposit() external payable",
  "function getBalance(address user) external view returns (uint)",
];

export const udhaarABI = [
  "function recordUdhaar(address borrower, uint256 amount) external",
  "function repayUdhaar(uint256 id) external payable",
];

export const reputationABI = [
  "function getTrustScore(address user) external view returns (uint)",
];
