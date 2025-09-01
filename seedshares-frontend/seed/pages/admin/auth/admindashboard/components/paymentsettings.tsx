// PaymentSettings.tsx
import React, { useState } from 'react';
import styled from '@emotion/styled';

const SettingsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
`;

const SettingCard = styled.div`
  background-color: #2c2f3f;
  border-radius: 8px;
  padding: 25px;
  margin-bottom: 20px;
`;

const SettingTitle = styled.h3`
  color: #fff;
  margin-bottom: 20px;
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const SettingDescription = styled.p`
  color: #aaa;
  font-size: 0.9rem;
  margin-bottom: 20px;
  line-height: 1.5;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 20px;
`;

const Label = styled.label`
  color: #fff;
  font-size: 0.9rem;
  font-weight: bold;
`;

const Input = styled.input`
  background-color: #1e2329;
  color: #fff;
  border: 1px solid #444;
  border-radius: 5px;
  padding: 12px;
  font-size: 1rem;
  width: 200px;

  &:focus {
    outline: none;
    border-color: #512da8;
  }

  &::placeholder {
    color: #666;
  }
`;

const PercentageDisplay = styled.div`
  background-color: #1e2329;
  border: 1px solid #444;
  border-radius: 5px;
  padding: 12px;
  color: #fff;
  font-size: 1rem;
  width: 200px;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const SaveButton = styled.button`
  background-color: #512da8;
  color: #fff;
  border: none;
  padding: 12px 24px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: bold;
  margin-top: 10px;

  &:hover {
    background-color: #9575cd;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const CurrentValue = styled.div`
  color: #aaa;
  font-size: 0.9rem;
  margin-top: 5px;
`;

const InfoBox = styled.div`
  background-color: #1e2329;
  border-left: 4px solid #512da8;
  padding: 15px;
  border-radius: 5px;
  margin-bottom: 20px;
`;

const InfoTitle = styled.h4`
  color: #fff;
  margin: 0 0 10px 0;
  font-size: 1rem;
`;

const InfoText = styled.p`
  color: #aaa;
  font-size: 0.9rem;
  margin: 0;
  line-height: 1.4;
`;

const PaymentSettings: React.FC = () => {
  const [payMeFastPercentage, setPayMeFastPercentage] = useState('5');
  const [bountyPercentage, setBountyPercentage] = useState('10');
  const [isSaving, setIsSaving] = useState(false);

  const handleSaveSettings = () => {
    setIsSaving(true);
    
    // Dummy save action - in real implementation this would call smart contract
    setTimeout(() => {
      console.log('Saving payment settings:', {
        payMeFastPercentage,
        bountyPercentage
      });
      alert('Payment settings saved successfully!');
      setIsSaving(false);
    }, 1000);
  };

  const isFormValid = () => {
    const payMeFast = parseFloat(payMeFastPercentage);
    const bounty = parseFloat(bountyPercentage);
    return !isNaN(payMeFast) && !isNaN(bounty) && payMeFast >= 0 && bounty >= 0;
  };

  return (
    <SettingsContainer>
      <div style={{ marginBottom: '20px' }}>
        <h2 style={{ color: '#fff', marginBottom: '10px' }}>Payment Configuration</h2>
        <p style={{ color: '#aaa', fontSize: '0.9rem' }}>
          Configure platform payment percentages and fees
        </p>
      </div>

      <InfoBox>
        <InfoTitle>💡 How Payment Settings Work</InfoTitle>
        <InfoText>
          These percentages affect all new agreements created on the platform. 
          PayMeFast percentage is charged for immediate milestone payments, 
          while bounty percentage is the upfront fee for agreement creation.
        </InfoText>
      </InfoBox>

      <SettingCard>
        <SettingTitle>
          ⚡ PayMeFast Percentage
        </SettingTitle>
        <SettingDescription>
          This percentage is charged when freelancers use the PayMeFast feature 
          to receive immediate payment for completed milestones. Higher percentages 
          discourage frequent use but provide more revenue.
        </SettingDescription>
        
        <InputGroup>
          <Label>PayMeFast Fee Percentage (%)</Label>
          <Input
            type="number"
            value={payMeFastPercentage}
            onChange={(e) => setPayMeFastPercentage(e.target.value)}
            placeholder="Enter percentage"
            min="0"
            max="50"
            step="0.1"
          />
          <CurrentValue>Current: 5% (Default)</CurrentValue>
        </InputGroup>
      </SettingCard>

      <SettingCard>
        <SettingTitle>
          💰 Bounty Percentage
        </SettingTitle>
        <SettingDescription>
          This percentage is charged as an upfront fee when founders create 
          new agreements. It helps cover platform costs and ensures serious 
          commitment from both parties.
        </SettingDescription>
        
        <InputGroup>
          <Label>Bounty Fee Percentage (%)</Label>
          <Input
            type="number"
            value={bountyPercentage}
            onChange={(e) => setBountyPercentage(e.target.value)}
            placeholder="Enter percentage"
            min="0"
            max="20"
            step="0.1"
          />
          <CurrentValue>Current: 10% (Default)</CurrentValue>
        </InputGroup>
      </SettingCard>

      <SettingCard>
        <SettingTitle>
          📊 Summary
        </SettingTitle>
        <div style={{ color: '#aaa', fontSize: '0.9rem' }}>
          <div style={{ marginBottom: '10px' }}>
            <strong>PayMeFast Fee:</strong> {payMeFastPercentage}% of milestone amount
          </div>
          <div style={{ marginBottom: '10px' }}>
            <strong>Bounty Fee:</strong> {bountyPercentage}% of total agreement value
          </div>
          <div style={{ marginBottom: '20px' }}>
            <strong>Total Platform Fee:</strong> Up to {(parseFloat(payMeFastPercentage) + parseFloat(bountyPercentage)).toFixed(1)}% per agreement
          </div>
        </div>
        
        <SaveButton 
          onClick={handleSaveSettings}
          disabled={!isFormValid() || isSaving}
        >
          {isSaving ? 'Saving...' : 'Save Payment Settings'}
        </SaveButton>
      </SettingCard>
    </SettingsContainer>
  );
};

export default PaymentSettings; 