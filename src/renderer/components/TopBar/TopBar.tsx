import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import styled from 'styled-components';

export const TopBar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <TopBarContainer>
      <Logo>Recipe Manager</Logo>
      <Nav>
        <NavItem
          active={isActive('/dashboard')}
          onClick={() => navigate('/dashboard')}
        >
          Dashboard
        </NavItem>
        <NavItem
          active={isActive('/foods')}
          onClick={() => navigate('/foods')}
        >
          Foods
        </NavItem>
        <NavItem
          active={isActive('/recipes')}
          onClick={() => navigate('/recipes')}
        >
          Recipes
        </NavItem>
      </Nav>
    </TopBarContainer>
  );
};

const TopBarContainer = styled.header`
  display: flex;
  align-items: center;
  width: 100%;
  height: 64px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 0 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const Logo = styled.h1`
  font-size: 24px;
  font-weight: 700;
  margin-right: 48px;
`;

const Nav = styled.nav`
  display: flex;
  gap: 8px;
`;

const NavItem = styled.button<{ active: boolean }>`
  background: ${props => props.active ? 'rgba(255, 255, 255, 0.2)' : 'transparent'};
  color: white;
  border: none;
  padding: 10px 20px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  border-radius: 8px;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.15);
  }

  &:active {
    transform: scale(0.98);
  }
`;

