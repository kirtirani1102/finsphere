import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";
import { ethers } from "ethers";

export default buildModule("CounterModule", (m) => {
  const counter = m.contract("Counter");

  m.call(counter, "incBy", [ethers.BigNumber.from(5)]); // Use BigNumber instead of 5n

  return { counter };
});
