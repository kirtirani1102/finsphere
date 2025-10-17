// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "forge-std/Script.sol";
import "../contracts/FinSphere.sol";


contract Interact is Script {
    function run() external {
        // Start broadcasting transactions
        vm.startBroadcast(
            0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
        );

        // Connect to the deployed contract
       FinSphere fs = FinSphere(
     0x5FbDB2315678afecb367f032d93F642f64180aa3


);

        // Example interactions:

        // 1️⃣ Deposit 1 ETH
        fs.deposit{value: 1 ether}();
        console.log("Deposited 1 ETH!");

        // 2️⃣ Transfer 100 units (replace with proper function/recipient if your contract allows)
        // address recipient = 0x...; // Replace with a valid address
        // fs.transfer(recipient, 100);
        // console.log("Transferred 100 units!");

        // 3️⃣ Withdraw 0.5 ETH
        // fs.withdraw(0.5 ether);
        // console.log("Withdrew 0.5 ETH!");

        vm.stopBroadcast();
    }
}
