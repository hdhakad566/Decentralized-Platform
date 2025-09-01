import React, { useState, useEffect } from 'react';
import styled from '@emotion/styled';
import AddIcon from '@mui/icons-material/Add';
import SettingsIcon from '@mui/icons-material/Settings';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
const imgSrc = "/assets/landin-page/hero-main.png";

import { keyframes } from '@emotion/react';
import PlanSection from './plansection';
import OnboardingPage from './onboardingpage';
import FooterSection from './footer';
const gradient = 'linear-gradient(135deg, #512da8, #9575cd)';

// === Styled Components ===
const Container = styled.div`
  margin: 0 auto;         /* ← center it horizontally */
  position: relative;
  border-radius: 20px;    /* optional rounding */
  overflow: hidden;


  > * {
    position: relative;
    z-index: 1;
  }
`;


const Content = styled.div`
  width: 100%;
  max-width: 1750px;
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


// Animation for the hero section to fade out
const fadeOut = keyframes`
  0% { opacity: 1; }
  100% { opacity: 0; }
`;

const NavBar = styled.nav`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 80px; 
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 60px;
  z-index: 10;

  img {
    height: 30px;
  }

  a {
    color: white;
    text-decoration: none;
    margin: 0 20px;
    font-weight: 500;
    font-size: 16px;
  }

  .button {
    background: white;
    color: black;
    padding: 8px 20px;
    border-radius: 24px;
    font-weight: 600;
    font-size: 14px;
    text-transform: uppercase;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    height: auto;
    padding: 20px;

    img {
      height: 24px; /* Adjust logo size */
    }

    a {
      margin: 10px 0;
      font-size: 14px; /* Adjust font size */
    }

    .button {
      padding: 6px 16px;
      font-size: 12px; /* Adjust font size */
    }
  }
`;


// Main Wrapper for images and heading
const ImageWrapper = styled.div<{ show: boolean }>`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 30px;
  opacity: ${(props) => (props.show ? 1 : 0)};
  transform: ${(props) => (props.show ? 'translateY(0)' : 'translateY(50px)')};
  transition: opacity 1s ease-in-out, transform 1s ease-in-out;
  animation: ${(props) => (props.show ? fadeSlideUp : 'none')} 1s forwards;
  flex-wrap: wrap;
`;


const TextWrapper = styled.div<{ show: boolean }>`
  opacity: ${(props) => (props.show ? 1 : 0)};
  transform: ${(props) => (props.show ? 'translateY(0)' : 'translateY(50px)')};
  transition: opacity 1s ease-in-out, transform 1s ease-in-out;
  animation: ${(props) => (props.show ? fadeSlideUp : 'none')} 1s forwards;
  text-align: center;
  padding-bottom: 40px;
`;

const Image = styled.img`
  width: 100%;
  max-width: 350px;
  height: auto;
  border-radius: 16px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
`;

// Hero Section styling
const HeroSection = styled.div<{ fadeOut: boolean }>`
  position: relative;
  width: 100vw;
  height: 100vh;
   background-image: url(${imgSrc});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  display: flex;
  flex-direction: column;
  color: white;
  font-size: 3rem;
  font-weight: bold;
  text-align: center;
  padding: 20px;
  opacity: ${(props) => (props.fadeOut ? 0 : 1)};
  animation: ${(props) => (props.fadeOut ? fadeOut : 'none')} 1s forwards;
  transition: opacity 1s ease;
  overflow: hidden;
  z-index: 1;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5); /* Adjust opacity here */
    z-index: -1; /* Place behind content but above background */
  }
`;



// Animations
const fadeSlideUp = keyframes`
  0% { opacity: 0; transform: translateY(30px); }
  100% { opacity: 1; transform: translateY(0); }
`;

// Layout
const MainContainer = styled.div`
  background-color: #121212;
  font-family: 'Roboto', sans-serif;
  min-height: 100vh;
  padding: 60px 20px;
  color: white;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

// Main Component
const SampleMain = () => {

  // Container
  const SectionWrapper = styled.section`
  background: #000;
  padding: 80px 20px;
  text-align: center;
  color: white;
  width: 100%;
`;

  const InnerWrapper = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 10px;
`;

  // Heading
  const Title = styled.h1`
  font-size: 40px;
  font-weight: 800;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    font-size: 32px;
  }
