import React, { useState } from 'react';
import styled from '@emotion/styled';
import { CheckCircle, Visibility, Star, ChatBubbleOutline } from '@mui/icons-material';
import { Line, Bar, Pie, Doughnut, Radar, Bubble, Scatter } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  RadialLinearScale
} from 'chart.js';
import { Button } from '@mui/material';

// Register Chart.js components
ChartJS.register(
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  RadialLinearScale
);

// Theme Colors
const theme = {
  background: '#121212',
  surface: '#1E1E1E',
  surfaceVariant: '#2C2C2C',
  accent: '#FFB300',    // Amber
  accentHover: '#FF8F00',
  textPrimary: '#ECEFF4',
  textSecondary: '#B0BEC5'
};


// Add these styled components near your styled components section
const CategorySection = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  margin: 20px 0;
  gap: 10px;
`;

interface CategoryButtonProps {
  active?: boolean;
}

const CategoryButton = styled(Button)<CategoryButtonProps>`
  && {
    background-color: ${({ active }) => (active ? theme.accent : theme.surfaceVariant)};
    color: ${({ active }) => (active ? '#000' : theme.textPrimary)};
    padding: 10px 20px;
    border-radius: 20px;
    text-transform: none;
    font-weight: bold;
    font-size: 0.95rem;
    border: 1px solid ${theme.accent};
    transition: background-color 0.3s, color 0.3s;

    &:hover {
      background-color: ${theme.accentHover};
      color: #000;
    }
  }
`;


// Styled Components
const DashboardContainer = styled.div`
  display: flex;
  flex-direction: row;
  min-height: 100vh;
  background-color: ${theme.background};
  color: ${theme.textPrimary};
  padding: 20px;
  justify-content: space-between;

  @media (max-width: 768px) {
    flex-direction: column;
    padding: 15px;
  }
`;

const MainContent = styled.div`
  flex: 1;
  padding: 20px;
  background-color: ${theme.surface};
  margin-right: 335px;
  border-radius: 12px;

  @media (max-width: 1024px) {
    margin-right: 0;
  }
`;

const DiscoverHeader = styled.div`
  text-align: center;
  margin-bottom: 30px;
  h2 {
    font-size: 2rem;
    margin-bottom: 8px;
    color: ${theme.accent};
  }
  p {
    font-size: 1rem;
    color: ${theme.textSecondary};
    margin-bottom: 20px;
  }

  @media (max-width: 600px) {
    h2 { font-size: 1.6rem; }
    p { font-size: 0.9rem; }
  }
`;

const SearchContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
`;

const SearchBar = styled.input`
  width: 80%;
  max-width: 400px;
  padding: 14px 22px;
  background-color: ${theme.surfaceVariant};
  border: 1px solid ${theme.surface};
  border-radius: 6px;
  color: ${theme.textPrimary};
  font-size: 1.05rem;
  &:focus {
    outline: none;
    border-color: ${theme.accent};
  }

  @media (max-width: 600px) {
    width: 90%;
    font-size: 1rem;
  }
`;

const EpgCardsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
`;

const EpgCard = styled.div`
  background-color: ${theme.surfaceVariant};
  padding: 24px;
  border-radius: 12px;
  flex: 1 1 230px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  @media (max-width: 600px) {
    padding: 16px;
  }
`;

const EpgHeader = styled.div`
  h4 {
    margin: 0;
    color: ${theme.textPrimary};
    font-size: 1.2rem;
  }
  p {
    margin: 4px 0 0;
    color: ${theme.textSecondary};
    font-size: 0.95rem;
  }
`;

const EpgMeta = styled.div`
  margin: 14px 0;
  p {
    margin: 4px 0;
    color: ${theme.textSecondary};
    font-size: 0.9rem;
  }
`;

const EpgGraph = styled.div`
  margin-top: 14px;
  height: 200px;
  @media (max-width: 600px) {
    height: 180px;
  }
`;

const EpgActions = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 14px;
  svg {
    color: ${theme.accent};
    font-size: 1.6rem;
    cursor: pointer;
    transition: transform 0.2s;
    &:hover {
      color: ${theme.accentHover};
      transform: scale(1.1);
    }
  }
`;

const PaginationControls = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 15px;
  margin-top: 24px;
`;

const PaginationButton = styled.button`
  padding: 12px 24px;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  background: linear-gradient(135deg, ${theme.accent}, ${theme.accentHover});
  color: #000;
  cursor: pointer;
  transition: background 0.3s, transform 0.2s;
  &:hover {
    background: linear-gradient(135deg, ${theme.accentHover}, ${theme.accent});
    transform: translateY(-2px);
  }
  &:disabled {
    background-color: ${theme.surface};
    cursor: not-allowed;
    color: ${theme.textSecondary};
  }
