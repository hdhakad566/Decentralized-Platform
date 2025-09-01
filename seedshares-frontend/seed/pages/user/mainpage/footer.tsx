// src/components/Footer.js
import React from 'react';
import styled from '@emotion/styled';
import { Twitter, YouTube, Instagram, LinkedIn } from '@mui/icons-material';

// Styled Components
const Footer = styled.footer`
  background-color: #181818;
  color: #ccc;
  padding: 60px 20px;
  width: 100%;
  font-size: 14px;
  margin-top: 40px;
`;

const FooterContainer = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); /* Adjust for different screen sizes */
  gap: 40px;
`;

const FooterColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const FooterTitle = styled.h4`
  color: #fff;
  font-weight: 700;
  margin-bottom: 8px;
`;

const FooterLink = styled.a`
  font-size: 14px;
  color: #bbb;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
    color: white;
  }
`;

const FooterSocial = styled.div`
  display: flex;
  gap: 15px;
  margin-top: 20px;

  a {
    color: #bbb;
    font-size: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 8px;
    border-radius: 50%;
    background-color: #222;
    width: 40px;
    height: 40px;
    text-decoration: none;

    &:hover {
      background-color: #333;
    }
  }
`;

const FooterBottom = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 40px;
  font-size: 12px;
  color: #999;
  padding-top: 30px;
  border-top: 1px solid #333;
`;

const FooterCopyright = styled.p`
  margin: 0;
`;

const FooterSocialIcons = styled.div`
  display: flex;
  gap: 15px;
`;

const FooterSection = () => {
  return (
    <Footer>
      <FooterContainer>
        <FooterColumn>
          <FooterTitle>Product</FooterTitle>
          <FooterLink href="#">Home</FooterLink>
          <FooterLink href="#">Create</FooterLink>
          <FooterLink href="#">Edit</FooterLink>
          <FooterLink href="#">Discover</FooterLink>
          <FooterLink href="#">Train model</FooterLink>
        </FooterColumn>

        <FooterColumn>
          <FooterTitle>AI Tools</FooterTitle>
          <FooterLink href="#">AI Image Generator</FooterLink>
          <FooterLink href="#">Image to Video</FooterLink>
          <FooterLink href="#">Consistent Character</FooterLink>
          <FooterLink href="#">Sketch to Image</FooterLink>
          <FooterLink href="#">Creative Upscale</FooterLink>
          <FooterLink href="#">Creative Variations</FooterLink>
          <FooterLink href="#">AI QR Code</FooterLink>
        </FooterColumn>

        <FooterColumn>
          <FooterTitle>Resources</FooterTitle>
          <FooterLink href="#">Blog</FooterLink>
          <FooterLink href="#">Prompt Book</FooterLink>
          <FooterLink href="#">Style Palette</FooterLink>
          <FooterLink href="#">Model Training Book</FooterLink>
          <FooterLink href="#">What's New?</FooterLink>
          <FooterLink href="#">Partners</FooterLink>
          <FooterLink href="#">MIT AI Film</FooterLink>
          <FooterLink href="#">Features</FooterLink>
          <FooterLink href="#">Generators</FooterLink>
          <FooterLink href="#">Fan Art</FooterLink>
          <FooterLink href="#">Image/Video Models</FooterLink>
          <FooterLink href="#">Creative Partner</FooterLink>
          <FooterLink href="#">Affiliates Program</FooterLink>
        </FooterColumn>

        <FooterColumn>
          <FooterTitle>Need Help?</FooterTitle>
          <FooterLink href="#">Email Us</FooterLink>
          <FooterLink href="#">Discord</FooterLink>
          <FooterLink href="#">Help Center</FooterLink>
          <FooterLink href="#">FAQ</FooterLink>
        </FooterColumn>
      </FooterContainer>

      {/* Footer Bottom Section: Copyright on the left and Social Icons on the right */}
      <FooterBottom>
        <FooterCopyright>© 2025 OpenArt. All rights reserved.</FooterCopyright>
        <FooterSocialIcons>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <Twitter sx={{ fontSize: 30 }} />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <YouTube sx={{ fontSize: 30 }} />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <Instagram sx={{ fontSize: 30 }} />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <LinkedIn sx={{ fontSize: 30 }} />
          </a>
        </FooterSocialIcons>
      </FooterBottom>
    </Footer>
  );
};

export default FooterSection;
