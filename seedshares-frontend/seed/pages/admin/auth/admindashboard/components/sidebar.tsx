// import React, { useState } from 'react';
// import styled from '@emotion/styled';

// // Sidebar Wrapper
// const Sidebar = styled.div<{ isOpen: boolean }>`
//   width: ${({ isOpen }) => (isOpen ? '240px' : '60px')};
//   height: 100vh;
//   background-color: #2c2f3f;
//   position: fixed;
//   top: 0;
//   left: 0;
//   padding: 20px 10px;
//   color: #fff;
//   display: flex;
//   flex-direction: column;
//   justify-content: flex-start;
//   transition: width 0.3s ease;
//   z-index: 1000;
// `;

// // Toggle Button
// const SidebarToggleButton = styled.button<{ isOpen: boolean }>`
//   position: fixed;
//   top: 20px;
//   left: ${({ isOpen }) => (isOpen ? '240px' : '60px')};
//   transform: translateX(-50%);
//   background-color: #512da8;
//   color: #fff;
//   border: none;
//   padding: 10px;
//   border-radius: 50%;
//   cursor: pointer;
//   z-index: 1001;

//   &:hover {
//     background-color: #9575cd;
//   }

//   @media (max-width: 768px) {
//     left: ${({ isOpen }) => (isOpen ? '200px' : '60px')};
//   }
// `;

// const SidebarHeader = styled.div<{ isOpen: boolean }>`
//   font-size: 1.5rem;
//   font-weight: bold;
//   color: #ffffff;
//   margin-bottom: 30px;
//   text-align: ${({ isOpen }) => (isOpen ? 'left' : 'center')};
//   opacity: ${({ isOpen }) => (isOpen ? 1 : 0)};
//   transition: opacity 0.3s ease;
// `;

// const SidebarItem = styled.div<{ isOpen: boolean; active?: boolean }>`
//   padding: 12px;
//   cursor: pointer;
//   font-size: 1rem;
//   display: flex;
//   align-items: center;
//   gap: ${({ isOpen }) => (isOpen ? '12px' : '0')};
//   transition: all 0.3s ease;
//   justify-content: ${({ isOpen }) => (isOpen ? 'flex-start' : 'center')};
//   background-color: ${({ active }) => active ? '#512da8' : 'transparent'};

//   &:hover {
//     background-color: ${({ active }) => active ? '#9575cd' : '#1e2329'};
//     padding-left: ${({ isOpen }) => (isOpen ? '20px' : '12px')};
//   }
// `;

// const SidebarIcon = styled.div`
//   font-size: 1.5rem;
// `;

// const SidebarLabel = styled.span<{ isOpen: boolean }>`
//   display: ${({ isOpen }) => (isOpen ? 'inline' : 'none')};
// `;

// const SidebarFooter = styled.div`
//   text-align: center;
//   font-size: 0.9rem;
//   color: #aaa;
//   margin-top: auto;
// `;

// interface SidebarComponentProps {
//   activeTab: string;
//   setActiveTab: (tab: string) => void;
// }

// const SidebarComponent: React.FC<SidebarComponentProps> = ({ activeTab, setActiveTab }) => {
//   const [isOpen, setIsOpen] = useState(true);

//   const menuItems = [
//     { id: 'overview', label: 'Overview', icon: '📊' },
//     { id: 'users', label: 'Users', icon: '👥' },
//     { id: 'contracts', label: 'Contracts', icon: '📄' },
//     { id: 'media', label: 'Media', icon: '📁' },
//     { id: 'settings', label: 'Settings', icon: '⚙️' },
//   ];

//   return (
//     <>
//       <Sidebar isOpen={isOpen}>
//         <SidebarHeader isOpen={isOpen}>Seedshare</SidebarHeader>

//         {menuItems.map((item) => (
//           <SidebarItem
//             key={item.id}
//             isOpen={isOpen}
//             active={activeTab === item.id}
//             onClick={() => setActiveTab(item.id)}
//           >
//             <SidebarIcon>{item.icon}</SidebarIcon>
//             <SidebarLabel isOpen={isOpen}>{item.label}</SidebarLabel>
//           </SidebarItem>
//         ))}

//         <SidebarFooter>© 2025 Company</SidebarFooter>
//       </Sidebar>

