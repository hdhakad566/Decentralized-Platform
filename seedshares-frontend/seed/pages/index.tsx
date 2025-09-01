import React, { useState } from 'react';
import styled from '@emotion/styled';
import { css } from '@emotion/react';
import { useRouter } from 'next/router';


// === Styled Components ===

// Navbar
const NavBar = styled.nav`
  background-color: #333;
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 10;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  flex-wrap: wrap;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
`;

const LogoImage = styled.img`
  width: 40px;
  height: auto;
  margin-right: 10px;
`;

const MenuToggle = styled.div`
  display: none;
  cursor: pointer;
  color: white;
  font-size: 1.8rem;

  @media (max-width: 768px) {
    display: block;
  }
`;

const MenuItems = styled.div<{ open: boolean }>`
  display: flex;
  gap: 20px;
  align-items: center;
  justify-content: center;

  @media (max-width: 768px) {
    flex-direction: column;
    width: 100%;
    margin-top: 15px;

    ${({ open }) =>
      open
        ? css`
            display: flex;
          `
        : css`
            display: none;
          `}
  }
`;

const MenuItem = styled.a`
  text-decoration: none;
  color: white;
  font-size: 1.1rem;
  font-weight: bold;
  transition: color 0.3s ease;

  &:hover {
    color: #ffcc00;
  }
`;

const SignUpButton = styled.button`
  padding: 12px 35px;
  background: linear-gradient(135deg, #ffcc00, #ff7700);
  border: none;
  color: white;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  border-radius: 50px;
  transition: all 0.3s ease;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);

  &:hover {
    background: linear-gradient(135deg, #ff7700, #ffcc00);
    transform: translateY(-3px);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 10px rgba(255, 204, 0, 0.6);
  }

  @media (max-width: 768px) {
    font-size: 1rem;
    padding: 10px 30px;
    width: 100%;
    margin-top: 10px;
  }
`;

// Hero Section
const HeroSection = styled.section`
  position: relative;
  width: 100%;
  height: calc(100vh - 80px); 
  background-image: url('/assets/main-img.png');
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 0 20px;
  color: white;
`;

const Overlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
`;

const ContentWrapper = styled.div`
  position: relative;
  z-index: 1;
  max-width: 700px;
  margin: 0 auto;
`;

const Heading = styled.h1`
  font-size: 3.2rem;
  font-weight: 700;
  margin-bottom: 30px;
  line-height: 1.5;

  @media (max-width: 768px) {
    font-size: 2.2rem;
  }

  @media (max-width: 480px) {
    font-size: 1.8rem;
  }
`;

const Subheading = styled.h2`
  font-size: 1.5rem;
  font-weight: 300;
  margin-bottom: 35px;
  line-height: 1.6;

  @media (max-width: 768px) {
    font-size: 1.2rem;
  }

  @media (max-width: 480px) {
    font-size: 1.1rem;
  }
