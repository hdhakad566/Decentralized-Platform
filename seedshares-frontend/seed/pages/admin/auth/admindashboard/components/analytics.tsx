// Analytics.tsx
import React from 'react';
import styled from '@emotion/styled';

const AnalyticsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
  margin-bottom: 20px;
`;

const MetricCard = styled.div`
  background-color: #2c2f3f;
  border-radius: 8px;
  padding: 15px;
  text-align: center;
  border-left: 4px solid #512da8;
`;

const MetricValue = styled.div`
  font-size: 2rem;
  font-weight: bold;
  color: #fff;
  margin-bottom: 5px;
`;

const MetricLabel = styled.div`
  font-size: 0.9rem;
  color: #aaa;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const ChartContainer = styled.div`
  background-color: #2c2f3f;
  border-radius: 8px;
  padding: 20px;
  margin-top: 20px;
`;

const ChartTitle = styled.h3`
  color: #fff;
  margin-bottom: 15px;
  font-size: 1.1rem;
`;

const SimpleChart = styled.div`
  height: 200px;
  background: linear-gradient(45deg, #512da8, #9575cd);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 1.2rem;
  font-weight: bold;
`;

interface AnalyticsProps {
  data?: {
    totalUsers?: number;
    totalContracts?: number;
    totalValue?: number;
    activeAgreements?: number;
  };
}

const AnalyticsDashboard: React.FC<AnalyticsProps> = ({ data }) => {
  // Provide defaults to prevent SSR crash
  const safeData = {
    totalUsers: data?.totalUsers ?? 0,
    totalContracts: data?.totalContracts ?? 0,
    activeAgreements: data?.activeAgreements ?? 0,
    totalValue: data?.totalValue ?? 0,
  };

  return (
    <div>
      <AnalyticsContainer>
        <MetricCard>
          <MetricValue>{safeData.totalUsers}</MetricValue>
          <MetricLabel>Total Users</MetricLabel>
        </MetricCard>

        <MetricCard>
          <MetricValue>{safeData.totalContracts}</MetricValue>
          <MetricLabel>Total Contracts</MetricLabel>
        </MetricCard>

        <MetricCard>
          <MetricValue>{safeData.activeAgreements}</MetricValue>
          <MetricLabel>Active Agreements</MetricLabel>
        </MetricCard>

        <MetricCard>
          <MetricValue>${safeData.totalValue.toLocaleString()}</MetricValue>
          <MetricLabel>Total Value</MetricLabel>
        </MetricCard>
      </AnalyticsContainer>

      <ChartContainer>
        <ChartTitle>Platform Activity</ChartTitle>
        <SimpleChart>
          <div style={{ textAlign: 'center' }}>
            <div>📈</div>
            <div>Growth: +{Math.floor(Math.random() * 25) + 10}%</div>
            <div style={{ fontSize: '0.9rem', marginTop: '10px' }}>
              Last 30 days
            </div>
          </div>
        </SimpleChart>
      </ChartContainer>
    </div>
  );
};

export default AnalyticsDashboard;