//       <SidebarToggleButton isOpen={isOpen} onClick={() => setIsOpen(!isOpen)}>
//         {isOpen ? '◁' : '▷'}
//       </SidebarToggleButton>
//     </>
//   );
// };

// export default SidebarComponent;
import React, { useState } from 'react';
import styled from '@emotion/styled';

// Sidebar Wrapper
const Sidebar = styled.div<{ isOpen: boolean }>`
  width: ${({ isOpen }) => (isOpen ? '240px' : '60px')};
  height: 100vh;
  background-color: #2c2f3f;
  position: fixed;
  top: 0;
  left: 0;
  padding: 20px 10px;
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  transition: width 0.3s ease;
  z-index: 1000;
`;

// Toggle Button
const SidebarToggleButton = styled.button<{ isOpen: boolean }>`
  position: fixed;
  top: 20px;
  left: ${({ isOpen }) => (isOpen ? '240px' : '60px')};
  transform: translateX(-50%);
  background-color: #512da8;
  color: #fff;
  border: none;
  padding: 10px;
  border-radius: 50%;
  cursor: pointer;
  z-index: 1001;

  &:hover {
    background-color: #9575cd;
  }

  @media (max-width: 768px) {
    left: ${({ isOpen }) => (isOpen ? '200px' : '60px')};
  }
`;

const SidebarHeader = styled.div<{ isOpen: boolean }>`
  font-size: 1.5rem;
  font-weight: bold;
  color: #ffffff;
  margin-bottom: 30px;
  text-align: ${({ isOpen }) => (isOpen ? 'left' : 'center')};
  opacity: ${({ isOpen }) => (isOpen ? 1 : 0)};
  transition: opacity 0.3s ease;
`;

const SidebarItem = styled.div<{ isOpen: boolean; active?: boolean }>`
  padding: 12px;
  cursor: pointer;
  font-size: 1rem;
  display: flex;
  align-items: center;
  gap: ${({ isOpen }) => (isOpen ? '12px' : '0')};
  transition: all 0.3s ease;
  justify-content: ${({ isOpen }) => (isOpen ? 'flex-start' : 'center')};
  background-color: ${({ active }) => active ? '#512da8' : 'transparent'};

  &:hover {
    background-color: ${({ active }) => active ? '#9575cd' : '#1e2329'};
    padding-left: ${({ isOpen }) => (isOpen ? '20px' : '12px')};
  }
`;

const SidebarIcon = styled.div`
  font-size: 1.5rem;
`;

const SidebarLabel = styled.span<{ isOpen: boolean }>`
  display: ${({ isOpen }) => (isOpen ? 'inline' : 'none')};
`;

const SidebarFooter = styled.div`
  text-align: center;
  font-size: 0.9rem;
  color: #aaa;
  margin-top: auto;
`;

interface SidebarComponentProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const SidebarComponent: React.FC<SidebarComponentProps> = ({ activeTab, setActiveTab }) => {
  const [isOpen, setIsOpen] = useState(true);

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'users', label: 'Users', icon: '👥' },
    { id: 'contracts', label: 'Contracts', icon: '📄' },
    { id: 'disputes', label: 'Disputes', icon: '⚖️' },
    { id: 'payments', label: 'Payment Settings', icon: '💰' },
    { id: 'access', label: 'Admin Access', icon: '🔐' },
    { id: 'media', label: 'Media', icon: '📁' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
  ];

  return (
    <>
      <Sidebar isOpen={isOpen}>
        <SidebarHeader isOpen={isOpen}>Seedshare Admin</SidebarHeader>

        {menuItems.map((item) => (
          <SidebarItem
            key={item.id}
            isOpen={isOpen}
            active={activeTab === item.id}
            onClick={() => setActiveTab(item.id)}
          >
            <SidebarIcon>{item.icon}</SidebarIcon>
            <SidebarLabel isOpen={isOpen}>{item.label}</SidebarLabel>
          </SidebarItem>
        ))}

        <SidebarFooter>© 2025 Company</SidebarFooter>
      </Sidebar>

      <SidebarToggleButton isOpen={isOpen} onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? '◁' : '▷'}
      </SidebarToggleButton>
    </>
  );
};

export default SidebarComponent;
