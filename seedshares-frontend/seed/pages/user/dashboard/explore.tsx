import React, { useEffect, useState, useCallback } from 'react';
import { ethers } from 'ethers';

// --- IMPORTANT ---
// This path is corrected to point to your local config file.
// Adjust if your file structure is different.
import { fpgFactoryAddress, fPGFactoryAbi, fixedPaymentAgreementAbi } from  '../../../../src/blockchain/contracts';

// MUI Components
import {
  Container, Box, Typography, Button, Card, CardContent, Grid,
  CircularProgress, Alert, Link, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Paper
} from '@mui/material';

// --- Helper Types ---
interface MilestoneDetails {
  id: string;
  title: string;
  revenue: string;
  funded: boolean;
  status: number;
}

interface AgreementDetails {
  address: string;
  companyName: string;
  technology: string;
  escrowedAmount: string;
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
  onClaimMilestone: (agreementAddress: string, milestoneId: string, escrowAmount: string) => void;
  claimingMilestone: string | null;
  account: string | null;
}> = ({ details, onClaimMilestone, claimingMilestone, account }) => {

  const [escrowPaymentAmount, setEscrowPaymentAmount] = useState<string>('0');

  useEffect(() => {
    const fetchEscrowAmount = async () => {
      try {
        const provider = new ethers.BrowserProvider((window as any).ethereum);
        const factoryContract = new ethers.Contract(fpgFactoryAddress, fPGFactoryAbi, provider);
        const amount = await factoryContract.escrowPaymentAmount();
        setEscrowPaymentAmount(amount.toString());
      } catch (err) {
        console.error("Failed to fetch escrow payment amount:", err);
      }
    };
    fetchEscrowAmount();
  }, []);

  const firstUnclaimedMilestone = details.milestones.find(m => m.status === 0 && m.funded);

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography variant="h6" component="h3" fontWeight="bold">{details.companyName}</Typography>
            <Typography variant="body2" color="text.secondary">{details.technology}</Typography>
            <Link href={`https://sepolia.etherscan.io/address/${details.address}`} target="_blank" rel="noopener noreferrer" variant="caption" sx={{ fontFamily: 'monospace' }}>
              {details.address}
            </Link>
          </Box>
          <Box sx={{ textAlign: 'right' }}>
            <Typography variant="h6" color="primary.main" fontWeight="bold">{ethers.formatEther(details.escrowedAmount)} ETH</Typography>
            <Typography variant="caption" color="text.secondary">Currently in Escrow</Typography>
          </Box>
        </Box>

        <Box sx={{ mt: 2 }}>
          <Typography variant="subtitle1" gutterBottom>Milestones</Typography>
          <TableContainer component={Paper}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>#</TableCell>
                  <TableCell>Title</TableCell>
                  <TableCell align="right">Payout (ETH)</TableCell>
                  <TableCell align="center">Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {details.milestones.map((m, idx) => (
                  <TableRow key={m.id}>
                    <TableCell>{idx + 1}</TableCell>
                    <TableCell>{m.title}</TableCell>
                    <TableCell align="right" sx={{fontFamily: 'monospace'}}>{ethers.formatEther(m.revenue)}</TableCell>
                    <TableCell align="center">
                      <Alert icon={false} severity={m.funded ? 'success' : 'warning'} sx={{ py: 0, px: 1, fontSize: '0.75rem', justifyContent: 'center' }}>
                         {m.funded ? 'Funded' : 'Not Funded'}
                      </Alert>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>

        {firstUnclaimedMilestone && account && (
          <Box sx={{ mt: 2, pt: 2, borderTop: 1, borderColor: 'divider', textAlign: 'center' }}>
            <Button
              variant="contained"
              color="success"
              onClick={() => onClaimMilestone(details.address, firstUnclaimedMilestone.id, escrowPaymentAmount)}
              disabled={!!claimingMilestone}
              startIcon={claimingMilestone === `${details.address}-${firstUnclaimedMilestone.id}` && <CircularProgress size={20} color="inherit" />}
            >
              {claimingMilestone === `${details.address}-${firstUnclaimedMilestone.id}`
                ? 'Claiming...'
                : `Claim Milestone #${Number(firstUnclaimedMilestone.id) + 1} (Pay ${ethers.formatEther(escrowPaymentAmount)} ETH Escrow)`}
            </Button>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};


// --- Main Component: ExploreAgreements ---
const ExploreAgreements: React.FC = () => {
  const [account, setAccount] = useState<string | null>(null);
  const [signer, setSigner] = useState<ethers.Signer | null>(null);
  const [agreements, setAgreements] = useState<AgreementDetails[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [claimingMilestone, setClaimingMilestone] = useState<string | null>(null); // Format: "address-milestoneId"
  const [success, setSuccess] = useState('');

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
        setError('Wallet connection failed. Please try again.');
      }
    } else {
      setError('MetaMask not detected. Please install the extension.');
    }
  };

  const loadAgreements = useCallback(async () => {
    if (!signer) return;
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const factory = new ethers.Contract(fpgFactoryAddress, fPGFactoryAbi, signer);
      const allAgreementAddresses = await factory.getAllAgreements();
      
      const agreementPromises = allAgreementAddresses.map(async (addr: string) => {
        try {
          const contract = new ethers.Contract(addr, fixedPaymentAgreementAbi, signer);
          const [companyName, technology, escrowedAmount, totalMilestones] = await Promise.all([
            contract.companyName(),
            contract.technology(),
            contract.escrowedAmount(),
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
          }));
          
          if (milestones.some(m => m.status === 0 && m.funded)) {
            return {
              address: addr,
              companyName,
              technology,
              escrowedAmount: escrowedAmount.toString(),
              milestones,
            };
          }
          return null;
        } catch (e) {
          console.error(`Failed to load details for agreement ${addr}`, e);
          return null;
        }
      });
      
      const results = await Promise.all(agreementPromises);
      setAgreements(results.filter(a => a !== null) as AgreementDetails[]);

    } catch (err: any) {
      setError(err.reason || err.message || 'Failed to load agreements from the factory.');
    } finally {
      setLoading(false);
    }
  }, [signer]);

  useEffect(() => {
    if (signer) {
      loadAgreements();
    }
  }, [signer, success]); // Reload agreements on successful claim

  const handleClaimMilestone = async (agreementAddress: string, milestoneId: string, escrowAmount: string) => {
    if (!signer) return;
    setClaimingMilestone(`${agreementAddress}-${milestoneId}`);
    setError('');
    setSuccess('');
    try {
      const contract = new ethers.Contract(agreementAddress, fixedPaymentAgreementAbi, signer);
      const tx = await contract.requestMilestoneClaim(milestoneId, { value: escrowAmount });
      await tx.wait();
      setSuccess(`Successfully requested claim for Milestone #${Number(milestoneId) + 1}!`);
    } catch (err: any) {
      setError(err.reason || err.message || 'Failed to claim milestone.');
    } finally {
      setClaimingMilestone(null);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box component="header" sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Explore Agreements
        </Typography>
        <Typography color="text.secondary">
          Browse and claim available milestones from funded agreements.
        </Typography>
      </Box>

      {!account ? (
        <Card sx={{ p: 3, textAlign: 'center' }}>
          <Typography sx={{ mb: 2 }}>Connect your wallet to view available agreements.</Typography>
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
          {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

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
                    onClaimMilestone={handleClaimMilestone}
                    claimingMilestone={claimingMilestone}
                    account={account}
                  />
                ))
              ) : (
                <Card sx={{ p: 4, textAlign: 'center' }}>
                  <Typography color="text.secondary">No claimable agreements found.</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    This page only shows agreements with at least one milestone that has been funded by the founder but not yet claimed by a freelancer.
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

export default ExploreAgreements;