`;

const Sidebar = styled.aside`
  width: 320px;
  background-color: ${theme.surface};
  padding: 24px;
  border-radius: 12px;
  position: fixed;
  right: 20px;
  top: 20px;
  bottom: 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
  h2 {
    margin: 0;
    color: ${theme.accent};
    font-size: 1.6rem;
  }

  @media (max-width: 768px) {
    position: relative;
    width: 100%;
    margin: 20px 0 0;
    right: auto;
    top: auto;
    bottom: auto;
  }
`;

const SidebarButton = styled.button`
  padding: 12px;
  background-color: ${theme.accent};
  color: #000;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.3s;
  &:hover {
    background-color: ${theme.accentHover};
  }
`;

const SectionContainer = styled.div`
  background-color: ${theme.surfaceVariant};
  padding: 20px;
  border-radius: 8px;
  h3 {
    margin-top: 0;
    color: ${theme.textPrimary};
    font-size: 1.2rem;
  }
  .form-group {
    margin-bottom: 18px;
    label {
      display: block;
      color: ${theme.textSecondary};
      margin-bottom: 6px;
      font-size: 1.05rem;
    }
    input {
      width: 100%;
      padding: 14px;
      background: ${theme.surface};
      border: 1px solid ${theme.surfaceVariant};
      border-radius: 6px;
      color: ${theme.textPrimary};
      font-size: 1.05rem;
    }
    span {
      color: ${theme.textSecondary};
      font-size: 0.9rem;
    }
  }
