import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { FixedPaymentAgreementABI } from '../src/blockchain/contracts';

interface MilestoneFundingProps {
  contractAddress: string;
  milestoneId: number;
  milestoneTitle: string;
  milestoneAmount: string;
  remainingAmount: string;
  isFunded: boolean;
  onFundingComplete: () => void;
}

const MilestoneFunding: React.FC<MilestoneFundingProps> = ({
  contractAddress,
  milestoneId,
  milestoneTitle,
  milestoneAmount,
  remainingAmount,
  isFunded,
  onFundingComplete
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [exactRemainingAmount, setExactRemainingAmount] = useState<string>('0');

  // Fetch exact remaining funding from contract
  useEffect(() => {
    const fetchExactRemainingFunding = async () => {
      try {
        const provider = new ethers.BrowserProvider((window as any).ethereum);
        const contract = new ethers.Contract(contractAddress, FixedPaymentAgreementABI, provider);
        const remaining = await contract.getMilestoneRemainingFunding(milestoneId);
        const remainingEth = ethers.formatEther(remaining);
        console.log(`Milestone ${milestoneId + 1} - Contract remaining:`, remainingEth, 'ETH');
        setExactRemainingAmount(remainingEth);
      } catch (err) {
        console.error('Error fetching exact remaining funding:', err);
        // Fallback to passed remainingAmount
        console.log(`Milestone ${milestoneId + 1} - Using fallback:`, remainingAmount, 'ETH');
        setExactRemainingAmount(remainingAmount);
      }
    };
    fetchExactRemainingFunding();
  }, [contractAddress, milestoneId, remainingAmount]);

  const fundMilestone = async () => {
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

      const amountWei = ethers.parseEther(exactRemainingAmount);
      
      const tx = await contract.fundMilestone(milestoneId, { value: amountWei });
      await tx.wait();

      onFundingComplete();
    } catch (err: any) {
      setError(err.message || 'Failed to fund milestone');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="milestone-funding">
      <h4>Milestone {milestoneId + 1}: {milestoneTitle}</h4>
      <p>Total Amount: {milestoneAmount} ETH</p>
      <p>Remaining: {exactRemainingAmount} ETH</p>
      <p>Status: {isFunded ? '✅ Funded' : '❌ Not Funded'}</p>
      
      {!isFunded && (
        <button 
          onClick={fundMilestone}
          disabled={isLoading}
          className="fund-button"
        >
          {isLoading ? 'Funding...' : `Fund ${exactRemainingAmount} ETH`}
        </button>
      )}
      
      {error && <p className="error">{error}</p>}
    </div>
  );
};

export default MilestoneFunding; 