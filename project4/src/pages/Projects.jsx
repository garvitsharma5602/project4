import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FolderGit, Plus, Calendar, Clock, BarChart, X, Check, ArrowRight } from 'lucide-react';
import './Projects.css';

const Projects = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([
    { id: '101', name: 'Phoenix Redesign', client: 'Acme Corp', category: 'Web App', status: 'Ongoing', progress: 75, deadline: 'June 15, 2026', description: 'Redesigning the primary customer-facing portal and API integrations.' },
    { id: '102', name: 'Nova SaaS App', client: 'Starlight Inc', category: 'Mobile App', status: 'Review', progress: 90, deadline: 'June 05, 2026', description: 'Development of mobile client companion app with offline synchronization capabilities.' },
    { id: '103', name: 'Apex Database', client: 'Apex Ltd', category: 'Database', status: 'Planning', progress: 15, deadline: 'Aug 12, 2026', description: 'Architecting high-availability storage database nodes and replication pipelines.' },
    { id: '104', name: 'Zion Web Portal', client: 'Zenith Hub', category: 'E-Commerce', status: 'Completed', progress: 100, deadline: 'May 20, 2026', description: 'Creating headless e-commerce store utilizing Stripe and microservices.' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('All');
  
  // New Project Form State
  const [name, setName] = useState('');
  const [client, setClient] = useState('');
  const [category, setCategory] = useState('Web App');
  const [deadline, setDeadline] = useState('');
  const [description, setDescription] = useState('');

  const handleAddProject = (e) => {
    e.preventDefault();
    if (!name || !client || !deadline) {
      alert('Please fill out Name, Client, and Deadline!');
      return;
    }

    const newProj = {
      id: String(Date.now()),
      name,
      client,
      category,
      status: 'Planning',
      progress: 0,
      deadline,
      description: description || 'No description provided.'
    };

    setProjects([newProj, ...projects]);
    setIsModalOpen(false);

    // Reset Form
    setName('');
    setClient('');
    setCategory('Web App');
    setDeadline('');
    setDescription('');
  };

  const filteredProjects = categoryFilter === 'All' 
    ? projects 
    : projects.filter(p => p.category === categoryFilter);

  return (
    <div className="projects-container">
      {/* Filters Header */}
      <div className="projects-header-actions">
        <div className="category-filters">
          {['All', 'Web App', 'Mobile App', 'Database', 'E-Commerce'].map(cat => (
            <button
              key={cat}
              className={`cat-filter-btn ${categoryFilter === cat ? 'active' : ''}`}
              onClick={() => setCategoryFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={16} />
          <span>New Project</span>
        </button>
      </div>

      {/* Projects Cards Grid */}
      <div className="projects-cards-grid">
        {filteredProjects.map(proj => (
          <div key={proj.id} className="card project-card animate-fade-in">
            <div className="project-card-header">
              <div>
                <span className="badge badge-accent project-cat-tag">{proj.category}</span>
                <h3>{proj.name}</h3>
                <span className="project-client-name">Client: {proj.client}</span>
              </div>
              <span className={`badge ${
                proj.status === 'Completed' ? 'badge-success' :
                proj.status === 'Ongoing' ? 'badge-accent' :
                proj.status === 'Review' ? 'badge-warning' : 'badge-info'
              }`}>{proj.status}</span>
            </div>

            <p className="project-desc">{proj.description}</p>

            <div className="project-progress-section">
              <div className="progress-labels">
                <span className="progress-title">Completion</span>
                <span className="progress-pct">{proj.progress}%</span>
              </div>
              <div className="project-progress-bar-track">
                <div className="project-progress-bar-fill" style={{ width: `${proj.progress}%` }}></div>
              </div>
            </div>

            <div className="project-card-footer">
              <div className="project-deadline">
                <Calendar size={14} className="text-muted" />
                <span>Due {proj.deadline}</span>
              </div>
              <button 
                className="btn-icon view-details-arrow" 
                onClick={() => navigate(`/projects/${proj.id}`)}
                title="View Full Details"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Project Modal Popup */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content glass-card animate-fade-in">
            <div className="modal-header">
              <h3>Create New Project</h3>
              <button className="btn-icon modal-close" onClick={() => setIsModalOpen(false)}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAddProject} className="modal-form">
              <div className="form-group">
                <label className="form-label">Project Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. Phoenix Portal"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Client Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. Acme Corp"
                  value={client}
                  onChange={(e) => setClient(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Category</label>
                <select 
                  className="form-input"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="Web App">Web App</option>
                  <option value="Mobile App">Mobile App</option>
                  <option value="Database">Database</option>
                  <option value="E-Commerce">E-Commerce</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Deadline / Due Date</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. June 15, 2026"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea 
                  className="form-input" 
                  rows="3" 
                  placeholder="Describe the scope of the project..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                ></textarea>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  <span>Start Project</span>
                  <Check size={16} />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
