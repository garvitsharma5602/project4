import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  TrendingUp, 
  Users, 
  FolderGit, 
  CheckSquare, 
  ArrowUpRight, 
  ArrowDownRight,
  Plus,
  Calendar,
  Layers,
  ChevronRight
} from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [timeframe, setTimeframe] = useState('month');

  // Dynamic dashboard stats based on selected timeframe
  const statsData = {
    week: {
      revenue: '$14,240',
      revenueTrend: '+4.2%',
      revenuePositive: true,
      clients: '32',
      clientsTrend: '+2.1%',
      clientsPositive: true,
      projects: '12',
      projectsTrend: '0%',
      projectsPositive: true,
      tasks: '78%',
      tasksTrend: '-1.5%',
      tasksPositive: false,
      // SVG Chart path for Week
      chartPath: "M 0 120 Q 50 140 100 80 T 200 60 T 300 40 T 400 90 T 500 50 T 600 20 T 700 30 T 800 10"
    },
    month: {
      revenue: '$58,490',
      revenueTrend: '+12.5%',
      revenuePositive: true,
      clients: '36',
      clientsTrend: '+8.3%',
      clientsPositive: true,
      projects: '14',
      projectsTrend: '+15.2%',
      projectsPositive: true,
      tasks: '84%',
      tasksTrend: '+4.2%',
      tasksPositive: true,
      // SVG Chart path for Month
      chartPath: "M 0 110 Q 50 80 100 120 T 200 90 T 300 50 T 400 30 T 500 70 T 600 40 T 700 20 T 800 15"
    },
    year: {
      revenue: '$682,400',
      revenueTrend: '+28.4%',
      revenuePositive: true,
      clients: '48',
      clientsTrend: '+32.0%',
      clientsPositive: true,
      projects: '28',
      projectsTrend: '+42.5%',
      projectsPositive: true,
      tasks: '89%',
      tasksTrend: '+8.7%',
      tasksPositive: true,
      // SVG Chart path for Year
      chartPath: "M 0 130 Q 50 100 100 130 T 200 80 T 300 90 T 400 40 T 500 50 T 600 30 T 700 10 T 800 5"
    }
  };

  const currentStats = statsData[timeframe];

  const recentProjects = [
    { id: '101', name: 'Phoenix Redesign', client: 'Acme Corp', status: 'Ongoing', progress: 75, date: 'May 28, 2026' },
    { id: '102', name: 'Nova SaaS App', client: 'Starlight Inc', status: 'Review', progress: 90, date: 'May 29, 2026' },
    { id: '103', name: 'Apex Database', client: 'Apex Ltd', status: 'Planning', progress: 15, date: 'May 30, 2026' },
  ];

  const recentActivities = [
    { id: 1, user: 'Alex Rivera', action: 'completed task', target: 'Homepage Wireframes', time: '10m ago' },
    { id: 2, user: 'Sarah Jenkins', action: 'created project', target: 'Apex Database', time: '2h ago' },
    { id: 3, user: 'Marcus Vance', action: 'uploaded file', target: 'Brand Guidelines.pdf', time: '1d ago' },
  ];

  return (
    <div className="dashboard-container">
      {/* Welcome Banner */}
      <div className="dashboard-welcome">
        <div className="welcome-text">
          <h2>Welcome back, Sarah</h2>
          <p>Here is what is happening with your projects today.</p>
        </div>
        
        {/* Filters */}
        <div className="dashboard-filters">
          <div className="timeframe-selector">
            <button 
              className={`time-btn ${timeframe === 'week' ? 'active' : ''}`}
              onClick={() => setTimeframe('week')}
            >
              Week
            </button>
            <button 
              className={`time-btn ${timeframe === 'month' ? 'active' : ''}`}
              onClick={() => setTimeframe('month')}
            >
              Month
            </button>
            <button 
              className={`time-btn ${timeframe === 'year' ? 'active' : ''}`}
              onClick={() => setTimeframe('year')}
            >
              Year
            </button>
          </div>
          <button className="btn btn-primary" onClick={() => navigate('/projects')}>
            <Plus size={16} />
            <span>New Project</span>
          </button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="metrics-grid">
        {/* Revenue */}
        <div className="card metrics-card">
          <div className="metrics-header">
            <div className="icon-box accent-box">
              <TrendingUp size={20} />
            </div>
            <span className={`trend-indicator ${currentStats.revenuePositive ? 'positive' : 'negative'}`}>
              {currentStats.revenuePositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              {currentStats.revenueTrend}
            </span>
          </div>
          <div className="metrics-body">
            <h3>{currentStats.revenue}</h3>
            <p>Total Revenue</p>
          </div>
        </div>

        {/* Clients */}
        <div className="card metrics-card">
          <div className="metrics-header">
            <div className="icon-box info-box">
              <Users size={20} />
            </div>
            <span className={`trend-indicator ${currentStats.clientsPositive ? 'positive' : 'negative'}`}>
              {currentStats.clientsPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              {currentStats.clientsTrend}
            </span>
          </div>
          <div className="metrics-body">
            <h3>{currentStats.clients}</h3>
            <p>Active Clients</p>
          </div>
        </div>

        {/* Projects */}
        <div className="card metrics-card">
          <div className="metrics-header">
            <div className="icon-box success-box">
              <FolderGit size={20} />
            </div>
            <span className={`trend-indicator ${currentStats.projectsPositive ? 'positive' : 'negative'}`}>
              {currentStats.projectsPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              {currentStats.projectsTrend}
            </span>
          </div>
          <div className="metrics-body">
            <h3>{currentStats.projects}</h3>
            <p>Active Projects</p>
          </div>
        </div>

        {/* Tasks */}
        <div className="card metrics-card">
          <div className="metrics-header">
            <div className="icon-box warning-box">
              <CheckSquare size={20} />
            </div>
            <span className={`trend-indicator ${currentStats.tasksPositive ? 'positive' : 'negative'}`}>
              {currentStats.tasksPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              {currentStats.tasksTrend}
            </span>
          </div>
          <div className="metrics-body">
            <h3>{currentStats.tasks}</h3>
            <p>Tasks Completed</p>
          </div>
        </div>
      </div>

      {/* Analytics Graph Card */}
      <div className="card graph-card">
        <div className="graph-header">
          <div>
            <h3>Earnings Performance</h3>
            <p>Real-time analytics of project margins</p>
          </div>
          <div className="graph-legends">
            <span className="legend-item"><span className="legend-dot accent-dot"></span>Margin</span>
            <span className="legend-item"><span className="legend-dot secondary-dot"></span>Expenses</span>
          </div>
        </div>

        <div className="graph-svg-wrapper">
          <svg viewBox="0 0 800 160" className="chart-svg">
            <defs>
              <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.25"/>
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.00"/>
              </linearGradient>
            </defs>
            {/* Horizontal Gridlines */}
            <line x1="0" y1="30" x2="800" y2="30" stroke="var(--border-color)" strokeDasharray="4 4" />
            <line x1="0" y1="75" x2="800" y2="75" stroke="var(--border-color)" strokeDasharray="4 4" />
            <line x1="0" y1="120" x2="800" y2="120" stroke="var(--border-color)" strokeDasharray="4 4" />
            
            {/* Dynamic Graph Line Path */}
            <path 
              d={currentStats.chartPath} 
              fill="none" 
              stroke="var(--accent)" 
              strokeWidth="3.5" 
              strokeLinecap="round"
              className="chart-line-path"
            />
            {/* Area Path for Gradient Fill */}
            <path 
              d={`${currentStats.chartPath} L 800 160 L 0 160 Z`} 
              fill="url(#chartGradient)"
              className="chart-area-path"
            />
          </svg>
        </div>
      </div>

      {/* Double Column Grid: Recent Projects & Activity Feed */}
      <div className="dashboard-grid">
        {/* Projects Board Overview */}
        <div className="card table-card">
          <div className="table-header">
            <h3>Active Projects</h3>
            <button className="view-all-link" onClick={() => navigate('/projects')}>
              <span>View All</span>
              <ChevronRight size={16} />
            </button>
          </div>
          
          <div className="projects-table-wrapper">
            <table className="projects-table">
              <thead>
                <tr>
                  <th>Project Name</th>
                  <th>Client</th>
                  <th>Progress</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentProjects.map(proj => (
                  <tr key={proj.id} onClick={() => navigate(`/projects/${proj.id}`)} className="clickable-row">
                    <td>
                      <div className="project-table-title">
                        <FolderGit size={16} className="text-muted" />
                        <span>{proj.name}</span>
                      </div>
                    </td>
                    <td>{proj.client}</td>
                    <td>
                      <div className="table-progress-bar-wrapper">
                        <div className="table-progress-bar" style={{ width: `${proj.progress}%` }}></div>
                        <span className="progress-value">{proj.progress}%</span>
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${
                        proj.status === 'Ongoing' ? 'badge-accent' : 
                        proj.status === 'Review' ? 'badge-warning' : 'badge-info'
                      }`}>{proj.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="card activity-card">
          <div className="activity-header">
            <h3>Activity Feed</h3>
          </div>
          <div className="activity-list">
            {recentActivities.map(act => (
              <div key={act.id} className="activity-item">
                <div className="activity-icon">
                  <Layers size={16} />
                </div>
                <div className="activity-details">
                  <p>
                    <span className="activity-user">{act.user}</span> {act.action}{' '}
                    <span className="activity-target">{act.target}</span>
                  </p>
                  <span className="activity-time">{act.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
