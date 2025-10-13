// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract EscrowLoan {
    address public lender;
    address public borrower;
    uint256 public loanAmount;
    bool public isFunded;
    bool public isRepaid;

    constructor(address _lender, address _borrower, uint256 _loanAmount) {
        lender = _lender;
        borrower = _borrower;
        loanAmount = _loanAmount;
    }

    function fundLoan() external payable {
        require(msg.sender == lender, "Only lender can fund");
        require(!isFunded, "Already funded");
        require(msg.value == loanAmount, "Incorrect amount");

        isFunded = true;
    }

    function repayLoan() external payable {
        require(isFunded, "Loan not funded");
        require(!isRepaid, "Already repaid");
        require(msg.sender == borrower, "Only borrower can repay");
        require(msg.value == loanAmount, "Incorrect repay amount");

        payable(lender).transfer(msg.value);
        isRepaid = true;
    }
}
