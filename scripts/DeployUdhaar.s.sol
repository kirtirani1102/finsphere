// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "forge-std/Script.sol";
import "../contracts/UdhaarLedger.sol";

contract DeployUdhaar is Script {
    function run() external {
        // Start broadcasting using your private key
        vm.startBroadcast(0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80);

        // Deploy the contract
       UdhaarLedger ul = new UdhaarLedger(
    0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
);



        console.log("UdhaarLedger deployed at:", address(ul));

        vm.stopBroadcast();
    }
}
