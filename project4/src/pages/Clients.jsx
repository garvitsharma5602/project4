import React, { useState } from 'react';
import { Search, Plus, Filter, Mail, Phone, Briefcase, DollarSign, X, Check } from 'lucide-react';
import './Clients.css';

const Clients = () => {
  const [clients, setClients] = useState([
    { id: 1, name: 'Acme Corp', contact: 'John Doe', email: 'john@acme.com', phone: '+1 (555) 123-4567', projects: 4, revenue: '$15,000', status: 'Active' },
    { id: 2, name: 'Starlight Inc', contact: 'Alice Smith', email: 'alice@starlight.com', phone: '+1 (555) 987-6543', projects: 2, revenue: '$8,500', status: 'Active' },
    { id: 3, name: 'Orion Labs', contact: 'Bob Johnson', email: 'bob@orion.com', phone: '+1 (555) 246-8135', projects: 0, revenue: '$0', status: 'Inactive' },
    { id: 4, name: 'Zenith Hub', contact: 'Chloe Vance', email: 'chloe@zenith.com', phone: '+1 (555) 369-1470', projects: 1, revenue: '$4,200', status: 'Active' },
    { id: 5, name: 'Velocity Media', contact: 'Ethan Hunt', email: 'ethan@velocity.io', phone: '+1 (555) 789-0123', projects: 3, revenue: '$12,900', status: 'Active' },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New Client Form State
  const [newClientName, setNewClientName] = useState('');
  const [newClientContact, setNewClientContact] = useState('');
  const [newClientEmail, setNewClientEmail] = useState('');
  const [newClientPhone, setNewClientPhone] = useState('');

  const handleAddClient = (e) => {
    e.preventDefault();
    if (!newClientName || !newClientContact || !newClientEmail) {
      alert('Please fill out Name, Contact person, and Email!');
      return;
    }

    const newClient = {
      id: Date.now(),
      name: newClientName,
      contact: newClientContact,
      email: newClientEmail,
      phone: newClientPhone || 'N/A',
      projects: 0,
      revenue: '$0',
      status: 'Active'
    };

    setClients([newClient, ...clients]);
    setIsModalOpen(false);

    // Reset fields
    setNewClientName('');
    setNewClientContact('');
    setNewClientEmail('');
    setNewClientPhone('');
  };

  const toggleClientStatus = (id) => {
    setClients(clients.map(c => 
      c.id === id ? { ...c, status: c.status === 'Active' ? 'Inactive' : 'Active' } : c
    ));
  };

  // Filter clients based on Search and Status Filter
  const filteredClients = clients.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.contact.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="clients-container">
      {/* Action Header */}
      <div className="clients-action-bar">
        <div className="search-and-filter">
          <div className="search-input-wrapper glass-card">
            <Search className="search-bar-icon" size={18} />
            <input 
              type="text" 
              placeholder="Search clients..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="filter-select-wrapper">
            <Filter size={16} className="filter-icon" />
            <select 
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value)}
              className="filter-select"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={16} />
          <span>Add Client</span>
        </button>
      </div>

      {/* Clients Card Grid */}
      <div className="clients-grid">
        {filteredClients.map(client => (
          <div key={client.id} className="card client-card animate-fade-in">
            <div className="client-card-header">
              <div>
                <h3>{client.name}</h3>
                <span className="client-contact-sub">Primary: {client.contact}</span>
              </div>
              <button 
                onClick={() => toggleClientStatus(client.id)}
                className={`badge ${client.status === 'Active' ? 'badge-success' : 'badge-danger'} status-toggle-btn`}
                title="Click to toggle status"
              >
                {client.status}
              </button>
            </div>

            <div className="client-card-body">
              <div className="client-detail-row">
                <Mail size={16} className="text-muted" />
                <span>{client.email}</span>
              </div>
              <div className="client-detail-row">
                <Phone size={16} className="text-muted" />
                <span>{client.phone}</span>
              </div>
            </div>

            <div className="client-card-footer">
              <div className="client-metric">
                <Briefcase size={16} className="accent-color" />
                <div>
                  <span className="metric-num">{client.projects}</span>
                  <span className="metric-lbl">Projects</span>
                </div>
              </div>
              <div className="client-metric">
                <DollarSign size={16} className="success-color" />
                <div>
                  <span className="metric-num">{client.revenue}</span>
                  <span className="metric-lbl">Revenue</span>
                </div>
              </div>
            </div>
          </div>
        ))}

        {filteredClients.length === 0 && (
          <div className="no-results card glass-card animate-fade-in">
            <p>No clients found matching the criteria.</p>
          </div>
        )}
      </div>

      {/* Add Client Dialog Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content glass-card animate-fade-in">
            <div className="modal-header">
              <h3>Create New Client</h3>
              <button className="btn-icon modal-close" onClick={() => setIsModalOpen(false)}>
                <X size={18} />
              </button>
            </div>
            
            <form onSubmit={handleAddClient} className="modal-form">
              <div className="form-group">
                <label className="form-label">Client / Company Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. Innovate Corp"
                  value={newClientName}
                  onChange={(e) => setNewClientName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Primary Contact Person</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. Jane Doe"
                  value={newClientContact}
                  onChange={(e) => setNewClientContact(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input 
                  type="email" 
                  className="form-input" 
                  placeholder="name@company.com"
                  value={newClientEmail}
                  onChange={(e) => setNewClientEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. +1 (555) 019-2834"
                  value={newClientPhone}
                  onChange={(e) => setNewClientPhone(e.target.value)}
                />
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  <span>Save Client</span>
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

export default Clients;
