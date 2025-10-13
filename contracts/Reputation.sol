// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract Reputation {
    mapping(address => uint256) public trustScores;

    event TrustScoreUpdated(address indexed user, uint256 newScore);

    function updateReputation(address user, bool positive) external {
        if (positive) {
            trustScores[user] += 10; // Increase trust
        } else {
            if (trustScores[user] >= 5) {
                trustScores[user] -= 5; // Penalize for bad behavior
            } else {
                trustScores[user] = 0;
            }
        }
        emit TrustScoreUpdated(user, trustScores[user]);
    }

    function getScore(address user) external view returns (uint256) {
        return trustScores[user];
    }
}
