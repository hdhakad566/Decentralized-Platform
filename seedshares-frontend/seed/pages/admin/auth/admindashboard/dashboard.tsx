// DashboardPage.tsx
import React, { useState, useEffect } from 'react';
import SidebarComponent from './components/sidebar';
import DashboardCardComponent from './components/dashboardcard';
import MediaManagement from './components/mediamanagement';
import UserManagement from './components/usermanagement';
import EditableFieldComponent from './components/editfield';
import AnalyticsDashboard from './components/analytics';
import ContractManagement from './components/contractmanagement';
import SystemSettings from './components/systemsettings';
import NotificationPanel from './components/notificationpanel';
import DisputeManagement from './components/disputemanagement';
import PaymentSettings from './components/paymentsettings';
import AdminAccess from './components/adminaccess';
import styled from '@emotion/styled';
import { ethers } from 'ethers';
import { FPGFactoryABI, FPGFactoryAddress } from '../../../../src/blockchain/contracts';

// Sidebar Styling
const Sidebar = styled.div`
  width: 240px;
  height: 100vh;
  background-color: #2c2f3f;
  position: fixed;
  top: 0;
  left: 0;
  padding: 20px;
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: 2px 0 5px rgba(0, 0, 0, 0.1);
`;

const SidebarItem = styled.div`
  padding: 15px 0;
  cursor: pointer;
  font-size: 1.1rem;

  &:hover {
    background-color: #1e2329;
    transition: 0.3s;
  }
`;

const SidebarHeader = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
  color: #ffffff;
  margin-bottom: 30px;
`;

const SidebarFooter = styled.div`
  text-align: center;
  font-size: 0.9rem;
  color: #aaa;
`;

// Top Navigation Styling
const TopNav = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background-color: #1e2329;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: fixed;
  top: 0;
  left: 240px;
  right: 0;
  z-index: 1000;
`;

const TopNavTitle = styled.h1`
  font-size: 1.6rem;
  font-weight: bold;
  color: #fff;
`;

const TopNavActions = styled.div`
  display: flex;
  gap: 20px;
  align-items: center;
`;

const ActionButton = styled.button`
  padding: 10px 20px;
  background-color: #512da8;
  color: #fff;
  border: none;
  border-radius: 50px;
  cursor: pointer;

  &:hover {
    background-color: #9575cd;
  }
`;

// Content Styling
const Content = styled.div`
  margin-left: 240px;
  margin-top: 80px;
  padding: 20px;
  background-color: #121212;
  min-height: 100vh;
  color: #fff;
  overflow-x: hidden;
`;

// Dashboard Cards Styling
const DashboardCard = styled.div`
  background-color: #1e2329;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  padding: 20px;
  margin: 10px;
  flex: 1;
  transition: transform 0.3s;
  color: #fff;

  &:hover {
    transform: scale(1.05);
  }
`;

const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  margin-top: 20px;
`;

const FullWidthCard = styled.div`
  grid-column: 1 / -1;
  background-color: #1e2329;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  padding: 20px;
  margin: 10px 0;
  color: #fff;
`;

const TabContainer = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  flex-wrap: wrap;
`;

const Tab = styled.button<{ active: boolean }>`
  padding: 10px 20px;
  background-color: ${props => props.active ? '#512da8' : '#2c2f3f'};
  color: #fff;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s;

  &:hover {
    background-color: ${props => props.active ? '#9575cd' : '#1e2329'};
  }
`;

// Media Management Section Styling
const DropzoneArea = styled.div`
  border: 2px dashed #ffffff;
  border-radius: 10px;
  padding: 20px;
  text-align: center;
  margin-bottom: 20px;
  color: #fff;
  background-color: #1e2329;
`;

const MediaFileList = styled.div`
  margin-top: 20px;
`;

// Editable Field Section Styling
const EditableField = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 20px;
`;

const TextField = styled.textarea`
  background-color: #1e2329;
  color: #fff;
  padding: 10px;
  border-radius: 5px;
  border: none;
  resize: none;
`;

const ToggleSwitch = styled.input`
  margin-top: 10px;
  cursor: pointer;
`;

// User Management Section Styling
const UserTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
  color: #fff;

  th,
  td {
    padding: 15px;
    text-align: left;
    border-bottom: 1px solid #444;
  }

  th {
    background-color: #2c2f3f;
  }

  tr:hover {
    background-color: #444;
  }
`;

