import React, { useEffect, useState, useCallback } from 'react';
import { ethers } from 'ethers';

// --- IMPORTANT ---
// Make sure this path correctly points to your contracts file from this component's location.
import { fpgFactoryAddress, fPGFactoryAbi, fixedPaymentAgreementAbi } from '../../../../src/blockchain/contracts';

// MUI Components
import {
  Container, Box, Typography, Button, Card, CardContent, Grid,
  CircularProgress, Alert, Link, TextField
} from '@mui/material';

// --- Helper Types ---
interface MilestoneDetails {
  id: string;
  title: string;
  revenue: string;
  funded: boolean;
  status: number;
  assignee: string;
  pendingAssignee: string;
  submissionDetails: string;
}

interface AgreementDetails {
  address: string;
  companyName: string;
  technology: string;
  milestones: MilestoneDetails[];
}

// --- Status Mapping ---
const MILESTONE_STATUS_MAP: { [key: number]: { text: string; color: "success" | "info" | "warning" | "error" | "primary" } } = {
  0: { text: "Pending", color: "warning" },
  1: { text: "In Progress", color: "info" },
  2: { text: "Submitted", color: "primary" },
  3: { text: "Approved", color: "success" },
  4: { text: "Disapproved", color: "error" },
  5: { text: "Paid", color: "primary" },
};

