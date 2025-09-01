import React from 'react';
import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';
import { useRouter } from 'next/router';

// Card floating animation
const floatCard = keyframes`
  0% { transform: rotateX(0deg) rotateY(0deg); }
  50% { transform: rotateX(2deg) rotateY(2deg); }
  100% { transform: rotateX(0deg) rotateY(0deg); }
`;

const backgroundFade = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const buttonPulse = keyframes`
  0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(0, 200, 83, 0.4); }
  70% { transform: scale(1.03); box-shadow: 0 0 0 10px rgba(0, 200, 83, 0); }
  100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(0, 200, 83, 0); }
`;

const Container = styled.div`
  display: flex;
  min-height: 100vh;
  background: url('/assets/signup.png') no-repeat center center/cover;
  position: relative;
  color: white;
  font-family: 'Segoe UI', sans-serif;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 0;
  }

  > * {
    position: relative;
    z-index: 1;
  }
`;

const Content = styled.div`
  display: flex;
  width: 100%;
  max-width: 1200px;
  margin: auto;
  padding: 60px 20px;
  gap: 40px;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 900px) {
    flex-direction: column;
    align-items: center;
  }
`;

const CubeCard = styled.div`
  position: relative;
  width: 100%;
  max-width: 400px;
  background: linear-gradient(135deg, #161616, #242424);
  border-radius: 20px;
  padding: 40px 30px;
  animation: ${floatCard} 6s ease-in-out infinite;
  box-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, 0.05),
    0 10px 30px rgba(0, 255, 128, 0.15);
  transform-style: preserve-3d;
  transition: all 0.3s ease;
  perspective: 1000px;

  &:hover {
    transform: rotateY(2deg) rotateX(2deg) scale(1.02);
    box-shadow: 0 20px 50px rgba(0, 255, 128, 0.2);
  }
`;

const Ribbon = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  width: 0;
  height: 0;
  border-left: 80px solid transparent;
  border-bottom: 80px solid #00c853;
  z-index: 2;
  border-top-right-radius: 20px;
`;

const Tag = styled.div`
  background: #ffeb3b;
  color: #000;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 999px;
  display: inline-block;
  margin-bottom: 15px;
`;

const Title = styled.h2`
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 15px;
  color: #ffffff;
`;

const Description = styled.p`
  font-size: 1rem;
  color: #cfcfcf;
  margin-bottom: 20px;
`;

const RoleButton = styled.button`
  width: 100%;
  padding: 15px 25px;
  border: none;
  border-radius: 50px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  background: linear-gradient(to right, #004d25, #00c853);
  color: white;
  animation: ${buttonPulse} 2.5s infinite;

  &:hover {
    opacity: 0.95;
    transform: translateY(-2px);
    transition: all 0.3s ease;
  }
`;

const SignupPage: React.FC = () => {
  const router = useRouter();

  return (
    <Container>
      <Content>
        <CubeCard>
          <Tag>Choose Your Role</Tag>
          <Description>Please choose your role and continue your next step</Description>
          <Title>Select Your Role</Title>
<RoleButton onClick={() => router.push('/user/auth/founder-signup')}>
  I'm a Founder
</RoleButton>       
 </CubeCard>

        <CubeCard>
          <Ribbon />
          <Tag>Choose Your Role</Tag>
          <Description>Please choose your role and continue your next step</Description>
          <Title>Select Your Role</Title>
          <RoleButton onClick={() => router.push('/user/auth/freelencer-signup')}>
I'm a Freelancer</RoleButton>
        </CubeCard>
      </Content>
    </Container>
  );
};

export default SignupPage;