const UserActionButton = styled.button`
  background-color: #512da8;
  color: #fff;
  border: none;
  padding: 5px 10px;
  border-radius: 5px;
  cursor: pointer;

  &:hover {
    background-color: #9575cd;
  }
`;

const UserStatus = styled.span`
  background-color: ${(props: { status: string }) =>
    props.status === 'active' ? '#4caf50' : '#f44336'};
  padding: 5px 10px;
  border-radius: 5px;
  color: white;
  font-weight: bold;
`;

const DashboardPage: React.FC = () => {
  const [pricing, setPricing] = useState<string>('100');
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [notifications, setNotifications] = useState<any[]>([]);
  
  // Blockchain user state
  const [users, setUsers] = useState<any[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [contracts, setContracts] = useState<any[]>([]);
  const [loadingContracts, setLoadingContracts] = useState(false);

  // Analytics state
  const [analytics, setAnalytics] = useState({
    totalUsers: 0,
    totalContracts: 0,
    totalValue: 0,
    activeAgreements: 0
  });

  // Fetch users from blockchain
  useEffect(() => {
    async function fetchUsers() {
      setLoadingUsers(true);
      try {
        if (!(window as any).ethereum) {
          setUsers([]);
          setLoadingUsers(false);
          return;
        }
        const provider = new ethers.BrowserProvider((window as any).ethereum);
        const factory = new ethers.Contract(FPGFactoryAddress, FPGFactoryABI, provider);
        const all = await factory.getAllAgreements();
        
        // Collect all founders and freelancers
        const uniqueFounders = new Set<string>();
        const uniqueFreelancers = new Set<string>();
        for (const addr of all) {
          try {
            const agreement = new ethers.Contract(addr, [
              'function founder() view returns (address)',
              'function freelancer() view returns (address)'
            ], provider);
            const founder = await agreement.founder();
            uniqueFounders.add(founder);
            const freelancer = await agreement.freelancer();
            if (freelancer !== ethers.ZeroAddress) uniqueFreelancers.add(freelancer);
          } catch {}
        }
        
        // Fetch agreements for each user
        const userAgs: any = {};
        for (const founder of uniqueFounders) {
          userAgs[founder] = await factory.getFounderAgreements(founder);
        }
        for (const freelancer of uniqueFreelancers) {
          userAgs[freelancer] = await factory.getFreelancerAgreements(freelancer);
        }
        
        // Prepare user list for table
        const userList = [
          ...Array.from(uniqueFounders).map(addr => ({
            id: addr,
            name: 'Founder',
            email: addr,
            status: 'active',
            agreementCount: userAgs[addr]?.length || 0,
            role: 'Founder',
          })),
          ...Array.from(uniqueFreelancers).map(addr => ({
            id: addr,
            name: 'Freelancer',
            email: addr,
            status: 'active',
            agreementCount: userAgs[addr]?.length || 0,
            role: 'Freelancer',
          })),
        ];
        setUsers(userList);
        
        // Update analytics
        setAnalytics({
          totalUsers: userList.length,
          totalContracts: all.length,
          totalValue: 0, // Would need to calculate from contract data
          activeAgreements: all.length
        });
      } catch {
        setUsers([]);
      }
      setLoadingUsers(false);
    }
    fetchUsers();
  }, []);

  // Fetch contracts
  useEffect(() => {
    async function fetchContracts() {
      setLoadingContracts(true);
      try {
        if (!(window as any).ethereum) {
          setContracts([]);
          setLoadingContracts(false);
          return;
        }
        const provider = new ethers.BrowserProvider((window as any).ethereum);
        const factory = new ethers.Contract(FPGFactoryAddress, FPGFactoryABI, provider);
        const all = await factory.getAllAgreements();
        
        const contractDetails = await Promise.all(
          all.map(async (addr: string) => {
            try {
              const agreement = new ethers.Contract(addr, [
                'function founder() view returns (address)',
                'function freelancer() view returns (address)',
                'function cancelled() view returns (bool)'
              ], provider);
              
              const founder = await agreement.founder();
              const freelancer = await agreement.freelancer();
              const cancelled = await agreement.cancelled();
              
              return {
                address: addr,
                founder,
                freelancer,
                isActive: !cancelled,
                status: cancelled ? 'Cancelled' : 'Active'
              };
            } catch {
              return {
                address: addr,
                founder: 'Unknown',
                freelancer: 'Unknown',
                isActive: false,
                status: 'Error'
              };
            }
          })
        );
        
        setContracts(contractDetails);
      } catch {
        setContracts([]);
      }
      setLoadingContracts(false);
    }
    fetchContracts();
  }, []);

  // Add sample notifications
  useEffect(() => {
    setNotifications([
      {
        id: 1,
        type: 'info',
        message: 'New user registration detected',
        timestamp: new Date().toISOString()
      },
      {
        id: 2,
        type: 'success',
        message: 'Contract agreement completed',
        timestamp: new Date(Date.now() - 3600000).toISOString()
      },
      {
        id: 3,
        type: 'warning',
        message: 'System maintenance scheduled',
        timestamp: new Date(Date.now() - 7200000).toISOString()
      }
    ]);
  }, []);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <DashboardGrid>
            <DashboardCardComponent title="Analytics Overview">
              <AnalyticsDashboard data={analytics} />
            </DashboardCardComponent>
            
            <DashboardCardComponent title="Recent Activity">
              <NotificationPanel notifications={notifications} />
            </DashboardCardComponent>
            
            <DashboardCardComponent title="Quick Actions">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <button style={{ padding: '10px', backgroundColor: '#512da8', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                  View All Contracts
                </button>
                <button style={{ padding: '10px', backgroundColor: '#512da8', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                  Manage Users
                </button>
                <button style={{ padding: '10px', backgroundColor: '#512da8', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                  System Settings
                </button>
              </div>
            </DashboardCardComponent>
          </DashboardGrid>
        );
        
      case 'users':
        return (
          <FullWidthCard>
            <h2>User Management</h2>
            {loadingUsers ? (
              <div>Loading users from blockchain...</div>
            ) : (
              <UserManagement users={users} toggleUserStatus={() => {}} />
            )}
          </FullWidthCard>
        );
        
      case 'contracts':
        return (
          <FullWidthCard>
            <h2>Contract Management</h2>
            {loadingContracts ? (
              <div>Loading contracts from blockchain...</div>
            ) : (
              <ContractManagement contracts={contracts} />
            )}
          </FullWidthCard>
        );
        
      case 'disputes':
        return (
          <FullWidthCard>
            <DisputeManagement />
          </FullWidthCard>
        );
        
      case 'payments':
        return (
          <FullWidthCard>
            <PaymentSettings />
          </FullWidthCard>
        );
        
      case 'access':
        return (
          <FullWidthCard>
            <AdminAccess />
          </FullWidthCard>
        );
        
      case 'media':
        return (
          <DashboardGrid>
            <DashboardCardComponent title="Media Management">
              <MediaManagement />
            </DashboardCardComponent>
          </DashboardGrid>
        );
        
      case 'settings':
        return (
          <DashboardGrid>
            <DashboardCardComponent title="Pricing Control">
              <EditableFieldComponent value={pricing} onChange={(e) => setPricing(e.target.value)} />
            </DashboardCardComponent>
            
            <DashboardCardComponent title="System Settings">
              <SystemSettings />
            </DashboardCardComponent>
          </DashboardGrid>
        );
        
      default:
        return null;
    }
  };

  return (
    <div>
      <SidebarComponent activeTab={activeTab} setActiveTab={setActiveTab} />
      <Content>
        <TabContainer>
          <Tab active={activeTab === 'overview'} onClick={() => setActiveTab('overview')}>
            Overview
          </Tab>
          <Tab active={activeTab === 'users'} onClick={() => setActiveTab('users')}>
            Users
          </Tab>
          <Tab active={activeTab === 'contracts'} onClick={() => setActiveTab('contracts')}>
            Contracts
          </Tab>
          <Tab active={activeTab === 'disputes'} onClick={() => setActiveTab('disputes')}>
            Disputes
          </Tab>
          <Tab active={activeTab === 'payments'} onClick={() => setActiveTab('payments')}>
            Payment Settings
          </Tab>
          <Tab active={activeTab === 'access'} onClick={() => setActiveTab('access')}>
            Admin Access
          </Tab>
          <Tab active={activeTab === 'media'} onClick={() => setActiveTab('media')}>
            Media
          </Tab>
          <Tab active={activeTab === 'settings'} onClick={() => setActiveTab('settings')}>
            Settings
          </Tab>
        </TabContainer>
        
        {renderTabContent()}
      </Content>
    </div>
  );
};

export default DashboardPage;
