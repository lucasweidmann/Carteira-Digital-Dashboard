import React from 'react';
import { Home, BarChart3, CreditCard, Wallet, User, Menu, X } from 'lucide-react';
import './styles/Sidebar.css';

export const Sidebar = ({ isOpen, toggleSidebar }) => {
  const menuItems = [
    { id: 1, icon: Home, label: 'Home', active: true },
    { id: 2, icon: BarChart3, label: 'Statistics', active: false },
    { id: 3, icon: CreditCard, label: 'Cards', active: false },
    { id: 4, icon: Wallet, label: 'Transactions', active: false },
    { id: 5, icon: User, label: 'Profile', active: false },
  ];

  return (
    <>
      <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
        <div className="sidebar__header">
          <div className="sidebar__logo">
            <div className="sidebar__logo-icon">💳</div>
            <span className="sidebar__logo-text">FinWallet</span>
          </div>
          <button className="sidebar__close" onClick={toggleSidebar}>
            <X size={24} />
          </button>
        </div>

        <nav className="sidebar__menu">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href="#"
                className={`sidebar__item ${item.active ? 'sidebar__item--active' : ''}`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="sidebar__footer">
          <div className="sidebar__upgrade">
            <h4>Upgrade Pro</h4>
            <p>Get exclusive features</p>
            <button className="sidebar__upgrade-btn">Upgrade</button>
          </div>
        </div>
      </aside>

      {isOpen && <div className="sidebar__overlay" onClick={toggleSidebar}></div>}
    </>
  );
};
