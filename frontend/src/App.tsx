import React, { useState } from 'react';
import { useAccount } from 'wagmi';
import { useFinSphere } from './hooks/useFinSphere';
import { ethers } from 'ethers';

function App() {
  const { address } = useAccount();
  const finSphere = useFinSphere();
  const [balance, setBalance] = useState<string>('0');

  const getBalance = async () => {
    if (!finSphere || !address) return;
    try {
      const bal = await finSphere.getBalance(address);
      setBalance(ethers.utils.formatEther(bal));
    } catch (err) {
      console.error(err);
      alert('Error fetching balance');
    }
  };

  const deposit = async () => {
    if (!finSphere) return;
    try {
      const tx = await finSphere.deposit({ value: ethers.utils.parseEther('1') });
      await tx.wait();
      alert('Deposit successful');
    } catch (err) {
      console.error(err);
      alert('Deposit failed');
    }
  };

  return (
    <div className="p-5">
      <h1>FinSphere Dashboard</h1>
      <p>Wallet Address: {address}</p>
      <button onClick={deposit}>Deposit 1 ETH</button>
      <button onClick={getBalance}>Check Balance</button>
      <p>Balance: {balance} ETH</p>
    </div>
  );
}

export default App;