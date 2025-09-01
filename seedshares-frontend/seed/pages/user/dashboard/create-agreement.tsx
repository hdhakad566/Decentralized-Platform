import React, { useState, useMemo } from 'react';
import { ethers } from 'ethers';

// --- IMPORTANT ---
// Make sure this path correctly points to your contracts file from this component's location.
import { fpgFactoryAddress, fPGFactoryAbi } from '../../../../src/blockchain/contracts';

// MUI Components
import {
  Container, Box, Typography, Button, TextField, Checkbox, FormControlLabel,
  Card, CardContent, Grid, CircularProgress, Alert, Link, IconButton
} from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';

// Define the structure for a milestone and a bundle for the UI state
interface Milestone {
  title: string;
  payout: string;
}

interface GigBundle {
  name: string;
  milestones: Milestone[];
}

const CreateAgreement: React.FC = () => {
  // Wallet and transaction state
  const [account, setAccount] = useState<string | null>(null);
  const [signer, setSigner] = useState<ethers.Signer | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [newAgreementAddress, setNewAgreementAddress] = useState<string | null>(null);

  // Agreement Details State
  const [companyName, setCompanyName] = useState('');
  const [technology, setTechnology] = useState('');
  const [reviewPeriodDays, setReviewPeriodDays] = useState('7');
  const [equityBacked, setEquityBacked] = useState(false);

  // Gig Bundles State
  const [bundles, setBundles] = useState<GigBundle[]>([
    { name: 'Initial Bundle', milestones: [{ title: '', payout: '' }] }
  ]);
  
  // --- Wallet Connection ---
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
        setError('Failed to connect wallet. Please ensure it is unlocked and try again.');
        console.error(err);
      }
    } else {
      setError('MetaMask is not installed. Please install the browser extension to continue.');
    }
  };

  // --- UI Handlers for Bundles and Milestones ---
  const addBundle = () => {
    setBundles([...bundles, { name: `Bundle ${bundles.length + 1}`, milestones: [{ title: '', payout: '' }] }]);
  };

  const removeBundle = (bundleIndex: number) => {
    setBundles(bundles.filter((_, i) => i !== bundleIndex));
  };

  const updateBundleName = (bundleIndex: number, name: string) => {
    const newBundles = [...bundles];
    newBundles[bundleIndex].name = name;
    setBundles(newBundles);
  };

  const addMilestone = (bundleIndex: number) => {
    const newBundles = [...bundles];
    newBundles[bundleIndex].milestones.push({ title: '', payout: '' });
    setBundles(newBundles);
  };

  const removeMilestone = (bundleIndex: number, milestoneIndex: number) => {
    const newBundles = [...bundles];
    newBundles[bundleIndex].milestones = newBundles[bundleIndex].milestones.filter((_, i) => i !== milestoneIndex);
    setBundles(newBundles);
  };

  const updateMilestone = (bundleIndex: number, milestoneIndex: number, field: 'title' | 'payout', value: string) => {
    const newBundles = [...bundles];
    newBundles[bundleIndex].milestones[milestoneIndex][field] = value;
    setBundles(newBundles);
  };
  
  // Calculate total funding from all milestones for display
  const totalFunding = useMemo(() => {
    return bundles.flat().reduce((total, bundle) => 
      total + bundle.milestones.reduce((bundleTotal, milestone) => 
        bundleTotal + parseFloat(milestone.payout || '0'), 0), 0);
  }, [bundles]);


  // --- Main Form Submission Logic ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setNewAgreementAddress(null);

    if (!signer || !account) {
      setError('Please connect your wallet first.');
      return;
    }
    
    const allMilestones = bundles.flatMap(b => b.milestones);
    if (allMilestones.length === 0 || allMilestones.some(m => !m.title.trim() || !m.payout.trim() || isNaN(Number(m.payout)) || Number(m.payout) <= 0)) {
      setError('All milestones must have a valid title and a payout amount greater than zero.');
      return;
    }
    
    try {
      setLoading(true);
      const factoryContract = new ethers.Contract(fpgFactoryAddress, fPGFactoryAbi, signer);

      const titles = allMilestones.map(m => m.title);
      const revenues = allMilestones.map(m => ethers.parseEther(m.payout));
      const reviewPeriodInSeconds = BigInt(Number(reviewPeriodDays) * 24 * 60 * 60);
      
      const args = [
        reviewPeriodInSeconds,
        equityBacked,
        companyName,
        technology,
        titles,
        revenues,
      ];
      
      const tx = await factoryContract.createNewAgreement(...args);
      const receipt = await tx.wait();

      let deployedAddress = null;
      if (receipt?.logs) {
        for (const log of receipt.logs) {
           try {
             const parsedLog = factoryContract.interface.parseLog(log as ethers.Log);
             if (parsedLog && parsedLog.name === "AgreementDeployed") {
               deployedAddress = parsedLog.args[0]; 
               break;
             }
           } catch (e) { /* Ignore other events */ }
        }
      }

      if (deployedAddress) {
        setNewAgreementAddress(deployedAddress);
        setSuccess(true);
      } else {
        setError("Could not find the new agreement address in the transaction logs.");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.reason || err.message || 'An unknown error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box component="header" sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Create New Agreement
        </Typography>
        <Typography color="text.secondary">
          Use the factory to deploy a new Fixed Payment Agreement contract.
        </Typography>
      </Box>

      {!account ? (
        <Card sx={{ p: 3, textAlign: 'center' }}>
          <Typography sx={{ mb: 2 }}>Connect your wallet to get started.</Typography>
          <Button variant="contained" onClick={connectWallet}>
            Connect Wallet
          </Button>
        </Card>
      ) : (
        <Alert severity="info" sx={{ mb: 2 }}>
          Connected: <Box component="span" sx={{ fontFamily: 'monospace', wordBreak: 'break-all' }}>{account}</Box>
        </Alert>
      )}

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && newAgreementAddress && (
        <Alert severity="success" sx={{ mb: 2 }}>
          Agreement Created Successfully! <br />
          <Typography variant="body2" sx={{ fontFamily: 'monospace', wordBreak: 'break-all', mt: 1 }}>
            Address: {newAgreementAddress}
          </Typography>
          <Link href={`https://sepolia.etherscan.io/address/${newAgreementAddress}`} target="_blank" rel="noopener noreferrer">
            View on Sepolia Etherscan
          </Link>
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>1. Agreement Details</Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="Company Name" value={companyName} onChange={e => setCompanyName(e.target.value)} required />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="Technology / Project Scope" value={technology} onChange={e => setTechnology(e.target.value)} required />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth type="number" label="Review Period (days)" value={reviewPeriodDays} onChange={e => setReviewPeriodDays(e.target.value)} required InputProps={{ inputProps: { min: 1 } }} />
                  </Grid>
                  <Grid item xs={12} sm={6} sx={{ display: 'flex', alignItems: 'center' }}>
                    <FormControlLabel control={<Checkbox checked={equityBacked} onChange={e => setEquityBacked(e.target.checked)} />} label="Equity Backed Agreement" />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>2. Gig Bundles & Milestones</Typography>
                {bundles.map((bundle, bundleIndex) => (
                  <Card key={bundleIndex} variant="outlined" sx={{ mb: 2, p: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <TextField variant="standard" value={bundle.name} onChange={(e) => updateBundleName(bundleIndex, e.target.value)} placeholder="Bundle Name" />
                      {bundles.length > 1 && <Button size="small" color="error" onClick={() => removeBundle(bundleIndex)}>Remove Bundle</Button>}
                    </Box>
                    {bundle.milestones.map((milestone, milestoneIndex) => (
                      <Grid container spacing={1} key={milestoneIndex} alignItems="center" sx={{ mb: 1 }}>
                        <Grid item xs>
                          <TextField fullWidth size="small" label={`Milestone ${milestoneIndex + 1} Title`} value={milestone.title} onChange={e => updateMilestone(bundleIndex, milestoneIndex, 'title', e.target.value)} required />
                        </Grid>
                        <Grid item xs={4}>
                          <TextField fullWidth size="small" type="number" label="Payout (ETH)" value={milestone.payout} onChange={e => updateMilestone(bundleIndex, milestoneIndex, 'payout', e.target.value)} required InputProps={{ inputProps: { min: "0.000001", step: "any" } }} />
                        </Grid>
                        <Grid item xs="auto">
                          {bundle.milestones.length > 1 && (
                            <IconButton color="warning" onClick={() => removeMilestone(bundleIndex, milestoneIndex)}>
                              <RemoveCircleOutlineIcon />
                            </IconButton>
                          )}
                        </Grid>
                      </Grid>
                    ))}
                    <Button startIcon={<AddCircleOutlineIcon />} size="small" onClick={() => addMilestone(bundleIndex)}>Add Milestone</Button>
                  </Card>
                ))}
                <Button onClick={addBundle}>Add Gig Bundle</Button>
                <Typography variant="h6" sx={{ mt: 2, textAlign: 'right' }}>
                  Total Agreement Value: {totalFunding.toFixed(6)} ETH
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12}>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              size="large"
              fullWidth
              disabled={loading || !account}
              startIcon={loading && <CircularProgress size={20} color="inherit" />}
            >
              {loading ? 'Processing Transaction...' : 'Sign & Create Agreement'}
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default CreateAgreement;