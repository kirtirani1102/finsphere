import React from "react";
import { ethers } from "ethers";

function WalletConnect({ onWalletConnected }) {
  async function connectWallet() {
    if (!window.ethereum) {
      alert("Please install MetaMask!");
      return;
    }

    const provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    const signer = await provider.getSigner();
    const address = await signer.getAddress();

    onWalletConnected(provider, signer, address);
  }

  return <button onClick={connectWallet}>Connect MetaMask Wallet</button>;
}

export default WalletConnect;
