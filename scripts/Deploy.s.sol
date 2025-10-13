// scripts/Deploy.s.sol
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {Script} from "forge-std/Script.sol";
import {FinSphere} from "../contracts/FinSphere.sol"; // adjust path if needed

contract Deploy is Script {
    function run() external {
        vm.startBroadcast();
        new FinSphere();
        vm.stopBroadcast();
    }
}
