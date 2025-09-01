// AdminAccess.tsx
import React, { useState, useEffect } from 'react';
import styled from '@emotion/styled';

const AccessContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const AccessCard = styled.div<{ isAdmin: boolean }>`
  background-color: #2c2f3f;
  border-radius: 8px;
  padding: 25px;
  margin-bottom: 20px;
  border-left: 4px solid ${props => props.isAdmin ? '#4caf50' : '#f44336'};
`;

const AccessTitle = styled.h3`
  color: #fff;
  margin-bottom: 20px;
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const StatusBadge = styled.span<{ isAdmin: boolean }>`
  background-color: ${props => props.isAdmin ? '#4caf50' : '#f44336'};
  color: white;
  padding: 5px 12px;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: bold;
`;

const WalletInfo = styled.div`
  background-color: #1e2329;
  border-radius: 5px;
  padding: 15px;
  margin: 15px 0;
  color: #fff;
  font-family: monospace;
  font-size: 0.9rem;
`;

const AdminAddress = styled.div`
  background-color: #1e2329;
  border-radius: 5px;
  padding: 15px;
  margin: 15px 0;
  color: #fff;
  font-family: monospace;
  font-size: 0.9rem;
`;

const ConnectButton = styled.button`
  background-color: #512da8;
  color: #fff;
  border: none;
  padding: 12px 24px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: bold;
  margin-top: 10px;

  &:hover {
    background-color: #9575cd;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const InfoBox = styled.div`
  background-color: #1e2329;
  border-left: 4px solid #512da8;
  padding: 15px;
  border-radius: 5px;
  margin-bottom: 20px;
`;

const InfoTitle = styled.h4`
  color: #fff;
  margin: 0 0 10px 0;
  font-size: 1rem;
`;

const InfoText = styled.p`
  color: #aaa;
  font-size: 0.9rem;
  margin: 0;
  line-height: 1.4;
`;

const PermissionList = styled.div`
  margin-top: 20px;
`;

const PermissionItem = styled.div<{ hasPermission: boolean }>`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  color: ${props => props.hasPermission ? '#4caf50' : '#f44336'};
  font-size: 0.9rem;
`;

const AdminAccess: React.FC = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [adminAddress, setAdminAddress] = useState('0x1234567890123456789012345678901234567890'); // Dummy admin address

  // Dummy admin check - in real implementation this would check against contract
  useEffect(() => {
    if (walletAddress && walletAddress.toLowerCase() === adminAddress.toLowerCase()) {
      setIsAdmin(true);
    } else {
      setIsAdmin(false);
    }
  }, [walletAddress, adminAddress]);

  const connectWallet = async () => {
    if (!(window as any).ethereum) {
      alert('Please install MetaMask!');
      return;
    }

    try {
      const accounts = await (window as any).ethereum.request({
        method: 'eth_requestAccounts'
      });
      
      if (accounts.length > 0) {
        setWalletAddress(accounts[0]);
        setIsConnected(true);
      }
    } catch (error) {
      console.error('Error connecting wallet:', error);
      alert('Failed to connect wallet');
    }
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <AccessContainer>
      <div style={{ marginBottom: '20px' }}>
        <h2 style={{ color: '#fff', marginBottom: '10px' }}>Admin Access Control</h2>
        <p style={{ color: '#aaa', fontSize: '0.9rem' }}>
          Verify admin permissions and manage access to admin functions
        </p>
      </div>

      <InfoBox>
        <InfoTitle>🔐 Admin Access Requirements</InfoTitle>
        <InfoText>
          Only the hardcoded admin address from the smart contract can access 
          admin functions like dispute resolution and payment configuration. 
          Connect your wallet to verify admin permissions.
        </InfoText>
      </InfoBox>

      <AccessCard isAdmin={isAdmin}>
        <AccessTitle>
          🛡️ Admin Status
          <StatusBadge isAdmin={isAdmin}>
            {isAdmin ? 'ADMIN' : 'NOT ADMIN'}
          </StatusBadge>
        </AccessTitle>

        {!isConnected ? (
          <div>
            <p style={{ color: '#aaa', marginBottom: '15px' }}>
              Connect your wallet to verify admin permissions
            </p>
            <ConnectButton onClick={connectWallet}>
              Connect Wallet
            </ConnectButton>
          </div>
        ) : (
          <div>
            <div style={{ marginBottom: '15px' }}>
              <strong style={{ color: '#fff' }}>Connected Wallet:</strong>
              <WalletInfo>{formatAddress(walletAddress)}</WalletInfo>
            </div>

            <div style={{ marginBottom: '15px' }}>
              <strong style={{ color: '#fff' }}>Admin Address:</strong>
              <AdminAddress>{formatAddress(adminAddress)}</AdminAddress>
            </div>

            <div style={{ 
              padding: '15px', 
              backgroundColor: isAdmin ? '#1b5e20' : '#b71c1c', 
              borderRadius: '5px',
              color: '#fff',
              fontSize: '0.9rem'
            }}>
              {isAdmin ? (
                <div>
                  ✅ <strong>Access Granted:</strong> You have admin permissions and can access all admin functions.
                </div>
              ) : (
                <div>
                  ❌ <strong>Access Denied:</strong> Your wallet address does not match the admin address.
                </div>
              )}
            </div>
          </div>
        )}
      </AccessCard>

      <AccessCard isAdmin={isAdmin}>
        <AccessTitle>🔑 Admin Permissions</AccessTitle>
        
        <PermissionList>
          <PermissionItem hasPermission={isAdmin}>
            {isAdmin ? '✅' : '❌'} Resolve Disputes
          </PermissionItem>
          <PermissionItem hasPermission={isAdmin}>
            {isAdmin ? '✅' : '❌'} Configure Payment Settings
          </PermissionItem>
          <PermissionItem hasPermission={isAdmin}>
            {isAdmin ? '✅' : '❌'} View All Contracts
          </PermissionItem>
          <PermissionItem hasPermission={isAdmin}>
            {isAdmin ? '✅' : '❌'} Manage System Settings
          </PermissionItem>
          <PermissionItem hasPermission={isAdmin}>
            {isAdmin ? '✅' : '❌'} Access Analytics
          </PermissionItem>
        </PermissionList>

        {!isAdmin && isConnected && (
          <div style={{ 
            marginTop: '15px', 
            padding: '10px', 
            backgroundColor: '#b71c1c', 
            borderRadius: '5px',
            color: '#fff',
            fontSize: '0.9rem'
          }}>
            ⚠️ You need admin permissions to access these functions. 
            Contact the platform administrator if you believe this is an error.
          </div>
        )}
      </AccessCard>

      <AccessCard isAdmin={isAdmin}>
        <AccessTitle>📋 Admin Functions Overview</AccessTitle>
        
        <div style={{ color: '#aaa', fontSize: '0.9rem', lineHeight: '1.6' }}>
          <div style={{ marginBottom: '10px' }}>
            <strong>Dispute Resolution:</strong> Approve or reject disputes between founders and freelancers
          </div>
          <div style={{ marginBottom: '10px' }}>
            <strong>Payment Configuration:</strong> Set PayMeFast and bounty percentages for the platform
          </div>
          <div style={{ marginBottom: '10px' }}>
            <strong>Contract Management:</strong> View and monitor all smart contracts on the platform
          </div>
          <div style={{ marginBottom: '10px' }}>
            <strong>System Settings:</strong> Configure platform-wide settings and parameters
          </div>
          <div style={{ marginBottom: '10px' }}>
            <strong>Analytics:</strong> Access detailed platform analytics and reporting
          </div>
        </div>
      </AccessCard>
    </AccessContainer>
  );
};

export default AdminAccess; 