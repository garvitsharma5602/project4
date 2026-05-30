import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  FolderGit, 
  CheckSquare, 
  FileSpreadsheet, 
  BarChart3, 
  Settings, 
  ChevronLeft, 
  ChevronRight, 
  LogOut,
  Hexagon
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ collapsed, setCollapsed }) => {
  const navigate = useNavigate();

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/clients', label: 'Clients', icon: Users },
    { path: '/projects', label: 'Projects', icon: FolderGit },
    { path: '/tasks', label: 'Tasks', icon: CheckSquare },
    { path: '/invoices', label: 'Invoices', icon: FileSpreadsheet },
    { path: '/reports', label: 'Reports', icon: BarChart3 },
    { path: '/settings', label: 'Settings', icon: Settings },
  ];

  const handleLogout = () => {
    // Clear mock auth if any and navigate to login
    navigate('/login');
  };

  return (
    <aside className={`sidebar-container ${collapsed ? 'collapsed' : ''}`}>
      {/* Brand Header */}
      <div className="sidebar-header">
        <div className="brand-logo">
          <Hexagon className="logo-icon" size={28} />
          {!collapsed && <span className="brand-name">APEX</span>}
        </div>
        <button 
          className="sidebar-toggle-btn" 
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Navigation Menu */}
      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              title={collapsed ? item.label : undefined}
            >
              <Icon className="link-icon" size={20} />
              {!collapsed && <span className="link-label">{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* User Section at Bottom */}
      <div className="sidebar-footer">
        <div className="sidebar-user" onClick={() => navigate('/settings')} title="View Profile">
          <div className="avatar-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop" 
              alt="User Avatar" 
              className="user-avatar"
            />
            <span className="user-status-dot online"></span>
          </div>
          {!collapsed && (
            <div className="user-details animate-fade-in">
              <span className="user-name">Sarah Jenkins</span>
              <span className="user-role">Project Manager</span>
            </div>
          )}
        </div>
        
        {!collapsed ? (
          <button className="logout-btn" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        ) : (
          <button className="logout-btn-collapsed" onClick={handleLogout} title="Logout">
            <LogOut size={18} />
          </button>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
