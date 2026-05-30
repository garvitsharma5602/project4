import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  Bell, 
  Search, 
  ChevronDown, 
  User, 
  Settings as SettingsIcon, 
  LogOut, 
  Sun, 
  Moon,
  MessageSquare,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import './Header.css';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Dropdown States
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Refs for closing on outside click
  const notifRef = useRef(null);
  const userMenuRef = useRef(null);

  // Static mock notifications
  const notifications = [
    { id: 1, type: 'task', text: 'New task assigned: "Update Client Pitch"', time: '5m ago', icon: CheckCircle, iconColor: 'var(--success)' },
    { id: 2, type: 'message', text: 'Alex sent you a message in Apex chat', time: '1h ago', icon: MessageSquare, iconColor: 'var(--accent)' },
    { id: 3, type: 'alert', text: 'Invoice #1049 is overdue by 3 days', time: '4h ago', icon: AlertCircle, iconColor: 'var(--danger)' },
  ];

  // Sync theme attribute on documentElement
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Close dropdowns on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Compute Page Title based on route
  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/dashboard') return 'Overview';
    if (path === '/clients') return 'Client Directory';
    if (path === '/projects') return 'Project Board';
    if (path.startsWith('/projects/')) {
      const id = path.split('/')[2];
      return `Project Details #${id}`;
    }
    if (path === '/tasks') return 'Task Manager';
    if (path === '/invoices') return 'Invoices & Billing';
    if (path === '/reports') return 'Performance Analytics';
    if (path === '/settings') return 'Platform Settings';
    return 'Portal';
  };

  const handleLogout = () => {
    setShowUserMenu(false);
    navigate('/login');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Redirect or handle search query
      console.log('Searching for:', searchQuery);
      alert(`Search trigger: "${searchQuery}"`);
    }
  };

  return (
    <header className="header-container glass-card">
      {/* Title / Breadcrumbs */}
      <div className="header-title-section">
        <h1 className="header-page-title">{getPageTitle()}</h1>
        <span className="header-breadcrumb">Pages &gt; {getPageTitle()}</span>
      </div>

      {/* Utilities */}
      <div className="header-actions">
        {/* Search */}
        <form onSubmit={handleSearchSubmit} className="header-search-form">
          <Search className="search-icon" size={18} />
          <input 
            type="text" 
            placeholder="Search anything..." 
            className="search-input" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>

        {/* Theme Toggle */}
        <button 
          className="btn-icon theme-toggle-btn" 
          onClick={toggleTheme}
          title={`Toggle to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        {/* Notifications */}
        <div className="dropdown-wrapper" ref={notifRef}>
          <button 
            className={`btn-icon notification-bell ${showNotifications ? 'active' : ''}`}
            onClick={() => setShowNotifications(!showNotifications)}
            title="Notifications"
          >
            <Bell size={18} />
            <span className="bell-badge"></span>
          </button>
          
          {showNotifications && (
            <div className="dropdown-menu notifications-dropdown animate-fade-in glass-card">
              <div className="dropdown-header">
                <h3>Notifications</h3>
                <span className="badge badge-accent">3 New</span>
              </div>
              <div className="dropdown-divider"></div>
              <div className="notif-list">
                {notifications.map((n) => {
                  const Icon = n.icon;
                  return (
                    <div key={n.id} className="notif-item">
                      <div className="notif-icon-wrapper" style={{ backgroundColor: n.iconColor + '15', color: n.iconColor }}>
                        <Icon size={16} />
                      </div>
                      <div className="notif-details">
                        <p className="notif-text">{n.text}</p>
                        <span className="notif-time">{n.time}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="dropdown-divider"></div>
              <button className="view-all-btn">Mark all as read</button>
            </div>
          )}
        </div>

        {/* User Dropdown */}
        <div className="dropdown-wrapper" ref={userMenuRef}>
          <button 
            className="user-profile-trigger" 
            onClick={() => setShowUserMenu(!showUserMenu)}
          >
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop" 
              alt="User" 
              className="header-user-avatar"
            />
            <div className="user-info-text desktop-only">
              <span className="user-name">Sarah Jenkins</span>
              <ChevronDown size={14} className={`chevron-icon ${showUserMenu ? 'rotate' : ''}`} />
            </div>
          </button>

          {showUserMenu && (
            <div className="dropdown-menu user-dropdown animate-fade-in glass-card">
              <div className="user-dropdown-profile">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop" 
                  alt="User" 
                />
                <div>
                  <h4>Sarah Jenkins</h4>
                  <p>sarah.j@apex.com</p>
                </div>
              </div>
              <div className="dropdown-divider"></div>
              <button className="dropdown-item" onClick={() => { setShowUserMenu(false); navigate('/settings'); }}>
                <User size={16} />
                <span>My Profile</span>
              </button>
              <button className="dropdown-item" onClick={() => { setShowUserMenu(false); navigate('/settings'); }}>
                <SettingsIcon size={16} />
                <span>Settings</span>
              </button>
              <div className="dropdown-divider"></div>
              <button className="dropdown-item logout" onClick={handleLogout}>
                <LogOut size={16} />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
