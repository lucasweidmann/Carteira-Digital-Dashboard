import React from 'react';
import { Bell, Menu } from 'lucide-react';
import { mockUserData } from '../data/mockData';
import './styles/Header.css';

export const Header = ({ toggleSidebar }) => {
  return (
    <header className="header">
      <div className="header__left">
        <button className="header__menu-btn" onClick={toggleSidebar}>
          <Menu size={24} />
        </button>
        <div className="header__greeting">
          <h1>Welcome back, {mockUserData.name.split(' ')[0]}!</h1>
          <p>Here's your financial overview</p>
        </div>
      </div>

      <div className="header__right">
        <button className="header__notification">
          <Bell size={20} />
          <span className="header__notification-badge">3</span>
        </button>
        <img 
          src={mockUserData.avatar} 
          alt={mockUserData.name} 
          className="header__avatar" 
        />
      </div>
    </header>
  );
};
