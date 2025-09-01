import React, { useState } from 'react';
import styled from '@emotion/styled';
import AddIcon from '@mui/icons-material/Add';
import SettingsIcon from '@mui/icons-material/Settings';
import SecurityIcon from '@mui/icons-material/Security';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import { ButtonHTMLAttributes } from 'react';
import FooterSection from './footer';
import PlanSection from './plansection';
import HowItWorks from './howItworks';
const gradient = 'linear-gradient(135deg, #512da8, #9575cd)';
import { useRouter } from 'next/router';


// Extend ButtonHTMLAttributes for custom props
interface CustomButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  primary?: boolean;
}

// Container wraps the entire page
const Container = styled.div`
  background: #0A0A0A;
  color: #FFFFFF;
  font-family: 'Inter', sans-serif;
  line-height: 1.6;
`;

// Navigation bar with background image and overlay
const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: rgb(0 0 0 / 5%); /* Dark overlay */
`;

const Logo = styled.h1`
  font-size: 1.5rem;
  font-weight: bold;
  color: #FFF;
`;

const NavLinks = styled.ul`
  display: flex;
  gap: 1.5rem;
  list-style: none;
`;

const NavLink = styled.li`
  cursor: pointer;
  &:hover { color: #888; }
`;

// Styled Button Component with primary prop
const Button = styled.button<CustomButtonProps>`
  background: ${props => props.primary ? '#168c56' : 'transparent'};
  color: ${props => props.primary ? '#FFF' : '#FFF'};
  border: ${props => props.primary ? 'none' : '1px solid #FFF'};
  padding: 1.2rem 1.70rem;
  border-radius: 0.375rem;
  cursor: pointer;
  font-weight: 700;
  &:hover {
    background: ${props => props.primary ? '#168c56' : 'rgba(255,255,255,0.1)'}; 
  }
`;

// Hero section with gradient text
const Hero = styled.section`
  text-align: center;
  padding: 10rem 1rem 4rem;  /* Adjusted padding to accommodate navbar */
  background-image: url('/assets/landin-page/landing-hero.png'); /* Same background as first screen */
  background-size: cover;
  position: relative;
`;

const HeroTitle = styled.h2`
  font-size: 2.75rem;
  max-width: 800px;
  margin: 0 auto 1rem;
  background: linear-gradient(to right, #45ec9f, #f6f6fe);  /* Gradient applied here */
  -webkit-background-clip: text;
  color: transparent;
`;

const HeroSubtitle = styled.p`
  font-size: 1.125rem;
  max-width: 600px;
  margin: 0 auto 2rem;
  color: #ffffff;
`;

const ButtonGroup = styled.div`
  display: inline-flex;
  gap: 1rem;
`;

// Logos showcase
const Logos = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 2rem;
  padding: 2rem 1rem;
  opacity: 0.6;
`;

const LogoImg = styled.img`
  max-height: 128px;
  object-fit: contain;
  filter: grayscale(100%); /* Set images to black and white initially */
  transition: all 0.3s ease; /* Smooth transition for hover effect */
  
  &:hover {
    filter: grayscale(0%); /* Remove grayscale on hover to show the full color */
  }
`;
// Values section
const Values = styled.section`
  padding: 4rem 1rem;
  text-align: center;
`;

const ValuesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const ValueCard = styled.div`
  background: #121212;
  padding: 2rem;
  border-radius: 0.5rem;
  text-align: left;
`;

const ValueTitle = styled.h3`
  margin-top: 1rem;
  font-size: 1.125rem;
`;

const ValueDesc = styled.p`
  margin-top: 0.5rem;
  color: #AAA;
  font-size: 0.95rem;
`;

// Platform Layers
const Platform = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 4rem 1rem;
`;

const PlatformInner = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  max-width: 1000px;
  gap: 2rem;
`;

const PlatformText = styled.div`
  flex: 1;
`;

const PlatformTitle = styled.h2`
  font-size: 2rem;
  margin-bottom: 1rem;
`;

const PlatformSubtitle = styled.p`
  color: #CCC;
  margin-bottom: 2rem;
`;

const LayersList = styled.ul`
  list-style: none;
  padding: 0;
`;

const LayerItem = styled.li`
  margin-bottom: 1.5rem;
`;

const LayerName = styled.h4`
  font-weight: 600;
  margin-bottom: 0.25rem;
`;

const LayerDesc = styled.p`
  color: #AAA;
  font-size: 0.95rem;
`;

const PlatformGraphic = styled.div`
  flex: 1;
  background-image: url('/assets/landin-page/03.png'); /* Image source */
  background-size: cover; /* Ensures the image covers the entire area */
  background-position: center; /* Keeps the image centered */
  background-repeat: no-repeat; /* Prevents image repetition */
  width: 100%;
  height: 600px; /* You can adjust this as needed */
  border-radius: 8rem;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2); /* Optional: Adds a slight shadow to the graphic */
  
  @media (max-width: 768px) {
    height: 400px; /* Adjusts the height for smaller screens */
  }
`;


// How It Works section
const SectionTitle = styled.h2`
  font-size: 2.5rem;
  text-align: center;
  margin-top: 3rem;
`;
// Call to Action
const CTA = styled.section`
  background-image: url('/assets/landin-page/cta.png'); /* Same background as first screen */
  background-size: cover; /* Ensures the image covers the whole section */
  text-align: center;
  padding: 3rem 1rem;
  background-color: rgba(18, 18, 18, 0.7); /* Optional: adds a semi-transparent overlay to make the text stand out */
`;


const CTATitle = styled.h2`
  font-size: 1.75rem;
  margin-bottom: 1rem;
`;

const CTASubtitle = styled.p`
  color: #CCC;
  margin-bottom: 2rem;
`;

const HowItWorksContainer = styled.section`
  padding: 4rem 1rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
  text-align: center;
`;

const Section = styled.section`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 4rem 2rem;
  gap: 3rem;
  background-color: #121212;
  border-radius: 10px;
  margin-bottom: 3rem;
  flex-wrap: wrap;
`;

const SectionText = styled.div`
  flex: 1;
  max-width: 50%;
  color: #fff;
`;



const SectionSubtitle = styled.p`
  font-size: 1.125rem;
  color: #ccc;
  margin-bottom: 2rem;
`;

const SectionVideoWrapper = styled.div`
  flex: 1;
  max-width: 45%;
  height: auto;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0px 0px 30px rgba(0, 255, 255, 0.4); /* Glowing shadow */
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

const Content = styled.div`
  width: 100%;
  max-width: 1750px;
  text-align: center;
  padding: 30px;
  border-radius: 16px;
  background-color: rgb(26 26 26 / 33%);
  box-shadow: 0 0 30px rgba(149, 117, 205, 0.2);
`;

const MainPage = () => {
      const [showVideo, setShowVideo] = useState(true);

  const toggleVideo = () => {
    setShowVideo(!showVideo);
  };

  
  const [isBusiness, setIsBusiness] = useState(false);
  const [isYearly, setIsYearly] = useState(false);  // State to track the selected pricing period

  const togglePlan = () => {
    setIsYearly((prev) => !prev);  // Toggle between monthly and yearly
  };

    const router = useRouter();
  

  return (
    <Container>
      <Nav>
        <Logo>Seedshares</Logo>
        <NavLinks>
          <NavLink>About</NavLink>
          <NavLink>Solutions</NavLink>
          <NavLink>Platform</NavLink>
          <NavLink>Pricing</NavLink>
          <NavLink>Resources</NavLink>
        </NavLinks>
        <div>
          <Button onClick={() => router.push('/user/auth/subscription')}>Sign up</Button>
        </div>
      </Nav>
      <Hero>
        <HeroTitle>The Only Microservices Platform Built for Developers and DevOps.</HeroTitle>
        <HeroSubtitle>Nucleus automates infrastructure, security, observability, integrations and more to help you build and deploy services on Kubernetes in record speed.</HeroSubtitle>
        <ButtonGroup>
          <Button primary>Try for Free</Button>
          <Button>Get a Demo</Button>
        </ButtonGroup>
                        {/* <img src={'/assets/landin-page/landing-hero1.png'}/> */}

      </Hero>
    <Logos>
  {['o1-test.png', 'o2-tset.png', 'o2-tset.png', 'o1-test.png','o1-test.png', 'o2-tset.png', 'o2-tset.png'].map(src => (
    <LogoImg key={src} src={`/assets/landin-page/src/${src}`} alt="logo" />
  ))}
</Logos>

      <Values>
        <h2>Our values</h2>
        <ValuesGrid>
          <ValueCard>
            <AddIcon fontSize="large" />
            <ValueTitle>Increase developer productivity by 40%</ValueTitle>
            <ValueDesc>Nucleus supercharges developers by automating infrastructure, security and more, freeing up developers to focus on what matters.</ValueDesc>
          </ValueCard>          
          <ValueCard>
            <SettingsIcon fontSize="large" />
            <ValueTitle>Save 6+ months of work</ValueTitle>
            <ValueDesc>Save months of DevOps work trying to piece together cloud primitives and open-source tools and get up and running in minutes.</ValueDesc>
          </ValueCard>
          <ValueCard>
            <SecurityIcon fontSize="large" />
            <ValueTitle>Enterprise-grade security</ValueTitle>
            <ValueDesc>Encrypted service-to-service communication, a granular auth framework and robust access policies out-of-the-box.</ValueDesc>
          </ValueCard>
          <ValueCard>
            <RocketLaunchIcon fontSize="large" />
            <ValueTitle>DevOps productivity</ValueTitle>
            <ValueDesc>Centralize and automate tedious DevOps tasks and move faster than ever.</ValueDesc>
          </ValueCard>
        </ValuesGrid>
      </Values>
      <Platform>
        <PlatformTitle>A Single Integrated Platform</PlatformTitle>
        <PlatformSubtitle>Nucleus automates infrastructure, security, observability and more for service-oriented architectures to make developers 40% more productive.</PlatformSubtitle>
        <PlatformInner>
          <PlatformText>
            <LayersList>
              <LayerItem>
                <LayerName>Services Layer</LayerName>
                <LayerDesc>Build, deploy and manage services on Nucleus in a single, holistic view.</LayerDesc>
              </LayerItem>
              <LayerItem>
                <LayerName>Integration Layer</LayerName>
                <LayerDesc>Integrate tools like DockerHub, Datadog, AWS RDS, GitHub Actions, and more seamlessly.</LayerDesc>
              </LayerItem>
              <LayerItem>
                <LayerName>Zero Trust Service Mesh</LayerName>
                <LayerDesc>Manage service communication and auth to create secure services.</LayerDesc>
              </LayerItem>
              <LayerItem>
                <LayerName>Manage Kubernetes Layer</LayerName>
                <LayerDesc>Get started with a scalable Kubernetes layer managed by Nucleus without being an expert.</LayerDesc>
              </LayerItem>
              <LayerItem>
                <LayerName>Cloud Infrastructure Layer</LayerName>
                <LayerDesc>Deploy Nucleus into your AWS account.</LayerDesc>
              </LayerItem>
            </LayersList>
          </PlatformText>
          <PlatformGraphic />
        </PlatformInner>
      </Platform>

 <Container>
      {/* First Section: Text Left, Image Right */}
      <Section>
        <SectionText>
          <SectionTitle>Unleash your creativity with boundary-free AI drawing</SectionTitle>
          <SectionSubtitle>
            Break free from the constraints of traditional AI art generators. With OpenArt, using prompts is optional, allowing you to bring your visions to life unrestricted.
            Interact with our AI on your terms and unleash creativity like never before.
          </SectionSubtitle>
        </SectionText>
          <SectionVideoWrapper>
          {/* Video player embedded directly into the section */}
 <video width="100%" height="auto" autoPlay loop muted>
            <source src="/assets/landin-page/05.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

        </SectionVideoWrapper>
      </Section>

      {/* Second Section: Image Left, Text Right */}
 <Section>
              <SectionVideoWrapper>
          {/* Video player embedded directly into the section */}
 <video width="100%" height="auto" autoPlay loop muted>
            <source src="/assets/landin-page/07.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

        </SectionVideoWrapper>
        <SectionText>
          <SectionTitle>Unleash your creativity with boundary-free AI drawing</SectionTitle>
          <SectionSubtitle>
            Break free from the constraints of traditional AI art generators. With OpenArt, using prompts is optional, allowing you to bring your visions to life unrestricted.
            Interact with our AI on your terms and unleash creativity like never before.
          </SectionSubtitle>
        </SectionText>

      </Section>

      {/* Third Section: Text Left, Image Right */}
       <Section>
        <SectionText>
          <SectionTitle>Unleash your creativity with boundary-free AI drawing</SectionTitle>
          <SectionSubtitle>
            Break free from the constraints of traditional AI art generators. With OpenArt, using prompts is optional, allowing you to bring your visions to life unrestricted.
            Interact with our AI on your terms and unleash creativity like never before.
          </SectionSubtitle>
        </SectionText>
          <SectionVideoWrapper>
          {/* Video player embedded directly into the section */}
 <video width="100%" height="auto" autoPlay loop muted>
            <source src="/assets/landin-page/11.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

        </SectionVideoWrapper>
      </Section>
    </Container>
      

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
                transform: isYearly ? 'translateX(64px)' : 'translateX(3px)',
              }}
            />
          </div>
          <div className="label">Yearly</div>
        </ToggleWrapper>
        <PlanSection isYearly={isYearly} /> {/* Pass the isYearly prop to the PlanSection */}
          </Content>
        </Container>

<HowItWorks />

      <CTA>
        <CTATitle>Get started with Nucleus today in 30 minutes</CTATitle>
        <CTASubtitle>Nucleus integrates with a wide range of third-party tools and services, making it easy to plug into your existing workflows and toolchains.</CTASubtitle>
        <Button primary>Get started</Button>
      </CTA>
      <FooterSection />
    </Container>
  );
};

export default MainPage;