// --- Child Component: AgreementCard ---
const AgreementCard: React.FC<{
  details: AgreementDetails;
  signer: ethers.Signer | null;
  onUpdate: () => void; // Callback to refresh all data
}> = ({ details, signer, onUpdate }) => {
  const [loadingAction, setLoadingAction] = useState<string | null>(null); // e.g., "fund-0", "approve-1"
  const [error, setError] = useState('');

  const handleAction = async (action: Promise<any>, actionId: string) => {
    if (!signer) return;
    setLoadingAction(actionId);
    setError('');
    try {
      const tx = await action;
      await tx.wait();
      onUpdate(); // Refresh parent state
    } catch (err: any) {
      setError(err.reason || err.message || 'An error occurred.');
      console.error(err);
    } finally {
      setLoadingAction(null);
    }
  };

  const fundMilestone = (milestone: MilestoneDetails) => {
    const contract = new ethers.Contract(details.address, fixedPaymentAgreementAbi, signer);
    const amountToFund = milestone.revenue; 
    const fee = (BigInt(milestone.revenue) * BigInt(5)) / BigInt(100); // Assuming 5% platform fee
    const totalValue = BigInt(amountToFund) + fee;
    
    handleAction(contract.fundMilestone(milestone.id, amountToFund, { value: totalValue }), `fund-${milestone.id}`);
  };

  const approveClaim = (milestone: MilestoneDetails) => {
    const contract = new ethers.Contract(details.address, fixedPaymentAgreementAbi, signer);
    handleAction(contract.approveMilestoneClaim(milestone.id), `approveClaim-${milestone.id}`);
  };
  
  const rejectClaim = (milestone: MilestoneDetails) => {
    const contract = new ethers.Contract(details.address, fixedPaymentAgreementAbi, signer);
    handleAction(contract.rejectMilestoneClaim(milestone.id), `rejectClaim-${milestone.id}`);
  };

  const approveWork = (milestone: MilestoneDetails) => {
    const contract = new ethers.Contract(details.address, fixedPaymentAgreementAbi, signer);
    handleAction(contract.approveMilestone(milestone.id), `approveWork-${milestone.id}`);
  };

  const disapproveWork = (milestone: MilestoneDetails) => {
    const reason = prompt("Please provide a reason for disapproval:");
    if (reason && reason.trim()) {
      const contract = new ethers.Contract(details.address, fixedPaymentAgreementAbi, signer);
      handleAction(contract.disapproveMilestone(milestone.id, reason), `disapproveWork-${milestone.id}`);
    }
  };

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box>
            <Typography variant="h6" component="h3" fontWeight="bold">{details.companyName}</Typography>
            <Typography variant="body2" color="text.secondary">{details.technology}</Typography>
            <Link href={`https://sepolia.etherscan.io/address/${details.address}`} target="_blank" rel="noopener noreferrer" variant="caption" sx={{ fontFamily: 'monospace' }}>
              {details.address}
            </Link>
          </Box>
        </Box>
        
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Box>
          <Typography variant="subtitle1" gutterBottom>Milestones</Typography>
          {details.milestones.map(m => (
            <Card key={m.id} variant="outlined" sx={{ mb: 2, p: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                <Typography fontWeight="bold">#{Number(m.id) + 1}: {m.title}</Typography>
                <Alert icon={false} severity={MILESTONE_STATUS_MAP[m.status]?.color || 'info'} sx={{ py: 0, px: 1, fontSize: '0.75rem' }}>
                  {MILESTONE_STATUS_MAP[m.status]?.text || 'Unknown'}
                </Alert>
              </Box>
              <Typography variant="body2" color="text.secondary" sx={{ fontFamily: 'monospace' }}>
                Payout: {ethers.formatEther(m.revenue)} ETH
              </Typography>
              
              {m.submissionDetails && <Typography variant="body2" sx={{ mt: 1 }}><b>Submission:</b> {m.submissionDetails}</Typography>}
              
              <Box sx={{ mt: 2, pt: 2, borderTop: 1, borderColor: 'divider', display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {m.status === 0 && !m.funded && (
                  <Button
                    size="small"
                    variant="contained"
                    color="success"
                    onClick={() => fundMilestone(m)}
                    disabled={loadingAction === `fund-${m.id}`}
                  >
                    {loadingAction === `fund-${m.id}` ? <CircularProgress size={20} /> : 'Fund Milestone'}
                  </Button>
                )}
                
                {m.funded && m.status === 0 && m.pendingAssignee !== "0x0000000000000000000000000000000000000000" && (
                  <>
                    <Alert severity="warning" sx={{ width: '100%', mb: 1 }}>Claim request from: <Box component="span" sx={{ fontFamily: 'monospace' }}>{m.pendingAssignee}</Box></Alert>
                    <Button size="small" variant="contained" color="success" onClick={() => approveClaim(m)} disabled={loadingAction === `approveClaim-${m.id}`}>
                      {loadingAction === `approveClaim-${m.id}` ? <CircularProgress size={20} /> : 'Approve Claim'}
                    </Button>
                    <Button size="small" variant="outlined" color="error" onClick={() => rejectClaim(m)} disabled={loadingAction === `rejectClaim-${m.id}`}>
                      {loadingAction === `rejectClaim-${m.id}` ? <CircularProgress size={20} /> : 'Reject Claim'}
                    </Button>
                  </>
                )}

                {m.status === 2 && (
                  <>
                    <Button size="small" variant="contained" color="success" onClick={() => approveWork(m)} disabled={loadingAction === `approveWork-${m.id}`}>
                      {loadingAction === `approveWork-${m.id}` ? <CircularProgress size={20} /> : 'Approve Work'}
                    </Button>
                    <Button size="small" variant="outlined" color="warning" onClick={() => disapproveWork(m)} disabled={loadingAction === `disapproveWork-${m.id}`}>
                      {loadingAction === `disapproveWork-${m.id}` ? <CircularProgress size={20} /> : 'Disapprove Work'}
                    </Button>
                  </>
                )}
              </Box>
            </Card>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};

// --- Main Component: FounderDashboard ---
const FounderDashboard: React.FC = () => {
  const [account, setAccount] = useState<string | null>(null);
  const [signer, setSigner] = useState<ethers.Signer | null>(null);
  const [agreements, setAgreements] = useState<AgreementDetails[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const connectWallet = async () => {
    if ((window as any).ethereum) {
      try {
        const provider = new ethers.BrowserProvider((window as any).ethereum);
        await provider.send('eth_requestAccounts', []);
        const signer = await provider.getSigner();
        setSigner(signer);
        setAccount(await signer.getAddress());
        setError('');
      } catch (err) {
        setError('Wallet connection failed.');
      }
    } else {
      setError('MetaMask not detected.');
    }
  };

  const loadAgreements = useCallback(async () => {
    if (!signer || !account) return;
    setLoading(true);
    setError('');
    try {
      const factory = new ethers.Contract(fpgFactoryAddress, fPGFactoryAbi, signer);
      const founderAgreements = await factory.getFounderAgreements(account);
      
      const agreementPromises = founderAgreements.map(async (addr: string) => {
        try {
          const contract = new ethers.Contract(addr, fixedPaymentAgreementAbi, signer);
          const [companyName, technology, totalMilestones] = await Promise.all([
            contract.companyName(),
            contract.technology(),
            contract.totalMilestones(),
          ]);

          const milestonePromises = [];
          for (let i = 0; i < Number(totalMilestones); i++) {
            milestonePromises.push(contract.milestones(i));
          }
          const milestonesRaw = await Promise.all(milestonePromises);

          const milestones = milestonesRaw.map(m => ({
            id: m.id.toString(),
            title: m.title,
            revenue: m.revenue.toString(),
            funded: m.funded,
            status: Number(m.status),
            assignee: m.assignee,
            pendingAssignee: m.pendingAssignee,
            submissionDetails: m.submissionDetails,
          }));
          
          return { address: addr, companyName, technology, milestones };
        } catch (e) {
          console.error(`Failed to load details for agreement ${addr}`, e);
          return null;
        }
      });
      
      const results = await Promise.all(agreementPromises);
      setAgreements(results.filter(a => a !== null).reverse() as AgreementDetails[]);

    } catch (err: any) {
      setError(err.reason || err.message || 'Failed to load agreements.');
    } finally {
      setLoading(false);
    }
  }, [signer, account]);

  useEffect(() => {
    if (signer && account) {
      loadAgreements();
    }
  }, [signer, account, loadAgreements]);

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box component="header" sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Founder Dashboard
        </Typography>
        <Typography color="text.secondary">
          Manage your created agreements and milestones.
        </Typography>
      </Box>

      {!account ? (
        <Card sx={{ p: 3, textAlign: 'center' }}>
          <Typography sx={{ mb: 2 }}>Connect your wallet to manage your agreements.</Typography>
          <Button variant="contained" onClick={connectWallet}>
            Connect Wallet
          </Button>
        </Card>
      ) : (
        <>
          <Alert severity="info" sx={{ mb: 2 }}>
            Connected: <Box component="span" sx={{ fontFamily: 'monospace', wordBreak: 'break-all' }}>{account}</Box>
          </Alert>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
              <CircularProgress />
            </Box>
          ) : (
            <Box component="ul" sx={{ listStyle: 'none', p: 0 }}>
              {agreements.length > 0 ? (
                agreements.map(agreement => (
                  <AgreementCard
                    key={agreement.address}
                    details={agreement}
                    signer={signer}
                    onUpdate={loadAgreements}
                  />
                ))
              ) : (
                <Card sx={{ p: 4, textAlign: 'center' }}>
                  <Typography color="text.secondary">No agreements found for this account.</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    Create a new agreement to get started.
                  </Typography>
                </Card>
              )}
            </Box>
          )}
        </>
      )}
    </Container>
  );
};

export default FounderDashboard;