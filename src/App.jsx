import React, { useState, useEffect } from 'react';
import './App.css';

// Components
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import BottomNav from './components/BottomNav';

// Screens
import Home from './screens/Home';
import Wallet from './screens/Wallet';
import Apps from './screens/Apps';
import TodoAlarm from './screens/TodoAlarm';
import News from './screens/News';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState('light');

  const screenTitles = {
    home: 'Dashboard',
    wallet: 'Wallet',
    apps: 'Ecosystem Apps',
    todo: 'To-Do & Alarms',
    news: 'Campus News'
  };

  // Theme persistence
  useEffect(() => {
    const savedTheme = localStorage.getItem('ring-theme');
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute('data-theme', savedTheme);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('ring-theme', newTheme);
  };

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return <Home />;
      case 'wallet':
        return <Wallet />;
      case 'apps':
        return <Apps />;
      case 'todo':
        return <TodoAlarm />;
      case 'news':
        return <News />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="app">
      <Navbar
        currentScreen={screenTitles[activeTab]}
        onProfileClick={() => setSidebarOpen(true)}
      />

      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        theme={theme}
        onThemeToggle={toggleTheme}
      />

      {renderScreen()}

      <BottomNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Theme Toggle Button */}

    </div>
  );
}

export default App;