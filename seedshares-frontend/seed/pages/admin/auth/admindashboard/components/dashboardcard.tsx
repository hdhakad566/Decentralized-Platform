// DashboardCard.tsx
import React from 'react';
import styled from '@emotion/styled';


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

interface DashboardCardProps {
  title: string;
  children: React.ReactNode;
}

const DashboardCardComponent: React.FC<DashboardCardProps> = ({ title, children }) => (
  <DashboardCard>
    <h3>{title}</h3>
    {children}
  </DashboardCard>
);

export default DashboardCardComponent;