`;

  const Subtitle = styled.p`
  max-width: 680px;
  margin: 0 auto 12px;
  font-size: 18px;
  color: #ddd;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

  const Disclaimer = styled.p`
  font-size: 14px;
  color: #999;
  margin-bottom: 30px;
`;

  // CTA Button
  const TryButton = styled.button`
  background: white;
  color: black;
  font-weight: 600;
  padding: 10px 20px;
  border-radius: 24px;
  border: none;
  cursor: pointer;
  margin-bottom: 40px;
  transition: all 0.3s ease;

  &:hover {
    background: #ddd;
  }
`;

  // Carousel Section
  const CarouselSection = styled.section`
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
`;

  const BackgroundSlide = styled.div<{ image: string; isActive: boolean }>`
  position: absolute;
  width: 100%;
  height: 100%;
  background: url(${(props) => props.image}) center center / cover no-repeat;
  opacity: ${(props) => (props.isActive ? 1 : 0)};
  transition: opacity 1s ease-in-out;
`;


  const CarouselHeading = styled.h1`
  font-size: 48px;
  font-weight: 800;
  margin-bottom: 12px;
  @media (max-width: 768px) {
    font-size: 32px;
  }
`;

  const CarouselSub = styled.p`
  max-width: 680px;
  margin-bottom: 20px;
  color: #eee;
  font-size: 18px;
`;

  const ExploreBtn = styled.button`
  background: white;
  color: black;
  font-weight: 600;
  padding: 12px 24px;
  border-radius: 24px;
  border: none;
  margin-bottom: 30px;
  cursor: pointer;
  &:hover {
    background: #e5e5e5;
  }
`;

  // Overlay Balance Card
  const BalanceCard = styled.div`
  background: #000;
  color: #fff;
  padding: 16px;
  border-radius: 20px;
  width: 160px;
  text-align: center;
  box-shadow: 0 8px 20px rgba(0,0,0,0.5);
  margin-bottom: 20px;
`;

  const BalanceTop = styled.div`
  font-size: 10px;
  text-transform: uppercase;
  color: #aaa;
  margin-bottom: 6px;
`;

  const BalanceAmount = styled.div`
  font-size: 28px;
  font-weight: 700;
`;

  const BalanceLabel = styled.div`
  font-size: 12px;
  color: #bbb;
`;

  const FloatingButtons = styled.div`
  display: flex;
  gap: 12px;
  justify-content: center;
`;

  const FloatingCircle = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: rgba(255,255,255,0.1);
  border: 1px solid rgba(255,255,255,0.3);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  cursor: pointer;
  transition: 0.3s ease;

  &:hover {
    background-color: rgba(255,255,255,0.3);
  }
`;


  // Example Carousel Content Section (simplified)
  const OverlayContent = styled.div`
  position: relative;
  z-index: 2;
  color: white;
  text-align: center;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 20px;
