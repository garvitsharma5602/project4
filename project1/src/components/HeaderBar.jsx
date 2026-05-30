import { useState } from 'react';
import { Link } from 'react-router-dom';

function HeaderBar({ title }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="app-header">
      <div className="header-left">
        <h1>{title}</h1>
      </div>
      <div className="header-right">
        <div className="search-wrapper">
          <span className="search-icon">🔍</span>
          <input type="search" placeholder="Search projects, clients..." />
        </div>
        <button className="icon-button" type="button" aria-label="Notifications">
          🔔
        </button>
        <div className="user-menu">
          <button className="user-button" type="button" onClick={() => setMenuOpen((open) => !open)}>
            <span className="avatar-small">JS</span>
            <span className="user-name">Jane</span>
            <span className="user-caret">▾</span>
          </button>
          {menuOpen && (
            <div className="user-dropdown">
              <Link to="/settings">Profile Settings</Link>
              <Link to="/login">Sign Out</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default HeaderBar;
