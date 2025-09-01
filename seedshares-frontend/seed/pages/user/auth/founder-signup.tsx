import React from 'react';
import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';
import { LinkedIn, Google, Apple, Facebook } from '@mui/icons-material';

const backgroundFade = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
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
    top: 0; left: 0;
    width: 100%; height: 100%;
    background: rgba(0, 0, 0, 0.6);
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
  max-width: 1300px;
  margin: auto;
  padding: 60px 30px;
  gap: 40px;
  flex-wrap: wrap;

  @media (max-width: 900px) {
    flex-direction: column;
    align-items: center;
  }
`;

const Left = styled.div`
  flex: 1;
  min-width: 340px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 30px;

  h2 {
    font-size: 2.5rem;
    margin-bottom: 15px;
    background: linear-gradient(135deg, #00c853, #64dd17);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    font-weight: bold;
  }

  p {
    font-size: 1.05rem;
    line-height: 1.7;
    color: #cfd8dc;
    margin-bottom: 12px;
  }
`;

const Right = styled.div`
  flex: 1;
  min-width: 340px;
  background: linear-gradient(135deg, #1c1c1c, #2b2b2b);
  animation: ${backgroundFade} 15s ease infinite;
  background-size: 200% 200%;
  padding: 50px 40px;
  border-radius: 20px;
  box-shadow: 0 0 40px rgba(0, 200, 83, 0.2);
  text-align: center;

  h2 {
    font-size: 2rem;
    margin-bottom: 25px;
    color: #ffffff;
    font-weight: 600;
  }

  form {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;

    input, select {
      width: calc(50% - 8px);
      padding: 14px;
      background: #0d1117;
      border: 1px solid #30363d;
      border-radius: 8px;
      color: white;
      font-size: 1rem;

      &:focus {
        border-color: #00c853;
        outline: none;
      }

      @media (max-width: 600px) {
        width: 100%;
      }
    }

    .full-width {
      width: 100%;
    }

    .continue-btn {
      width: 100%;
      padding: 15px;
      background: linear-gradient(135deg, #00c853, #64dd17);
      color: white;
      border: none;
      border-radius: 50px;
      font-weight: bold;
      font-size: 1rem;
      cursor: pointer;
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-2px);
        opacity: 0.95;
      }
    }
  }

  .social-signin {
    margin-top: 20px;
    font-size: 0.95rem;

    a {
      color: #64dd17;
      text-decoration: none;
      font-weight: 500;

      &:hover {
        text-decoration: underline;
      }
    }
  }

  .social-buttons {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 16px;
    margin: 20px 0;

    button {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 1.2rem;
      cursor: pointer;
      transition: 0.3s;

      &:hover {
        transform: scale(1.1);
      }

      &.linkedin-btn { background-color: #0077b5; }
      &.google-btn { background-color: #db4437; }
      &.apple-btn { background-color: #000000; }
      &.facebook-btn { background-color: #3b5998; }
    }
  }
`;

const FounderSignup: React.FC = () => {
  return (
    <Container>
      <Content>
        <Left>
          <h2>Join as a Founder</h2>
          <p>Access talented freelancers, share equity, and scale smarter — not costlier.</p>
          <p>
            Build your startup team through collaboration. No upfront costs. Just commitment.
          </p>
        </Left>

        <Right>
          <h2>Founder Signup</h2>
          <form>
            <input type="text" placeholder="First Name" />
            <input type="text" placeholder="Last Name" />
            <input type="email" placeholder="Email Address" />
            <input type="password" placeholder="Create Password" />
            <input type="text" placeholder="Startup Name" className="full-width" />
            <input type="text" placeholder="Startup Website" className="full-width" />
            <select className="full-width">
              <option value="">Select Industry</option>
              <option>FinTech</option>
              <option>HealthTech</option>
              <option>EdTech</option>
              <option>AI / ML</option>
              <option>E-commerce</option>
            </select>
            <input type="text" placeholder="Your Role / Title" className="full-width" />
            <input type="text" placeholder="Referral Code (Optional)" className="full-width" />
            <button type="submit" className="continue-btn">Continue</button>
          </form>

          <p className="social-signin">
            Already have an account? <a href="/auth/login">Log In</a>
          </p>

          <div className="social-buttons">
            <button className="linkedin-btn" aria-label="LinkedIn"><LinkedIn /></button>
            <button className="google-btn" aria-label="Google"><Google /></button>
            <button className="apple-btn" aria-label="Apple"><Apple /></button>
            <button className="facebook-btn" aria-label="Facebook"><Facebook /></button>
          </div>
        </Right>
      </Content>
    </Container>
  );
};

export default FounderSignup;