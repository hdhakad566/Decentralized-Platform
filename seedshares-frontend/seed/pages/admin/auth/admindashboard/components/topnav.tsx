import React from 'react';
import styled from '@emotion/styled';

const TopNav = styled.div<{ isSidebarOpen: boolean }>`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background-color: #1e2329;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: fixed;
  top: 0;
  left: ${({ isSidebarOpen }) => (isSidebarOpen ? '240px' : '60px')};
  right: 0;
  z-index: 999;
  transition: left 0.3s ease;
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

type Props = {
  isSidebarOpen: boolean;
};

const TopNavComponent: React.FC<Props> = ({ isSidebarOpen }) => (
  <TopNav isSidebarOpen={isSidebarOpen}>
    <TopNavTitle>Admin Dashboard</TopNavTitle>
    <TopNavActions>
      <ActionButton>Logout</ActionButton>
      <ActionButton>Settings</ActionButton>
    </TopNavActions>
  </TopNav>
);

export default TopNavComponent;
