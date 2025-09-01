import React, { useEffect, useState } from 'react';
import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';
import { CheckCircle, Cancel } from '@mui/icons-material';

// === Constants ===
const gradient = 'linear-gradient(to right, rgb(0, 32, 16), rgb(3, 101, 57))';

const currentUser = {
  name: "John Doe",
  plan: "Free",
};

const featureAccess: Record<string, string[]> = {
  dashboard: ["Free", "SeedShares Pro", "SeedShares Premium", "SeedShares Enterprise"],
  photoUpload: ["SeedShares Pro", "SeedShares Premium", "SeedShares Enterprise"],
  advancedAnalytics: ["SeedShares Premium", "SeedShares Enterprise"],
};

const hasPermission = (feature: string): boolean => {
  return featureAccess[feature]?.includes(currentUser.plan) ?? false;
};

// === Animations ===
const fadeUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

// === Styled Components ===
const Container = styled.div`
  display: flex;
  min-height: 100vh;
  position: relative;
  color: white;
  font-family: 'Segoe UI', sans-serif;
  justify-content: center;
  align-items: center;
  padding: 40px 20px;
  background-image: url('/assets/landin-page/04.png');
  background-size: cover;
  background-position: center;

  &::before {
    content: '';
    position: absolute;
    top: 0; left: 0;
    width: 100%;
    height: 100%;
    background: rgb(10 10 10 / 73%); /* Semi-transparent black background */
    z-index: 0;
  }

  > * {
    position: relative;
    z-index: 1;
  }
`;

const Content = styled.div`
  width: 100%;
  max-width: 1200px;
  text-align: center;
  padding: 30px;
  border-radius: 16px;
  background-color: rgb(26 26 26 / 33%);
  box-shadow: 0 0 30px rgba(149, 117, 205, 0.2);
`;

const ToggleWrapper = styled.div`
  margin: 30px auto;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;

  .label {
    font-weight: bold;
    color: #ccc;
  }

  .toggle {
    position: relative;
    width: 100px;
    height: 36px;
    background: #444;
    border-radius: 50px;
    cursor: pointer;

    .toggle-btn {
      position: absolute;
      top: 3px;
      left: 3px;
      width: 30px;
      height: 30px;
      background: ${gradient};
      border-radius: 50%;
      transition: 0.3s;
    }
  }
`;

const CardContainer = styled.div`
  display: grid;
  gap: 30px;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  margin-top: 40px;
`;
const animatedGradient = keyframes`
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
`;
const Card = styled.div<{ active: boolean; delay: number }>`
  position: relative;
  overflow: hidden;
  background: ${({ active }) => (active ? gradient : '#2a2a2a')};
  border: ${({ active }) => (active ? '2px solid rgb(255, 235, 59)' : '1px solid #444')};
  padding: 24px;
  border-radius: 16px;
  box-shadow: ${({ active }) =>
    active ? '0 0 25px rgba(149, 117, 205, 0.4)' : '0 0 15px rgba(0,0,0,0.2)'};
  text-align: center;
  opacity: 0;
  animation: ${fadeUp} 0.6s ease-out forwards;
  animation-delay: ${({ delay }) => delay}s;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 0 40px rgba(149, 117, 205, 0.6);
  }

&:hover::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to right, rgb(0, 32, 16), rgb(3, 101, 57));
  background-size: 400% 400%;
  animation: ${animatedGradient} 4s ease infinite;
  z-index: 0;
  border-radius: 16px;
  opacity: 0.7;
  mix-blend-mode: screen;
  filter: brightness(1.3) saturate(1.4);
}


  > * {
    position: relative;
    z-index: 1;
  }

  h3 {
    font-size: 1.6rem;
    color: #ffffff;
    margin-bottom: 10px;
  }

  .price {
    font-size: 1.25rem;
    font-weight: bold;
    margin-bottom: 16px;
    color: #ffffff;
  }

  p {
    color: #b0bec5;
    font-size: 0.95rem;
    margin-bottom: 20px;
  }

  .features {
    list-style: none;
    padding: 0;
    text-align: left;
    margin-bottom: 20px;

    li {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.95rem;
      color: #e0e0e0;
      margin-bottom: 10px;

      svg {
        font-size: 1.1rem;
      }
    }
  }

  button {
    padding: 10px 20px;
    background: ${gradient};
    color: white;
    font-size: 1rem;
    border-radius: 30px;
    border: none;
    cursor: pointer;
    transition: 0.3s ease;

    &:hover {
      opacity: 0.85;
    }
  }
`;





const LoginSection = styled.div`
  margin-top: 40px;
  text-align: center;
  font-size: 0.95rem;
  color: #ccc;

  a {
    color: #ffffff;
    font-weight: 500;
    margin-left: 5px;
    text-decoration: underline;
    cursor: pointer;

    &:hover {
      color: #e0e0e0;
    }
  }
`;

// === Component ===
const Subscription: React.FC = () => {
  const [activeCard, setActiveCard] = useState("SeedShares Pro");
  const [isBusiness, setIsBusiness] = useState(false);

  const plans = [
    {
      name: "SeedShares Pro",
      price: "$99 / Week",
      level: "SeedShares Pro",
    },
    {
      name: "SeedShares Premium",
      price: "$199 / Month",
      level: "SeedShares Premium",
    },
    {
      name: "SeedShares Enterprise",
      price: "$299 / Year",
      level: "SeedShares Enterprise",
    },
  ];

  const featuresList = [
    { label: 'Dashboard Access', feature: 'dashboard' },
    { label: 'Upload Photos', feature: 'photoUpload' },
    { label: 'Advanced Analytics', feature: 'advancedAnalytics' },
  ];

 const handleUpgrade = (plan: string) => {
  window.location.href = `/user/auth/signup?plan=${encodeURIComponent(plan)}`;
};

  const togglePlan = () => {
    setIsBusiness((prev) => !prev);
  };

  return (
    <Container>
      <Content>
        <h2 style={{ fontSize: '2rem', marginBottom: '10px' }}>Choose Your Plan</h2>
        <p style={{ color: '#aaa', marginBottom: '20px' }}>
          Select the subscription that fits your needs
        </p>

        <ToggleWrapper>
          <div className="label">Personal</div>
          <div className="toggle" onClick={togglePlan}>
            <div
              className="toggle-btn"
              style={{
                transform: isBusiness ? 'translateX(64px)' : 'translateX(3px)',
              }}
            />
          </div>
          <div className="label">Business</div>
        </ToggleWrapper>

        <CardContainer>
          {plans.map((plan, index) => (
            <Card
              key={plan.name}
              active={activeCard === plan.name}
              delay={0.2 + index * 0.2}
            >
              <h3>{plan.name}</h3>
              <div className="price">{plan.price}</div>
              <p>{plan.name} plan includes the following:</p>
              <ul className="features">
                {featuresList.map(({ label, feature }) => (
                  <li key={feature}>
                    {featureAccess[feature].includes(plan.level) ? (
                      <CheckCircle style={{ color: '#81c784' }} />
                    ) : (
                      <Cancel style={{ color: '#ef5350' }} />
                    )}
                    {label}
                  </li>
                ))}
              </ul>
              <button onClick={() => handleUpgrade(plan.name)}>Choose Plan</button>
            </Card>
          ))}
        </CardContainer>

        <LoginSection>
          Already have an account?
          <a onClick={() => window.location.href = '/auth/login'}>Login here</a>
        </LoginSection>
      </Content>
    </Container>
  );
};

export default Subscription;
