import React, { useState } from 'react';
import { ethers } from 'ethers';
import { FixedPaymentAgreementABI } from '../src/blockchain/contracts';

interface BountyPaymentProps {
  contractAddress: string;
  bountyAmount: string;
  isPaid: boolean;
  isReturned: boolean;
  onBountyPaid: () => void;
}

const BountyPayment: React.FC<BountyPaymentProps> = ({
  contractAddress,
  bountyAmount,
  isPaid,
  isReturned,
  onBountyPaid
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const payBounty = async () => {
    if (!(window as any).ethereum) {
      setError('MetaMask not found');
      return;
    }

    try {
      setIsLoading(true);
      setError('');

      const provider = new ethers.BrowserProvider((window as any).ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(contractAddress, FixedPaymentAgreementABI, signer);

      const bountyWei = ethers.parseEther(bountyAmount);
      
      const tx = await contract.signAgreementWithBounty({ value: bountyWei });
      await tx.wait();

      onBountyPaid();
    } catch (err: any) {
      setError(err.message || 'Failed to pay bounty');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bounty-payment">
      <h4>Freelancer Bounty</h4>
      <p>Required Amount: {bountyAmount} ETH</p>
      <p>Status: {
        isReturned ? '✅ Returned' : 
        isPaid ? '💰 Paid' : 
        '❌ Not Paid'
      }</p>
      
      {!isPaid && (
        <button 
          onClick={payBounty}
          disabled={isLoading}
          className="pay-bounty-button"
        >
          {isLoading ? 'Paying...' : 'Pay Bounty'}
        </button>
      )}
      
      {error && <p className="error">{error}</p>}
    </div>
  );
};

export default BountyPayment; 