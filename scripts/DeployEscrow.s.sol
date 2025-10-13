// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "forge-std/Script.sol";
import "../contracts/EscrowLoan.sol";

contract DeployEscrow is Script {
    function run() external {
        // These are sample addresses from the local Hardhat/Anvil test accounts
        address lender = 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266;
        address borrower = 0x70997970C51812dc3A010C7d01b50e0d17dc79C8;
        uint256 loanAmount = 1 ether;

        vm.startBroadcast();
        EscrowLoan escrow = new EscrowLoan(lender, borrower, loanAmount);
        vm.stopBroadcast();

        console.log("EscrowLoan deployed at:", address(escrow));
    }
}
