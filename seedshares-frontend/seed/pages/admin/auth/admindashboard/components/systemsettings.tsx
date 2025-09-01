// SystemSettings.tsx
import React, { useState } from 'react';
import styled from '@emotion/styled';

const SettingsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const SettingGroup = styled.div`
  background-color: #2c2f3f;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 15px;
`;

const SettingTitle = styled.h4`
  color: #fff;
  margin-bottom: 15px;
  font-size: 1.1rem;
`;

const SettingItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #444;
  
  &:last-child {
    border-bottom: none;
  }
`;

const SettingLabel = styled.label`
  color: #fff;
  font-size: 0.9rem;
`;

const SettingDescription = styled.p`
  color: #aaa;
  font-size: 0.8rem;
  margin-top: 5px;
`;

const ToggleSwitch = styled.input`
  appearance: none;
  width: 50px;
  height: 25px;
  background-color: #444;
  border-radius: 25px;
  position: relative;
  cursor: pointer;
  transition: background-color 0.3s;

  &:checked {
    background-color: #512da8;
  }

  &:before {
    content: '';
    position: absolute;
    width: 21px;
    height: 21px;
    border-radius: 50%;
    background-color: #fff;
    top: 2px;
    left: 2px;
    transition: transform 0.3s;
  }

  &:checked:before {
    transform: translateX(25px);
  }
`;

const Select = styled.select`
  background-color: #1e2329;
  color: #fff;
  border: 1px solid #444;
  border-radius: 5px;
  padding: 8px 12px;
  font-size: 0.9rem;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: #512da8;
  }
`;

const Input = styled.input`
  background-color: #1e2329;
  color: #fff;
  border: 1px solid #444;
  border-radius: 5px;
  padding: 8px 12px;
  font-size: 0.9rem;

  &:focus {
    outline: none;
    border-color: #512da8;
  }
`;

const SaveButton = styled.button`
  background-color: #512da8;
  color: #fff;
  border: none;
  padding: 12px 24px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
  margin-top: 20px;

  &:hover {
    background-color: #9575cd;
  }
`;

const SystemSettings: React.FC = () => {
  const [settings, setSettings] = useState({
    maintenanceMode: false,
    autoBackup: true,
    emailNotifications: true,
    blockchainSync: true,
    maxFileSize: '10',
    sessionTimeout: '30',
    theme: 'dark'
  });

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSaveSettings = () => {
    // In a real app, this would save to backend
    console.log('Saving settings:', settings);
    alert('Settings saved successfully!');
  };

  return (
    <SettingsContainer>
      <SettingGroup>
        <SettingTitle>General Settings</SettingTitle>
        
        <SettingItem>
          <div>
            <SettingLabel>Maintenance Mode</SettingLabel>
            <SettingDescription>Enable maintenance mode to restrict access</SettingDescription>
          </div>
          <ToggleSwitch
            type="checkbox"
            checked={settings.maintenanceMode}
            onChange={(e) => handleSettingChange('maintenanceMode', e.target.checked)}
          />
        </SettingItem>
        
        <SettingItem>
          <div>
            <SettingLabel>Auto Backup</SettingLabel>
            <SettingDescription>Automatically backup data daily</SettingDescription>
          </div>
          <ToggleSwitch
            type="checkbox"
            checked={settings.autoBackup}
            onChange={(e) => handleSettingChange('autoBackup', e.target.checked)}
          />
        </SettingItem>
        
        <SettingItem>
          <div>
            <SettingLabel>Email Notifications</SettingLabel>
            <SettingDescription>Send email notifications for important events</SettingDescription>
          </div>
          <ToggleSwitch
            type="checkbox"
            checked={settings.emailNotifications}
            onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
          />
        </SettingItem>
      </SettingGroup>

      <SettingGroup>
        <SettingTitle>Blockchain Settings</SettingTitle>
        
        <SettingItem>
          <div>
            <SettingLabel>Blockchain Sync</SettingLabel>
            <SettingDescription>Automatically sync with blockchain</SettingDescription>
          </div>
          <ToggleSwitch
            type="checkbox"
            checked={settings.blockchainSync}
            onChange={(e) => handleSettingChange('blockchainSync', e.target.checked)}
          />
        </SettingItem>
      </SettingGroup>

      <SettingGroup>
        <SettingTitle>System Configuration</SettingTitle>
        
        <SettingItem>
          <div>
            <SettingLabel>Max File Size (MB)</SettingLabel>
            <SettingDescription>Maximum file size for uploads</SettingDescription>
          </div>
          <Input
            type="number"
            value={settings.maxFileSize}
            onChange={(e) => handleSettingChange('maxFileSize', e.target.value)}
            style={{ width: '80px' }}
          />
        </SettingItem>
        
        <SettingItem>
          <div>
            <SettingLabel>Session Timeout (minutes)</SettingLabel>
            <SettingDescription>Auto-logout after inactivity</SettingDescription>
          </div>
          <Input
            type="number"
            value={settings.sessionTimeout}
            onChange={(e) => handleSettingChange('sessionTimeout', e.target.value)}
            style={{ width: '80px' }}
          />
        </SettingItem>
        
        <SettingItem>
          <div>
            <SettingLabel>Theme</SettingLabel>
            <SettingDescription>Choose the interface theme</SettingDescription>
          </div>
          <Select
            value={settings.theme}
            onChange={(e) => handleSettingChange('theme', e.target.value)}
          >
            <option value="dark">Dark</option>
            <option value="light">Light</option>
            <option value="auto">Auto</option>
          </Select>
        </SettingItem>
      </SettingGroup>

      <SaveButton onClick={handleSaveSettings}>
        Save Settings
      </SaveButton>
    </SettingsContainer>
  );
};

export default SystemSettings; 