`;

// Chart Data Definitions with updated colors
const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May'];
const lineChartData = {
  labels,
  datasets: [
    { label: 'ROS (%)', data: [2, 3, 4.5, 5, 6], borderColor: theme.accent, backgroundColor: theme.accentHover, fill: false, tension: 0.1 },
    { label: 'Value ($)', data: [5000, 10000, 15000, 20000, 25000], borderColor: theme.accentHover, backgroundColor: theme.accent, fill: false, tension: 0.1 }
  ]
};
const barChartData = { labels, datasets: [{ label: 'Monthly Earnings ($)', data: [3000, 4000, 5000, 6000, 7000], backgroundColor: theme.accent, borderColor: theme.accentHover, borderWidth: 1 }] };
const pieChartData = { labels: ['ROS', 'Value', 'Followers'], datasets: [{ data: [4.5, 25000, 2000], backgroundColor: [theme.accent, theme.accentHover, theme.textSecondary], hoverOffset: 4 }] };
const doughnutChartData = { labels: ['Followers', 'Messages', 'Applications'], datasets: [{ data: [2000, 120, 350], backgroundColor: [theme.accent, theme.accentHover, theme.textSecondary] }] };
const radarChartData = { labels: ['ROS', 'Value', 'Followers', 'Messages', 'Applications'], datasets: [{ label: 'EPG Engagement', data: [5, 10000, 2000, 150, 300], backgroundColor: 'rgba(255,179,0,0.2)', borderColor: theme.accent, borderWidth: 1 }] };
const bubbleChartData = { datasets: [{ label: 'EPG Value vs ROS', data: [{ x: 5000, y: 4.5, r: 10 }, { x: 10000, y: 5, r: 15 }, { x: 15000, y: 6, r: 20 }], backgroundColor: theme.accent }] };
const scatterChartData = { datasets: [{ label: 'EPG Performance', data: [{ x: 5000, y: 4.5 }, { x: 10000, y: 5 }, { x: 15000, y: 6 }], borderColor: theme.accent, backgroundColor: theme.accent }] };

const chartDataArray = [
  lineChartData,
  barChartData,
  pieChartData,
  doughnutChartData,
  radarChartData,
  bubbleChartData,
  scatterChartData
];
const chartComponents = [Line, Bar, Pie, Doughnut, Radar, Bubble, Scatter];

// Dashboard Component
const Dashboard = () => {
  const [activeSection, setActiveSection] = useState<string | null>('account');
// (You can use null as the initial value if you prefer)

  const categoriesButtons = ['S&E 100', 'Top New EPGs', 'Highest EPGs', 'Trending EPGs'];
  const [activeCategory, setActiveCategory] = useState(categoriesButtons[0]);

  const [page, setPage] = useState(0);

  const handleSectionToggle = (section: string | null) =>
  setActiveSection(prev => (prev === section ? null : section));



  // Prepare EPG cards
// Prepare EPG cards – all assigned to "Top New EPGs" category
// Dummy EPG cards with category mapping
const epgCards = [
  // 👇 Dummy cards for S&E 100
  {
    company: 'AlphaTech Co.',
    role: 'Frontend Engineer',
    days: 90,
    followers: 1300,
    equityValue: '$12,300',
    category: 'S&E 100',
    chartData: lineChartData,
    ChartComponent: Line
  },
  {
    company: 'BetaWorks Inc.',
    role: 'Smart Contract Developer',
    days: 60,
    followers: 800,
    equityValue: '$18,500',
    category: 'S&E 100',
    chartData: barChartData,
    ChartComponent: Bar
  },

  // 👇 Existing Top New EPGs cards
  ...chartComponents.map((ChartComponent, idx) => ({
    company: 'Seedshares, Inc.',
    role: 'Lead Web Developer',
    days: 120,
    followers: 2000,
    equityValue: '$25,560',
    category: 'Top New EPGs',
    chartData: chartDataArray[idx],
    ChartComponent
  }))
];


const filteredCards = epgCards.filter(card => card.category === activeCategory);
const cardsToShow = filteredCards.slice(page * 4, (page + 1) * 4);



  return (
    <DashboardContainer>
      <MainContent>
        <DiscoverHeader>
          <h2>Discover</h2>
          <h2>Equity-Paid-Gigs (EPGs)</h2>
          <p>Freelancer View (Market Mode: Buy)</p>
        </DiscoverHeader>
        <SearchContainer>
          <SearchBar placeholder="Search Company Ticker" />
        </SearchContainer>
        <p>Top Ranked (All EPGSs)</p>

<CategorySection>
  {categoriesButtons.map(cat => (
    <CategoryButton
      key={cat}
      active={activeCategory === cat}
      onClick={() => { setActiveCategory(cat); setPage(0); }}
      variant="contained"
    >
      {cat}
    </CategoryButton>
  ))}
</CategorySection>

    <EpgCardsContainer>
  {cardsToShow.map((card, i) => {
    const Chart = card.ChartComponent as React.ComponentType<any>;

    return (
      <EpgCard key={i}>
        <EpgHeader>
          <h4>{card.company}</h4>
          <p>{card.role}</p>
        </EpgHeader>
        <EpgMeta>
          <p>{card.days} Days</p>
          <p>Followers: {card.followers}</p>
          <p>Equity Value: {card.equityValue}</p>
        </EpgMeta>
        <EpgGraph>
        <Chart data={card.chartData as any} options={{ responsive: true }} />
        </EpgGraph>

        <EpgActions>
          <Star />
          <Visibility />
          <ChatBubbleOutline />
        </EpgActions>
      </EpgCard>
    );
  })}
</EpgCardsContainer>

        <PaginationControls>
          <PaginationButton disabled={page === 0} onClick={() => setPage(p => p - 1)}>
            Previous
          </PaginationButton>
          <PaginationButton disabled={cardsToShow.length < 4} onClick={() => setPage(p => p + 1)}>
            Next
          </PaginationButton>
        </PaginationControls>
      </MainContent>

      <Sidebar>
        <h2>Details</h2>
        <SidebarButton onClick={() => handleSectionToggle('account')}>
          Account Details
        </SidebarButton>
        {activeSection === 'account' && (
          <SectionContainer>
            <h3>Freelancer Profile</h3>
            <div className="form-group">
              <label>Name</label>
              <input type="text" placeholder="Your Name" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="Your Email" />
            </div>
            <div className="form-group">
              <label>Skills & Tags</label>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <label><input type="checkbox" /> Notion</label>
                <label><input type="checkbox" /> React</label>
                <label><input type="checkbox" /> Solidity</label>
              </div>
            </div>
            <div className="form-group">
              <label>Equity Goals</label>
              <input type="text" placeholder="Ex: 3-5% per EPG" />
            </div>
            <div className="form-group">
              <label>Experience Level</label>
              <input type="text" placeholder="Junior, Mid, Senior" />
            </div>
            <div className="form-group">
              <label>Portfolio Link</label>
              <input type="text" placeholder="GitHub / Resume" />
            </div>
            <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle /> <span>Email Verified | KYC Optional</span>
            </div>
            <div className="form-group">
              <label>Profile Completion %</label>
              <input type="range" min="0" max="100" />
              <span>0% → 100%</span>
            </div>
          </SectionContainer>
        )}
        <SidebarButton onClick={() => handleSectionToggle('personal')}>
          Personal Information
        </SidebarButton>
        {activeSection === 'personal' && (
          <SectionContainer>
            <h3>EPG Performance Modules</h3>
            <p>Here you can view detailed module analytics on your selected EPGs.</p>
          </SectionContainer>
        )}
      </Sidebar>
    </DashboardContainer>
  );
};

export default Dashboard;


