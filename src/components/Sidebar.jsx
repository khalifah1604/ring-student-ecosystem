import React from 'react';
import { X, User, Settings, LogOut, Bell, Sun, Moon } from 'lucide-react';

const Sidebar = ({ isOpen, onClose, theme, onThemeToggle }) => {
  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'active' : ''}`} onClick={onClose}></div>
      <div className={`sidebar ${isOpen ? 'active' : ''}`}>
        <div className="sidebar-header">
          <X 
            size={24} 
            className="close-icon" 
            onClick={onClose}
            style={{ position: 'absolute', right: '1rem', top: '1rem', cursor: 'pointer' }}
          />
          <div className="profile-image">
            <User size={32} />
          </div>
          <h3>John Student</h3>
          <p>john.student@university.edu</p>
        </div>
        
        <div className="sidebar-links">
          <a href="#" className="sidebar-link" onClick={(e) => { e.preventDefault(); onClose(); }}>
            <User size={20} style={{ marginRight: '1rem' }} />
            Account Settings
          </a>
          <a href="#" className="sidebar-link" onClick={(e) => { e.preventDefault(); onClose(); }}>
            <Settings size={20} style={{ marginRight: '1rem' }} />
            App Settings
          </a>
          <div className="sidebar-link" onClick={onThemeToggle}>
            {theme === 'light' ? <Moon size={20} style={{ marginRight: '1rem' }} /> : <Sun size={20} style={{ marginRight: '1rem' }} />}
            {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </div>
          <a href="#" className="sidebar-link" onClick={(e) => { e.preventDefault(); onClose(); }}>
            <LogOut size={20} style={{ marginRight: '1rem' }} />
            Logout
          </a>
        </div>
        
        <div className="sidebar-footer">
          Ring — Student Ecosystem (Demo)
        </div>
      </div>
    </>
  );
};

export default Sidebar;