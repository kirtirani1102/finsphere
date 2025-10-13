// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "forge-std/Script.sol";
import "../contracts/Reputation.sol";

contract DeployReputation is Script {
    function run() external {
        vm.startBroadcast();
        Reputation rep = new Reputation();
        vm.stopBroadcast();

        console.log("Reputation contract deployed at:", address(rep));
    }
}
