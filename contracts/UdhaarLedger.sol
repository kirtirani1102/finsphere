// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "./Reputation.sol";

contract UdhaarLedger {
    Reputation reputation;

    constructor(address _reputationAddress) {
        reputation = Reputation(_reputationAddress);
    }

    struct Udhaar {
        address lender;
        address borrower;
        uint amount;
        bool repaid;
    }

    Udhaar[] public ledger;

    function addUdhaar(address borrower, uint amount) external {
        ledger.push(Udhaar(msg.sender, borrower, amount, false));
    }

    function repayUdhaar(uint index) external payable {
        Udhaar storage u = ledger[index];
        require(msg.sender == u.borrower, "Only borrower can repay");
        require(!u.repaid, "Already repaid");
        require(msg.value == u.amount, "Send exact amount");

        u.repaid = true;
        payable(u.lender).transfer(msg.value);

        // Update trust score
        reputation.updateReputation(u.borrower, true);
    }

    function getUdhaar(uint index) external view returns (Udhaar memory) {
        return ledger[index];
    }

    function totalEntries() external view returns (uint) {
        return ledger.length;
    }
}
