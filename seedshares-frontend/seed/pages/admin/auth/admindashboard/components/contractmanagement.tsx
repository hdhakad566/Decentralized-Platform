// ContractManagement.tsx
import React from 'react';
import styled from '@emotion/styled';

const ContractTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
  color: #fff;

  th,
  td {
    padding: 15px;
    text-align: left;
    border-bottom: 1px solid #444;
    font-size: 0.9rem;
  }

  th {
    background-color: #2c2f3f;
    font-weight: bold;
  }

  tr:hover {
    background-color: #444;
  }
`;

const StatusBadge = styled.span<{ status: string }>`
  background-color: ${(props) =>
    props.status === 'Active' ? '#4caf50' :
    props.status === 'Inactive' ? '#f44336' : '#ff9800'};
  padding: 5px 10px;
  border-radius: 5px;
  color: white;
  font-weight: bold;
  font-size: 0.8rem;
`;

const AddressCell = styled.td`
  font-family: monospace;
  font-size: 0.8rem;
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const ActionButton = styled.button`
  background-color: #512da8;
  color: #fff;
  border: none;
  padding: 5px 10px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 0.8rem;

  &:hover {
    background-color: #9575cd;
  }
`;

interface Contract {
  address: string;
  founder: string;
  freelancer: string;
  isActive: boolean;
  status: string;
}

interface ContractManagementProps {
  contracts?: Contract[]; // optional for SSR safety
}

const ContractManagement: React.FC<ContractManagementProps> = ({ contracts = [] }) => {
  const formatAddress = (address: string) => {
    if (!address || address === 'Unknown') return address || 'Unknown';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const handleViewContract = (address: string) => {
    console.log('Viewing contract:', address);
  };

  const totalContracts = contracts.length;
  const activeContracts = contracts.filter((c) => c.isActive).length;

  return (
    <div>
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ color: '#fff', marginBottom: '10px' }}>Contract Overview</h3>
        <p style={{ color: '#aaa', fontSize: '0.9rem' }}>
          Total Contracts: {totalContracts} | Active: {activeContracts}
        </p>
      </div>

      <ContractTable>
        <thead>
          <tr>
            <th>Contract Address</th>
            <th>Founder</th>
            <th>Freelancer</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {contracts.map((contract, index) => (
            <tr key={index}>
              <AddressCell>{formatAddress(contract.address)}</AddressCell>
              <AddressCell>{formatAddress(contract.founder)}</AddressCell>
              <AddressCell>{formatAddress(contract.freelancer)}</AddressCell>
              <td>
                <StatusBadge status={contract.status}>
                  {contract.status}
                </StatusBadge>
              </td>
              <td>
                <ActionButton onClick={() => handleViewContract(contract.address)}>
                  View Details
                </ActionButton>
              </td>
            </tr>
          ))}
        </tbody>
      </ContractTable>

      {contracts.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', color: '#aaa' }}>
          <div style={{ fontSize: '3rem', marginBottom: '10px' }}>📄</div>
          <p>No contracts found</p>
          <p style={{ fontSize: '0.9rem' }}>Contracts will appear here once created</p>
        </div>
      )}
    </div>
  );
};

export default ContractManagement;
