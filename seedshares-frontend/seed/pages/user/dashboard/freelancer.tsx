import React, { useEffect, useState, useCallback } from 'react';
import { ethers } from 'ethers';

// --- IMPORTANT ---
// Make sure this path correctly points to your contracts file from this component's location.
import { fpgFactoryAddress, fPGFactoryAbi, fixedPaymentAgreementAbi } from '../../../../src/blockchain/contracts';

// MUI Components
import {
  Container, Box, Typography, Button, Card, CardContent, Grid,
  CircularProgress, Alert, Link, TextField, TextareaAutosize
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
  0: { text: "Pending Start", color: "warning" },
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
  onUpdate: () => void;
}> = ({ details, signer, onUpdate }) => {
  const [loadingAction, setLoadingAction] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [submissionText, setSubmissionText] = useState<{ [key: string]: string }>({});

  const handleAction = async (action: Promise<any>, actionId: string) => {
    if (!signer) return;
    setLoadingAction(actionId);
    setError('');
    try {
      const tx = await action;
      await tx.wait();
      onUpdate();
    } catch (err: any) {
      setError(err.reason || err.message || 'An error occurred.');
    } finally {
      setLoadingAction(null);
    }
  };

  const startMilestone = (milestoneId: string) => {
    const contract = new ethers.Contract(details.address, fixedPaymentAgreementAbi, signer);
    handleAction(contract.startMilestone(milestoneId), `start-${milestoneId}`);
  };

  const submitMilestone = (milestoneId: string) => {
    const detailsText = submissionText[milestoneId];
    if (!detailsText || !detailsText.trim()) {
      setError("Submission details cannot be empty.");
      return;
    }
    const contract = new ethers.Contract(details.address, fixedPaymentAgreementAbi, signer);
    handleAction(contract.submitMilestone(milestoneId, detailsText), `submit-${milestoneId}`);
  };
  
  const payMeFast = (milestoneId: string) => {
    const contract = new ethers.Contract(details.address, fixedPaymentAgreementAbi, signer);
    handleAction(contract.payMeFast(milestoneId), `payMeFast-${milestoneId}`);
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
          <Typography variant="subtitle1" gutterBottom>Your Assigned Milestones</Typography>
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

              <Box sx={{ mt: 2, pt: 2, borderTop: 1, borderColor: 'divider' }}>
                {m.status === 0 && (
                  <Button variant="contained" onClick={() => startMilestone(m.id)} disabled={loadingAction === `start-${m.id}`}>
                    {loadingAction === `start-${m.id}` ? <CircularProgress size={24} /> : 'Start Work'}
                  </Button>
                )}
                
                {m.status === 1 && (
                  <Box>
                    <TextareaAutosize
                      minRows={3}
                      placeholder="Enter submission details (e.g., link to GitHub, Figma, etc.)"
                      onChange={(e) => setSubmissionText(prev => ({ ...prev, [m.id]: e.target.value }))}
                      style={{ width: '100%', padding: '8px', marginBottom: '8px', background: '#333', color: '#fff', border: '1px solid #555', borderRadius: '4px' }}
                    />
                    <Button variant="contained" onClick={() => submitMilestone(m.id)} disabled={loadingAction === `submit-${m.id}` || !submissionText[m.id]}>
                      {loadingAction === `submit-${m.id}` ? <CircularProgress size={24} /> : 'Submit Work'}
                    </Button>
                  </Box>
                )}
                
                {m.status === 3 && !m.paid && (
                   <Button variant="contained" color="secondary" onClick={() => payMeFast(m.id)} disabled={loadingAction === `payMeFast-${m.id}`}>
                      {loadingAction === `payMeFast-${m.id}` ? <CircularProgress size={24} /> : 'Request Pay Me Fast'}
                    </Button>
                )}
              </Box>
            </Card>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};


// --- Main Component: FreelancerDashboard ---
const FreelancerDashboard: React.FC = () => {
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
      const freelancerAgreements = await factory.getFreelancerAgreements(account);
      
      const agreementPromises = freelancerAgreements.map(async (addr: string) => {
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

          const assignedMilestones = milestonesRaw
            .map(m => ({
              id: m.id.toString(),
              title: m.title,
              revenue: m.revenue.toString(),
              funded: m.funded,
              status: Number(m.status),
              assignee: m.assignee,
              pendingAssignee: m.pendingAssignee,
              submissionDetails: m.submissionDetails,
              paid: m.paid,
            }))
            .filter(m => m.assignee.toLowerCase() === account.toLowerCase());
          
          if (assignedMilestones.length > 0) {
            return { address: addr, companyName, technology, milestones: assignedMilestones };
          }
          return null;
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
          Freelancer Dashboard
        </Typography>
        <Typography color="text.secondary">
          Manage your assigned milestones and submit your work.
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
                  <Typography color="text.secondary">No active agreements found for this account.</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    Go to the Explore page to find and claim new work.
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

export default FreelancerDashboard;