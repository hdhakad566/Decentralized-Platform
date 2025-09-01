// DisputeManagement.tsx
import React, { useState } from 'react';
import styled from '@emotion/styled';

const DisputeContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;



const DisputeCard = styled.div<{ status: string }>`
  background-color: #2c2f3f;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 15px;
  border-left: 4px solid ${props => {
    switch (props.status) {
      case 'pending': return '#ff9800';
      case 'resolved': return '#4caf50';
      case 'rejected': return '#f44336';
      default: return '#512da8';
    }
  }};
`;

const DisputeHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
`;

const DisputeTitle = styled.h3`
  color: #fff;
  margin: 0;
  font-size: 1.1rem;
`;

const StatusBadge = styled.span<{ status: string }>`
  background-color: ${props => {
    switch (props.status) {
      case 'pending': return '#ff9800';
      case 'resolved': return '#4caf50';
      case 'rejected': return '#f44336';
      default: return '#512da8';
    }
  }};
  color: white;
  padding: 5px 12px;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: bold;
`;

const DisputeDetails = styled.div`
  color: #aaa;
  font-size: 0.9rem;
  margin-bottom: 15px;
`;

const DisputeActions = styled.div`
  display: flex;
  gap: 10px;
`;

const ActionButton = styled.button<{ variant: 'approve' | 'reject' | 'neutral' }>`
  padding: 8px 16px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: bold;
  background-color: ${props => {
    switch (props.variant) {
      case 'approve': return '#4caf50';
      case 'reject': return '#f44336';
      default: return '#512da8';
    }
  }};
  color: white;

  &:hover {
    opacity: 0.8;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const DisputeReason = styled.div`
  background-color: #1e2329;
  padding: 10px;
  border-radius: 5px;
  margin: 10px 0;
  color: #fff;
  font-size: 0.9rem;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 40px;
  color: #aaa;
`;

interface Dispute {
  id: string;
  contractAddress: string;
  milestoneId: number;
  freelancer: string;
  founder: string;
  reason: string;
  status: 'pending' | 'resolved' | 'rejected';
  timestamp: string;
  amount: string;
}

const DisputeManagement: React.FC = () => {
  const [disputes, setDisputes] = useState<Dispute[]>([
    {
      id: '1',
      contractAddress: '0x1234...5678',
      milestoneId: 1,
      freelancer: '0xabcd...efgh',
      founder: '0x9876...5432',
      reason: 'Milestone deliverables not meeting quality standards. Code review shows multiple bugs and incomplete features.',
      status: 'pending',
      timestamp: '2024-01-15T10:30:00Z',
      amount: '0.5 ETH'
    },
    {
      id: '2',
      contractAddress: '0x5678...9abc',
      milestoneId: 2,
      freelancer: '0xefgh...ijkl',
      founder: '0x5432...1098',
      reason: 'Work completed successfully but payment delayed. All requirements met as per agreement.',
      status: 'resolved',
      timestamp: '2024-01-14T15:45:00Z',
      amount: '0.3 ETH'
    },
    {
      id: '3',
      contractAddress: '0x9abc...def0',
      milestoneId: 1,
      freelancer: '0xijkl...mnop',
      founder: '0x1098...7654',
      reason: 'Incomplete work submitted. Missing key features and documentation.',
      status: 'rejected',
      timestamp: '2024-01-13T09:20:00Z',
      amount: '0.8 ETH'
    }
  ]);

  const handleResolveDispute = (disputeId: string, action: 'approve' | 'reject') => {
    setDisputes(prev => prev.map(dispute => 
      dispute.id === disputeId 
        ? { ...dispute, status: action === 'approve' ? 'resolved' : 'rejected' }
        : dispute
    ));
    
    // Dummy action - in real implementation this would call smart contract
    console.log(`Dispute ${disputeId} ${action}d`);
    alert(`Dispute ${action}d successfully!`);
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString();
  };

  const pendingDisputes = disputes.filter(d => d.status === 'pending');
  const resolvedDisputes = disputes.filter(d => d.status === 'resolved');
  const rejectedDisputes = disputes.filter(d => d.status === 'rejected');

  return (
    <DisputeContainer>
      <div style={{ marginBottom: '20px' }}>
        <h2 style={{ color: '#fff', marginBottom: '10px' }}>Dispute Management</h2>
        <div style={{ display: 'flex', gap: '20px', color: '#aaa', fontSize: '0.9rem' }}>
          <span>Pending: {pendingDisputes.length}</span>
          <span>Resolved: {resolvedDisputes.length}</span>
          <span>Rejected: {rejectedDisputes.length}</span>
        </div>
      </div>

      {disputes.length === 0 ? (
        <EmptyState>
          <div style={{ fontSize: '3rem', marginBottom: '10px' }}>⚖️</div>
          <p>No disputes found</p>
          <p style={{ fontSize: '0.9rem' }}>Disputes will appear here when raised</p>
        </EmptyState>
      ) : (
        disputes.map((dispute) => (
          <DisputeCard key={dispute.id} status={dispute.status}>
            <DisputeHeader>
              <DisputeTitle>
                Dispute #{dispute.id} - Milestone {dispute.milestoneId}
              </DisputeTitle>
              <StatusBadge status={dispute.status}>
                {dispute.status.toUpperCase()}
              </StatusBadge>
            </DisputeHeader>

            <DisputeDetails>
              <div><strong>Contract:</strong> {formatAddress(dispute.contractAddress)}</div>
              <div><strong>Freelancer:</strong> {formatAddress(dispute.freelancer)}</div>
              <div><strong>Founder:</strong> {formatAddress(dispute.founder)}</div>
              <div><strong>Amount:</strong> {dispute.amount}</div>
              <div><strong>Date:</strong> {formatDate(dispute.timestamp)}</div>
            </DisputeDetails>

            <DisputeReason>
              <strong>Reason:</strong> {dispute.reason}
            </DisputeReason>

            {dispute.status === 'pending' && (
              <DisputeActions>
                <ActionButton 
                  variant="approve" 
                  onClick={() => handleResolveDispute(dispute.id, 'approve')}
                >
                  Approve Dispute
                </ActionButton>
                <ActionButton 
                  variant="reject" 
                  onClick={() => handleResolveDispute(dispute.id, 'reject')}
                >
                  Reject Dispute
                </ActionButton>
              </DisputeActions>
            )}

            {dispute.status !== 'pending' && (
              <div style={{ color: '#aaa', fontSize: '0.9rem' }}>
                <strong>Resolution:</strong> {dispute.status === 'resolved' ? 'Approved' : 'Rejected'}
              </div>
            )}
          </DisputeCard>
        ))
      )}
    </DisputeContainer>
  );
};

export default DisputeManagement; 