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
interface DisputedMilestone {
  agreementAddress: string;
  milestoneId: string;
  title: string;
  revenue: string;
  companyName: string;
  disapprovalReason: string;
}

// --- Main Component: AdminDashboard ---
const AdminDashboard: React.FC = () => {
  // Wallet and access control state
  const [account, setAccount] = useState<string | null>(null);
  const [signer, setSigner] = useState<ethers.Signer | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  
  // UI and data state
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // Verification state
  const [agreementToVerify, setAgreementToVerify] = useState('');
  const [userToVerify, setUserToVerify] = useState('');
  
  // Dispute state
  const [disputes, setDisputes] = useState<DisputedMilestone[]>([]);

  // --- Wallet Connection and Admin Check ---
  const connectAndCheckAdmin = useCallback(async () => {
    if (!(window as any).ethereum) {
      setError('MetaMask not detected.');
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const provider = new ethers.BrowserProvider((window as any).ethereum);
      await provider.send('eth_requestAccounts', []);
      const signer = await provider.getSigner();
      const userAddress = await signer.getAddress();
      setSigner(signer);
      setAccount(userAddress);

      const factory = new ethers.Contract(fpgFactoryAddress, fPGFactoryAbi, provider);
      const contractAdmin = await factory.admin();

      if (userAddress.toLowerCase() === contractAdmin.toLowerCase()) {
        setIsAdmin(true);
        setError('');
      } else {
        setIsAdmin(false);
        setError("Access Denied: You are not the contract admin.");
      }
    } catch (err: any) {
      setError(err.message || 'Failed to connect wallet or check admin status.');
      setIsAdmin(false);
    } finally {
      setLoading(false);
    }
  }, []);

  // --- Data Loading for Admin ---
  const loadDisputes = useCallback(async () => {
    if (!isAdmin || !signer) return;
    setLoading(true);
    try {
      const factory = new ethers.Contract(fpgFactoryAddress, fPGFactoryAbi, signer);
      const allAgreements = await factory.getAllAgreements();
      
      const disputePromises = allAgreements.map(async (addr: string) => {
        try {
          const contract = new ethers.Contract(addr, fixedPaymentAgreementAbi, signer);
          const totalMilestones = await contract.totalMilestones();
          const companyName = await contract.companyName();
          
          let foundDisputes: DisputedMilestone[] = [];
          for (let i = 0; i < Number(totalMilestones); i++) {
            const m = await contract.milestones(i);
            // Status 4 is "Disapproved"
            if (Number(m.status) === 4) { 
              foundDisputes.push({
                agreementAddress: addr,
                milestoneId: m.id.toString(),
                title: m.title,
                revenue: m.revenue.toString(),
                companyName: companyName,
                disapprovalReason: m.disapprovalReason,
              });
            }
          }
          return foundDisputes;
        } catch {
          return []; // Ignore agreements that fail to load
        }
      });

      const results = await Promise.all(disputePromises);
      setDisputes(results.flat());

    } catch (err: any) {
      setError(err.reason || err.message || 'Failed to load disputes.');
    } finally {
      setLoading(false);
    }
  }, [isAdmin, signer]);

  useEffect(() => {
    // Automatically connect and check if admin on page load
    connectAndCheckAdmin();
  }, [connectAndCheckAdmin]);

  useEffect(() => {
    if (isAdmin) {
      loadDisputes();
    }
  }, [isAdmin, loadDisputes]);

  // --- Admin Actions ---
  const handleVerifyUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin || !signer || !agreementToVerify || !userToVerify) return;
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const contract = new ethers.Contract(agreementToVerify, fixedPaymentAgreementAbi, signer);
      const tx = await contract.setVerificationStatus(userToVerify, true);
      await tx.wait();
      setSuccess(`User ${userToVerify.slice(0, 6)}... verified for agreement ${agreementToVerify.slice(0, 6)}...`);
      setUserToVerify('');
      setAgreementToVerify('');
    } catch (err: any) {
      setError(err.reason || err.message || 'Failed to verify user.');
    } finally {
      setLoading(false);
    }
  };

  const handleResolveDispute = async (agreementAddress: string, milestoneId: string, approve: boolean) => {
    if (!isAdmin || !signer) return;
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const contract = new ethers.Contract(agreementAddress, fixedPaymentAgreementAbi, signer);
      const tx = await contract.adminResolveDispute(milestoneId, approve);
      await tx.wait();
      setSuccess(`Dispute for milestone #${Number(milestoneId) + 1} resolved.`);
      loadDisputes(); // Refresh the list
    } catch (err: any) {
      setError(err.reason || err.message || 'Failed to resolve dispute.');
    } finally {
      setLoading(false);
    }
  };

  if (loading && !account) {
    return (
      <Container maxWidth="md" sx={{ py: 4, textAlign: 'center' }}>
        <CircularProgress />
        <Typography>Connecting to wallet...</Typography>
      </Container>
    );
  }

  if (!isAdmin) {
    return (
      <Container maxWidth="sm" sx={{ py: 4 }}>
        <Card sx={{ p: 3, textAlign: 'center' }}>
          <Typography variant="h5" color="error" gutterBottom>Access Denied</Typography>
          <Typography color="text.secondary">
            {error || "You are not the contract admin."}
          </Typography>
          {account && <Typography variant="body2" sx={{ fontFamily: 'monospace', mt: 2, wordBreak: 'break-all' }}>Connected: {account}</Typography>}
          <Button variant="contained" onClick={connectAndCheckAdmin} sx={{mt: 2}}>Retry Connection</Button>
        </Card>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box component="header" sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Admin Dashboard
        </Typography>
        <Typography color="text.secondary">
          Manage user verification and resolve disputes.
        </Typography>
      </Box>

      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Grid container spacing={3}>
        {/* --- User Verification Section --- */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>User Verification</Typography>
              <Box component="form" onSubmit={handleVerifyUser} sx={{ mt: 2 }}>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField fullWidth label="Agreement Address" value={agreementToVerify} onChange={e => setAgreementToVerify(e.target.value)} required placeholder="0x..." />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField fullWidth label="Freelancer Address to Verify" value={userToVerify} onChange={e => setUserToVerify(e.target.value)} required placeholder="0x..." />
                  </Grid>
                  <Grid item xs={12}>
                    <Button type="submit" variant="contained" color="success" fullWidth disabled={loading}>
                      {loading ? <CircularProgress size={24}/> : 'Verify User'}
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* --- Dispute Management Section --- */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Active Disputes</Typography>
              {loading ? <CircularProgress /> : (
                <Box sx={{ mt: 2 }}>
                  {disputes.length > 0 ? disputes.map(d => (
                    <Card key={`${d.agreementAddress}-${d.milestoneId}`} variant="outlined" sx={{ mb: 2, p: 2 }}>
                      <Typography variant="subtitle1" fontWeight="bold">{d.companyName} - Milestone #{Number(d.milestoneId) + 1}: {d.title}</Typography>
                      <Typography variant="caption" sx={{ fontFamily: 'monospace' }}>Agreement: {d.agreementAddress}</Typography>
                      <Typography variant="body2" sx={{ mt: 1 }}><b>Reason:</b> {d.disapprovalReason}</Typography>
                      <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                        <Button size="small" variant="contained" color="success" onClick={() => handleResolveDispute(d.agreementAddress, d.milestoneId, true)}>
                          Approve (Favor Freelancer)
                        </Button>
                        <Button size="small" variant="outlined" color="error" onClick={() => handleResolveDispute(d.agreementAddress, d.milestoneId, false)}>
                          Reject (Favor Founder)
                        </Button>
                      </Box>
                    </Card>
                  )) : <Typography color="text.secondary">No active disputes found.</Typography>}
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default AdminDashboard;