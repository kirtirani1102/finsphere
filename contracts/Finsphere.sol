// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract FinSphere {
    mapping(address => uint) public balances;

    function deposit() public payable {
    require(msg.value > 0, "Deposit must be greater than 0");
    balances[msg.sender] += msg.value;
}

    function getBalance(address user) external view returns (uint) {
        return balances[user];
    }
}
