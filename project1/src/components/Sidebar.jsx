import { NavLink } from 'react-router-dom';
import { useMemo } from 'react';

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: '🏠' },
  { label: 'Clients', path: '/clients', icon: '👥' },
  { label: 'Projects', path: '/projects', icon: '📁' },
  { label: 'Tasks', path: '/tasks', icon: '✅' },
  { label: 'Invoices', path: '/invoices', icon: '💳' },
  { label: 'Reports', path: '/reports', icon: '📊' },
  { label: 'Settings', path: '/settings', icon: '⚙️' },
];

function Sidebar({ collapsed, onToggle }) {
  const userInitials = useMemo(() => 'JS', []);

  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <button className="sidebar-toggle" type="button" onClick={onToggle}>
          {collapsed ? '»' : '«'}
        </button>
        <div className="brand">
          <div className="brand-mark">A</div>
          {!collapsed && <div className="brand-text">Atlantis Co.</div>}
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="profile-summary">
          <div className="profile-avatar">{userInitials}</div>
          {!collapsed && (
            <div className="profile-meta">
              <strong>Jane Smith</strong>
              <span>Project Lead</span>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
