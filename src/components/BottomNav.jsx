import React from 'react';
import { Home, CreditCard, Grid3X3, CheckSquare, Newspaper } from 'lucide-react';

const BottomNav = ({ activeTab, onTabChange }) => {
  const navItems = [
    { id: 'wallet', icon: CreditCard, label: 'Wallet' },
    { id: 'apps', icon: Grid3X3, label: 'Apps' },
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'todo', icon: CheckSquare, label: 'To-Do' },
    { id: 'news', icon: Newspaper, label: 'News' },
  ];

  return (
    <nav className="bottom-nav">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.id}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => onTabChange(item.id)}
          >
            <Icon size={22} className="nav-icon" />
            <span className="nav-label">{item.label}</span>
          </div>
        );
      })}
    </nav>
  );
};

export default BottomNav;