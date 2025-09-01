// NotificationPanel.tsx
import React from 'react';
import styled from '@emotion/styled';

const NotificationContainer = styled.div`
  max-height: 400px;
  overflow-y: auto;
`;

const NotificationItem = styled.div<{ type: string }>`
  display: flex;
  align-items: flex-start;
  padding: 15px;
  margin-bottom: 10px;
  background-color: #2c2f3f;
  border-radius: 8px;
  border-left: 4px solid ${(props) => {
    switch (props.type) {
      case 'success': return '#4caf50';
      case 'warning': return '#ff9800';
      case 'error': return '#f44336';
      default: return '#512da8';
    }
  }};
`;

const NotificationIcon = styled.div<{ type: string }>`
  font-size: 1.2rem;
  margin-right: 12px;
  margin-top: 2px;
`;

const NotificationContent = styled.div`
  flex: 1;
`;

const NotificationMessage = styled.div`
  color: #fff;
  font-size: 0.9rem;
  margin-bottom: 5px;
`;

const NotificationTime = styled.div`
  color: #aaa;
  font-size: 0.8rem;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 40px 20px;
  color: #aaa;
`;

const NotificationType = styled.span<{ type: string }>`
  background-color: ${(props) => {
    switch (props.type) {
      case 'success': return '#4caf50';
      case 'warning': return '#ff9800';
      case 'error': return '#f44336';
      default: return '#512da8';
    }
  }};
  color: white;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 0.7rem;
  margin-left: 10px;
`;

interface Notification {
  id: number;
  type: 'info' | 'success' | 'warning' | 'error';
  message: string;
  timestamp: string;
}

interface NotificationPanelProps {
  notifications?: Notification[]; // optional for SSR safety
}

const NotificationPanel: React.FC<NotificationPanelProps> = ({ notifications = [] }) => {
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success': return '✅';
      case 'warning': return '⚠️';
      case 'error': return '❌';
      default: return 'ℹ️';
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));

    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <NotificationContainer>
      {Array.isArray(notifications) && notifications.length > 0 ? (
        notifications.map((notification) => (
          <NotificationItem key={notification.id} type={notification.type}>
            <NotificationIcon type={notification.type}>
              {getNotificationIcon(notification.type)}
            </NotificationIcon>
            <NotificationContent>
              <NotificationMessage>
                {notification.message}
                <NotificationType type={notification.type}>
                  {notification.type}
                </NotificationType>
              </NotificationMessage>
              <NotificationTime>
                {formatTime(notification.timestamp)}
              </NotificationTime>
            </NotificationContent>
          </NotificationItem>
        ))
      ) : (
        <EmptyState>
          <div style={{ fontSize: '2rem', marginBottom: '10px' }}>🔔</div>
          <p>No notifications</p>
          <p style={{ fontSize: '0.8rem' }}>Notifications will appear here</p>
        </EmptyState>
      )}
    </NotificationContainer>
  );
};

export default NotificationPanel;
