// UserManagement.tsx
import React from 'react';
import styled from '@emotion/styled';

const UserTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
  color: #fff;

  th,
  td {
    padding: 15px;
    text-align: left;
    border-bottom: 1px solid #444;
  }

  th {
    background-color: #2c2f3f;
  }

  tr:hover {
    background-color: #444;
  }
`;

const UserActionButton = styled.button`
  background-color: #512da8;
  color: #fff;
  border: none;
  padding: 5px 10px;
  border-radius: 5px;
  cursor: pointer;

  &:hover {
    background-color: #9575cd;
  }
`;

const UserStatus = styled.span<{ status: string }>`
  background-color: ${(props) =>
    props.status === 'active' ? '#4caf50' : '#f44336'};
  padding: 5px 10px;
  border-radius: 5px;
  color: white;
  font-weight: bold;
`;

interface User {
  id: string;
  role: string;
  agreementCount: number;
}

interface Props {
  users?: User[]; // optional for SSR safety
  toggleUserStatus?: (id: string) => void;
}

const UserManagement: React.FC<Props> = ({ users = [], toggleUserStatus }) => (
  <UserTable>
    <thead>
      <tr>
        <th>Address</th>
        <th>Role</th>
        <th>Agreements</th>
      </tr>
    </thead>
    <tbody>
      {Array.isArray(users) && users.length > 0 ? (
        users.map((user) => (
          <tr key={user.id}>
            <td style={{ fontFamily: 'monospace', fontSize: '0.9em' }}>
              {user.id}
            </td>
            <td>{user.role}</td>
            <td>{user.agreementCount}</td>
          </tr>
        ))
      ) : (
        <tr>
          <td colSpan={3} style={{ textAlign: 'center', padding: '20px' }}>
            No users found
          </td>
        </tr>
      )}
    </tbody>
  </UserTable>
);

export default UserManagement;
