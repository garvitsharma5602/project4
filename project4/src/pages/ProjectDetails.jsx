import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, FileText, UserCheck, Play, CheckCircle2, AlertCircle } from 'lucide-react';
import './ProjectDetails.css';

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock initial data bank for projects
  const projectsData = {
    '101': {
      id: '101',
      name: 'Phoenix Redesign',
      client: 'Acme Corp',
      category: 'Web App',
      deadline: 'June 15, 2026',
      description: 'Redesigning the primary customer-facing portal and API integrations to improve throughput and UX. Modernizing the legacy monolithic frontend into an SPA.',
      team: ['Sarah Jenkins (Lead)', 'Alex Rivera (Dev)', 'Marcus Vance (Designer)'],
      initialMilestones: [
        { id: 1, label: 'Client Kickoff & Requirements', done: true },
        { id: 2, label: 'Sitemap & Wireframe Drafts', done: true },
        { id: 3, label: 'UI/UX Design Mockups approval', done: true },
        { id: 4, label: 'React Frontend Implementation', done: false },
        { id: 5, label: 'API Endpoints Integration', done: false },
        { id: 6, label: 'Beta Testing & Deployment', done: false },
      ]
    },
    '102': {
      id: '102',
      name: 'Nova SaaS App',
      client: 'Starlight Inc',
      category: 'Mobile App',
      deadline: 'June 05, 2026',
      description: 'Development of mobile client companion app with offline synchronization capabilities. Targeting both iOS and Android deployment via React Native.',
      team: ['Sarah Jenkins (Lead)', 'Alex Rivera (Dev)'],
      initialMilestones: [
        { id: 1, label: 'UI Guidelines Setup', done: true },
        { id: 2, label: 'Local SQLite Architecture', done: true },
        { id: 3, label: 'Authentication Module', done: true },
        { id: 4, label: 'Offline Sync Pipeline', done: true },
        { id: 5, label: 'App Store Submission Refinements', done: false },
      ]
    },
    '103': {
      id: '103',
      name: 'Apex Database',
      client: 'Apex Ltd',
      category: 'Database',
      deadline: 'Aug 12, 2026',
      description: 'Architecting high-availability storage database nodes, migration protocols, and replication pipelines. Tuning performance indexers.',
      team: ['Marcus Vance (Architect)', 'Sarah Jenkins (Lead)'],
      initialMilestones: [
        { id: 1, label: 'Schema Architecture Layout', done: true },
        { id: 2, label: 'Load Balancer Cluster Setup', done: false },
        { id: 3, label: 'Replication Failover Scripting', done: false },
        { id: 4, label: 'Performance Benchmark Audit', done: false },
      ]
    },
    '104': {
      id: '104',
      name: 'Zion Web Portal',
      client: 'Zenith Hub',
      category: 'E-Commerce',
      deadline: 'May 20, 2026',
      description: 'Creating headless e-commerce store utilizing Stripe and microservices backend API wrappers. Integrates analytics triggers.',
      team: ['Marcus Vance (Dev)', 'Alex Rivera (Dev)'],
      initialMilestones: [
        { id: 1, label: 'Checkout flow prototype', done: true },
        { id: 2, label: 'Stripe webhook listener', done: true },
        { id: 3, label: 'Product catalog sync API', done: true },
        { id: 4, label: 'Deployment & Sanity checks', done: true },
      ]
    }
  };

  // Find project or fallback
  const project = projectsData[id] || {
    id: id || '0',
    name: 'Dynamic Custom Project',
    client: 'Internal Staff',
    category: 'System Task',
    deadline: 'July 01, 2026',
    description: 'Custom initialized project view referencing system dynamic variables.',
    team: ['Sarah Jenkins (Lead)'],
    initialMilestones: [
      { id: 1, label: 'Scaffolding & Init', done: true },
      { id: 2, label: 'Requirements checklist', done: false },
    ]
  };

  const [milestones, setMilestones] = useState(project.initialMilestones);
  const [progress, setProgress] = useState(0);

  // Sync state when ID changes
  useEffect(() => {
    setMilestones(project.initialMilestones);
  }, [id]);

  // Dynamically calculate progress based on checked milestones
  useEffect(() => {
    if (milestones.length === 0) {
      setProgress(0);
      return;
    }
    const completedCount = milestones.filter(m => m.done).length;
    const computedPercentage = Math.round((completedCount / milestones.length) * 100);
    setProgress(computedPercentage);
  }, [milestones]);

  const toggleMilestone = (milestoneId) => {
    setMilestones(prev => prev.map(m => 
      m.id === milestoneId ? { ...m, done: !m.done } : m
    ));
  };

  // Determine Project Status dynamically based on progress
  const getStatusText = () => {
    if (progress === 100) return 'Completed';
    if (progress >= 80) return 'Review';
    if (progress > 0) return 'Ongoing';
    return 'Planning';
  };

  const status = getStatusText();

  return (
    <div className="project-details-container">
      {/* Navigation and Actions Bar */}
      <div className="details-action-bar">
        <button className="btn btn-secondary back-btn" onClick={() => navigate('/projects')}>
          <ArrowLeft size={16} />
          <span>Back to Projects</span>
        </button>
        <span className="project-id-badge">ID: #{project.id}</span>
      </div>

      <div className="details-layout-grid animate-fade-in">
        {/* Main Details Panel */}
        <div className="details-main-panel card">
          <div className="details-header-section">
            <span className="badge badge-accent category-tag">{project.category}</span>
            <h2>{project.name}</h2>
            <p className="details-client">Client Partner: <strong>{project.client}</strong></p>
          </div>

          <div className="details-divider"></div>

          <div className="details-section">
            <h3>Project Description</h3>
            <p className="details-description-text">{project.description}</p>
          </div>

          <div className="details-divider"></div>

          {/* Interactive milestones checklist */}
          <div className="details-section">
            <div className="milestones-header">
              <h3>Project Milestones</h3>
              <span className="milestones-counter">{milestones.filter(m => m.done).length}/{milestones.length} Done</span>
            </div>
            
            <div className="milestones-list">
              {milestones.map(m => (
                <label key={m.id} className={`milestone-item-label ${m.done ? 'checked' : ''}`}>
                  <input 
                    type="checkbox" 
                    checked={m.done} 
                    onChange={() => toggleMilestone(m.id)}
                    className="milestone-checkbox"
                  />
                  <div className="checkbox-visual">
                    {m.done && <CheckCircle2 size={18} className="success-icon" />}
                  </div>
                  <span className="milestone-text">{m.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Info Panel */}
        <div className="details-side-panel">
          {/* Progress Tracker Card */}
          <div className="card status-progress-card">
            <h3>Status Tracker</h3>
            <div className="radial-progress-wrapper">
              {/* Custom SVG Radial Progress */}
              <svg className="radial-progress-svg" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="50" className="radial-track" />
                <circle 
                  cx="60" 
                  cy="60" 
                  r="50" 
                  className="radial-fill" 
                  style={{
                    strokeDasharray: `${2 * Math.PI * 50}`,
                    strokeDasharray: 314,
                    strokeDashoffset: 314 - (314 * progress) / 100
                  }}
                />
                <text x="60" y="65" textAnchor="middle" className="radial-text">{progress}%</text>
              </svg>
            </div>
            
            <div className="status-badge-wrapper">
              <span className={`badge ${
                status === 'Completed' ? 'badge-success' :
                status === 'Ongoing' ? 'badge-accent' :
                status === 'Review' ? 'badge-warning' : 'badge-info'
              } status-badge`}>
                {status}
              </span>
            </div>
          </div>

          {/* Project Details Sidebar Info */}
          <div className="card side-info-card">
            <div className="side-info-row">
              <Calendar size={18} className="text-muted" />
              <div>
                <span className="side-lbl">Target Deadline</span>
                <span className="side-val">{project.deadline}</span>
              </div>
            </div>
            
            <div className="details-divider"></div>
            
            <div className="side-info-row">
              <UserCheck size={18} className="text-muted" />
              <div>
                <span className="side-lbl">Project Team</span>
                <div className="team-names">
                  {project.team.map((t, idx) => (
                    <span key={idx} className="team-member-name">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
