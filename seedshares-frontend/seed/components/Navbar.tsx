import React, { useState } from 'react';
import styled from '@emotion/styled';

// Styled Components for the Navbar
const Nav = styled.nav`
  background-color: #4CAF50; /* Green */
  padding: 10px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
`;

const NavbarContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
`;

const LogoImage = styled.img`
  width: 100px; /* Adjust width as per your logo */
  height: auto;
  margin-right: 10px;
`;

const Menu = styled.div`
  display: flex;
  justify-content: space-between;
  flex-grow: 1;
  margin-left: 50px;
`;

const MenuItems = styled.ul`
  display: flex;
  list-style: none;
  padding: 0;
  margin: 0;
`;

const MenuItem = styled.li`
  margin-right: 30px;
  font-size: 16px;
  cursor: pointer;
  font-weight: 500;
  color: white;
  transition: color 0.3s ease;

  &:hover {
    color: #ffcc00; /* Highlight color */
  }

  &:last-child {
    margin-right: 0;
  }
`;

const SearchContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

const SearchBar = styled.input`
  padding: 10px;
  width: 220px;
  border: none;
  border-radius: 25px;
  margin-right: 10px;
  font-size: 14px;
  outline: none;

  &:focus {
    border: 2px solid #ffcc00; /* Focus color */
  }
`;

const MenuIcon = styled.div`
  display: none;
  cursor: pointer;
  font-size: 24px;
  color: white;

  @media screen and (max-width: 768px) {
    display: block;
  }
`;

const Icon = styled.span``;

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <Nav>
      <NavbarContainer>
        <Logo>
          {/* Use the uploaded logo here */}
          <LogoImage src="/assets/logo.png" alt="Seedshares" />
        </Logo>

        <Menu className={isMenuOpen ? 'active' : ''}>
          <MenuItems>
            <MenuItem>Buy</MenuItem>
            <MenuItem>Sell</MenuItem>
            <MenuItem>Market</MenuItem>
            <MenuItem>Tools</MenuItem>
            <MenuItem>Help</MenuItem>
            <MenuItem>More</MenuItem>
          </MenuItems>
        </Menu>

        <SearchContainer>
          <SearchBar type="text" placeholder="Search" />
        </SearchContainer>

        <MenuIcon onClick={handleMenuToggle}>
          <Icon>&#9776;</Icon>
        </MenuIcon>
      </NavbarContainer>
    </Nav>
  );
};

export default Navbar;