`;


  const carouselImages = [
    {
      label: 'Moving',
      src: '/assets/landin-page/08.png',
    },
    {
      label: 'Wedding',
      src: '/assets/landin-page/09.png',
    },
    {
      label: 'Adventure',
      src: '/assets/landin-page/10.png',
    },
  ];


  const [currentSlide, setCurrentSlide] = React.useState(0);
  const [showContent, setShowContent] = useState(false); // For both text and images

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const [showCards, setShowCards] = useState(false);
  const [fadeOutHero, setFadeOutHero] = useState(false);

  // Handle scroll event to trigger the fade-out of the Hero Section and fade-in of Cards
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      if (scrollPosition > 200) {
        setShowContent(true); // Show both text and images
        setFadeOutHero(true); // Fade out Hero Section
      } else {
        setShowContent(false); // Hide both text and images
        setFadeOutHero(false); // Reset Hero Section opacity
      }
    };

    window.addEventListener('scroll', handleScroll);

    // Clean up the event listener on component unmount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [isBusiness, setIsBusiness] = useState(false);


  const togglePlan = () => {
    setIsBusiness((prev) => !prev);
  };


  return (
    <>
      <MainContainer>

        <div>
          <HeroSection fadeOut={fadeOutHero}>
            <NavBar>
              <img src="/assets/logo.png" alt="Revolut" height="24" />
              <div>
                <a href="#">Markets</a>
                <a href="#">Trade</a>
                <a href="#">Learn</a>
                <a href="#">Help</a>
                <a href="#">More</a>
              </div>
              <div>
                <a href="#">Log in</a>
                <a className="button" href="/auth/subscription">Sign up</a>
              </div>
            </NavBar>

            <OverlayContent>
              <CarouselHeading>YOUR GRIND IS<br />YOUR CURRENCY</CarouselHeading>
              <CarouselSub>
                Build your stock portfolio today. It's time for Freelancers to get our Share.
              </CarouselSub>
              <ExploreBtn>Don’t Wait, Start Now!</ExploreBtn>
            </OverlayContent>

          </HeroSection>

          <div style={{ paddingTop: '180px', paddingBottom: '180px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            {/* Text Section (Animated on Scroll) */}
            <TextWrapper show={showContent}>
              <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '20px' }}>YOUR GRIND IS<br />YOUR CURRENCY</h1>
              <p style={{ fontSize: '1.25rem', marginBottom: '30px', maxWidth: '600px', margin: '0 auto' }}>
                Build your stock portfolio today. It's time for Freelancers to get our Share.
              </p>
              <button style={{ fontSize: '1.1rem', padding: '12px 24px', backgroundColor: '#fff', color: '#000', borderRadius: '24px', border: 'none', cursor: 'pointer', textTransform: 'uppercase' }}>
                Don’t Wait, Start Now!
              </button>
            </TextWrapper>

            {/* Image Section with smooth scroll animation */}
            <ImageWrapper show={showContent}>
              <div>
                <Image src="/assets/landin-page/04.png" alt="Image 1" />
              </div>
              <div>
                <Image src="/assets/landin-page/03.png" alt="Image 2" />
              </div>
              <div>
                <Image src="/assets/landin-page/02.png" alt="Image 3" />
              </div>
            </ImageWrapper>
          </div>


        </div>
        <CarouselSection>
          {carouselImages.map((img, index) => (
            <BackgroundSlide
              key={img.label}
              image={img.src}
              isActive={index === currentSlide}
            />
          ))}

          <OverlayContent>
            <h1 style={{ fontSize: '48px', fontWeight: 800 }}>A NEW ERA OF FREELANCER AND FOUNDER COLLABORATIONS</h1>
            <p style={{ maxWidth: '680px', color: '#eee', fontSize: '18px', marginBottom: '20px' }}>
              Freelancers bring specialized skills, creativity, and flexibility to the table, while founders offer visionary ideas and leadership.
            </p>
            <button style={{ background: 'white', color: 'black', padding: '12px 24px', borderRadius: '24px', border: 'none', marginBottom: '30px', fontWeight: 600 }}>
              Start Now i
            </button>

            <BalanceCard>
              <BalanceTop>New adventure</BalanceTop>
              <BalanceAmount>£1,326</BalanceAmount>
              <BalanceLabel>Accounts</BalanceLabel>
            </BalanceCard>

            <FloatingButtons>
              <FloatingCircle><AddIcon fontSize="small" /></FloatingCircle>
              <FloatingCircle><SettingsIcon fontSize="small" /></FloatingCircle>
              <FloatingCircle><TrendingUpIcon fontSize="small" /></FloatingCircle>
            </FloatingButtons>
          </OverlayContent>
        </CarouselSection>


        <SectionWrapper>
          <InnerWrapper>
            <Title>360° PROJECT MANAGEMNENT: FROM IDEA TO COMPLETION</Title>
            <Subtitle>
              Start Now and experience a workflow that’s as flexible and fast-paced as your ideas, allowing for quicker execution and refined results.
            </Subtitle>
            <Disclaimer>
              360° project management approach ensures every phase is handled dynamically.
            </Disclaimer>

            <TryButton>Try it out</TryButton>

            <video
              autoPlay
              loop
              muted
              playsInline
              style={{
                maxWidth: '700px',
                width: '100%',
                margin: '0 auto 40px',
                display: 'block',
                borderRadius: '12px'
              }}
            >
              <source src="/assets/landin-page/11.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </InnerWrapper>
        </SectionWrapper>

        <Container>
          <Content>
            <h2 style={{ fontSize: '2rem', marginBottom: '10px' }}>Choose Your Plan</h2>
            <p style={{ color: '#aaa', marginBottom: '20px' }}>
              Select the subscription that fits your needs
            </p>

            <ToggleWrapper>
              <div className="label">Monthly</div>
              <div className="toggle" onClick={togglePlan}>
                <div
                  className="toggle-btn"
                  style={{
                    transform: isBusiness ? 'translateX(64px)' : 'translateX(3px)',
                  }}
                />
              </div>
              <div className="label">Yearly</div>
            </ToggleWrapper>
            <PlanSection isYearly={isBusiness} />

          </Content>
        </Container>
      </MainContainer>

      <MainContainer>
        <Content>
          <OnboardingPage />
        </Content>
      </MainContainer>

      <FooterSection />
    </>
  );
};


export default SampleMain;