`;

const CTAButton = styled.button`
  padding: 12px 35px;
  background: linear-gradient(135deg, #ffcc00, #ff7700);
  border: none;
  color: white;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  border-radius: 50px;
  transition: all 0.3s ease;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);

  &:hover {
    background: linear-gradient(135deg, #ff7700, #ffcc00);
    transform: translateY(-3px);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 10px rgba(255, 204, 0, 0.6);
  }

  @media (max-width: 768px) {
    font-size: 1rem;
    padding: 10px 30px;
  }
`;

// Second Screen Styling (Matching First Screen)
const SecondScreen = styled.section`
  position: relative;
  width: 100%;
  height: 100vh; 
  background-image: url('/assets/main-img-second.png'); /* Same background as first screen */
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 0 20px;
  color: white;
`;

const SecondScreenOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5); /* Dark overlay for text visibility */
`;

const SecondContentWrapper = styled.div`
  position: relative;
  z-index: 1;
  max-width: 700px;
  margin: 0 auto;
`;

const SecondHeading = styled.h1`
  font-size: 3.2rem;
  font-weight: 700;
  margin-bottom: 30px;
  line-height: 1.5;

  @media (max-width: 768px) {
    font-size: 2.2rem;
  }

  @media (max-width: 480px) {
    font-size: 1.8rem;
  }
`;

const SecondSubheading = styled.h2`
  font-size: 1.5rem;
  font-weight: 300;
  margin-bottom: 35px;
  line-height: 1.6;

  @media (max-width: 768px) {
    font-size: 1.2rem;
  }

  @media (max-width: 480px) {
    font-size: 1.1rem;
  }
`;

const GetStartedButton = styled.button`
  padding: 12px 35px;
  background: linear-gradient(135deg, #ffcc00, #ff7700);
  border: none;
  color: white;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  border-radius: 50px;
  transition: all 0.3s ease;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);

  &:hover {
    background: linear-gradient(135deg, #ff7700, #ffcc00);
    transform: translateY(-3px);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 10px rgba(255, 204, 0, 0.6);
  }
`;

// === Main Component ===

const HomePage: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showSecondScreen, setShowSecondScreen] = useState(false);
const router = useRouter();


  const handleStartNowClick = () => {
    setShowSecondScreen(true);
  };

  const handleBackToHome = () => {
  router.push('/auth/signup'); 
  };

  return (
    <>
      {!showSecondScreen ? (
        <>
          {/* Navbar */}
          <NavBar>
            <Logo>
              <LogoImage src="/path-to-your-logo.png" alt="Seedshares" />
              <span style={{ color: 'white', fontSize: '24px', fontWeight: 'bold' }}>Seedshares</span>
            </Logo>

            <MenuToggle onClick={() => setMenuOpen(!menuOpen)}>
              ☰
            </MenuToggle>

            <MenuItems open={menuOpen}>
              <MenuItem href="#">Markets</MenuItem>
              <MenuItem href="#">Trade</MenuItem>
              <MenuItem href="#">Learn</MenuItem>
              <MenuItem href="#">Help</MenuItem>
              <MenuItem href="#">More</MenuItem>
              <SignUpButton>Sign Up</SignUpButton>
            </MenuItems>
          </NavBar>

          {/* Hero Section */}
          <HeroSection>
            <Overlay />
            <ContentWrapper>
              <Heading>
                It starts with a Seed...<br />
                a little Grit...<br />
                some Hustle...<br />
                and Sweat...
              </Heading>
              <Subheading>
                Your grind is your currency.<br />
                Build your stock portfolio today. It's time for Freelancers to get our share. #ownership, baby!
              </Subheading>
              <CTAButton onClick={handleStartNowClick}>Start Now</CTAButton>
            </ContentWrapper>
          </HeroSection>
        </>
      ) : (
        <>
          {/* Navbar on Second Screen */}
          {/* <NavBar>
            <Logo>
              <LogoImage src="/path-to-your-logo.png" alt="Seedshares" />
              <span style={{ color: 'white', fontSize: '24px', fontWeight: 'bold' }}>Seedshares</span>
            </Logo>

            <MenuToggle onClick={() => setMenuOpen(!menuOpen)}>
              ☰
            </MenuToggle>

            <MenuItems open={menuOpen}>
              <MenuItem href="#">Markets</MenuItem>
              <MenuItem href="#">Trade</MenuItem>
              <MenuItem href="#">Learn</MenuItem>
              <MenuItem href="#">Help</MenuItem>
              <MenuItem href="#">More</MenuItem>
              <SignUpButton>Sign Up</SignUpButton>
            </MenuItems>
          </NavBar> */}

          {/* Second Screen */}
          <SecondScreen>
            <SecondScreenOverlay />
            <SecondContentWrapper>
              <SecondHeading>
                Empowering early-stage startups
              </SecondHeading>
              <SecondSubheading>
                Seedshares is not just a platform. It is a paradigm shift.
One that trades in grit, not flat. One where freelancers and founders meet in the trading ethos, not on a job board
                Scale with top-tier talent and enable freelancers to earn real ownership in companies they help build.
              </SecondSubheading>
              <GetStartedButton onClick={handleBackToHome}>Get Started</GetStartedButton>
            </SecondContentWrapper>
          </SecondScreen>
        </>
      )}
    </>
  );
};

export default HomePage;
