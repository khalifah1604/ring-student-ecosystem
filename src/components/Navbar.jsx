import React from 'react';
import { Menu } from 'lucide-react';

const Navbar = ({ currentScreen, onProfileClick }) => {
  return (
    <nav className="navbar">
      <div className="logo">Ring</div>
      <div className="screen-title">{currentScreen}</div>
      <div className="profile-icon" onClick={onProfileClick}>
        <Menu size={20} />
      </div>
    </nav>
  );
};

export default Navbar;