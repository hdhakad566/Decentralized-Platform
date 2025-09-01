import React from 'react';
import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';
import { LinkedIn, Google, Apple, Facebook } from '@mui/icons-material';
import { useRouter } from 'next/router';
import { useState } from 'react';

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
    background: rgb(10 10 10 / 23%);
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
  max-width: 1400px;
  margin: auto;
  padding: 40px 20px;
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

  h2 {
    font-size: 2.5rem;
    margin-bottom: 15px;
    background: linear-gradient(135deg, #512da8, #9575cd);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    font-weight: bold;
  }

  p {
    font-size: 1.05rem;
    line-height: 1.7;
    color: #c9d1d9;
    margin-bottom: 12px;
  }
`;

const Right = styled.div`
  flex: 1;
  min-width: 340px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: linear-gradient(135deg, #1c1c1c, #2c2c2c);
  animation: ${backgroundFade} 12s ease infinite;
  background-size: 200% 200%;
  padding: 50px 40px;
  border-radius: 16px;
  box-shadow: 0 0 30px rgba(149, 117, 205, 0.15);

  h2 {
    font-size: 2rem;
    margin-bottom: 25px;
    color: #ffffff;
    text-align: center;
    font-weight: 600;
  }

  form {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;

    input {
      width: calc(50% - 8px);
      padding: 14px;
      background: #0d1117;
      border: 1px solid #30363d;
      border-radius: 8px;
      color: white;
      font-size: 1rem;

      &:focus {
        border-color: #9575cd;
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
      background: linear-gradient(135deg, #512da8, #9575cd);
      color: white;
      border: none;
      border-radius: 50px;
      font-weight: bold;
      font-size: 1rem;
      cursor: pointer;
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-2px);
        opacity: 0.9;
      }
    }
  }

  .social-signin {
    margin-top: 25px;
    text-align: center;
    font-size: 0.95rem;

    a {
      color: #9575cd;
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
    gap: 20px;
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

      &.linkedin-btn {
        background-color: #0077b5;
      }

      &.google-btn {
        background-color: #db4437;
      }

      &.apple-btn {
        background-color: #000000;
      }

      &.facebook-btn {
        background-color: #3b5998;
      }
    }
  }

  .referral {
    margin-top: 25px;

    p {
      font-size: 0.95rem;
      margin-bottom: 8px;
    }

    input {
      width: 100%;
      padding: 12px;
      border-radius: 8px;
      background: #0d1117;
      border: 1px solid #30363d;
      color: white;

      &:focus {
        border-color: #9575cd;
      }
    }
  }
`;

const LoginPage: React.FC = () => {
  const router = useRouter();
  const [role, setRole] = useState<'founder' | 'freelancer' | ''>('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // After login, redirect based on role
    if (role === 'founder') {
      router.push('/user/dashboard/founder');
    } else if (role === 'freelancer') {
      router.push('/user/dashboard/freelancer');
    }
  };

  return (
    <Container>
      <Content>
        <Left>
          <h2>It takes 2 sides to make a market</h2>
          <p>But we are all in this together.</p>
          <p>
            The world's first equality-based freelance-founder exchange. A platform where skills,
            sweat, and hustle replace traditional fiat as currency, enabling startups and freelancers
            to build wealth through private equity — not wages.
          </p>
        </Left>

        <Right>
          <h2>Create Your Account</h2>
          <form onSubmit={handleLogin}>
            <input type="email" className="full-width" placeholder="Email Address or Mobile" />
            <input type="password" className="full-width" placeholder="Password (12+ characters)" />
            <div style={{ margin: '12px 0' }}>
              <label>
                <input type="radio" name="role" value="founder" checked={role === 'founder'} onChange={() => setRole('founder')} /> Founder
              </label>
              <label style={{ marginLeft: 16 }}>
                <input type="radio" name="role" value="freelancer" checked={role === 'freelancer'} onChange={() => setRole('freelancer')} /> Freelancer
              </label>
            </div>
            <button type="submit" className="continue-btn">Continue</button>
          </form>

          <p className="social-signin">
            Already have an account? <a href="/auth/login">Log In</a>
          </p>

          <div className="social-buttons">
            <button className="linkedin-btn" aria-label="LinkedIn">
              <LinkedIn />
            </button>
            <button className="google-btn" aria-label="Google">
              <Google />
            </button>
            <button className="apple-btn" aria-label="Apple">
              <Apple />
            </button>
            <button className="facebook-btn" aria-label="Facebook">
              <Facebook />
            </button>
          </div>

          <div className="referral">
            <p>Referral Code (Optional):</p>
            <input type="text" placeholder="Enter referral code" />
          </div>
        </Right>
      </Content>
    </Container>
  );
};

export default LoginPage;
