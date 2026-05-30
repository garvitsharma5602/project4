import React, { useState } from 'react';
import { FileText, Search, Download, Plus, Filter, X, Check, FileSpreadsheet } from 'lucide-react';
import './Invoices.css';

const Invoices = () => {
  const [invoices, setInvoices] = useState([
    { id: 'INV-2026-001', client: 'Acme Corp', project: 'Phoenix Redesign', amount: '$4,500.00', date: 'May 10, 2026', status: 'Paid' },
    { id: 'INV-2026-002', client: 'Starlight Inc', project: 'Nova SaaS App', amount: '$3,200.00', date: 'May 15, 2026', status: 'Paid' },
    { id: 'INV-2026-003', client: 'Apex Ltd', project: 'Apex Database', amount: '$2,800.00', date: 'June 05, 2026', status: 'Unpaid' },
    { id: 'INV-2026-049', client: 'Acme Corp', project: 'Phoenix Redesign', amount: '$6,000.00', date: 'May 27, 2026', status: 'Overdue' },
    { id: 'INV-2026-050', client: 'Zenith Hub', project: 'Zion Web Portal', amount: '$4,200.00', date: 'May 20, 2026', status: 'Paid' },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [downloadingId, setDownloadingId] = useState(null);

  // New Invoice Form State
  const [client, setClient] = useState('');
  const [project, setProject] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');
  const [status, setStatus] = useState('Unpaid');

  const handleCreateInvoice = (e) => {
    e.preventDefault();
    if (!client || !project || !amount || !date) {
      alert('Please fill in all invoice details!');
      return;
    }

    const newInvoice = {
      id: `INV-2026-${Math.floor(100 + Math.random() * 900)}`,
      client,
      project,
      amount: `$${parseFloat(amount).toFixed(2)}`,
      date,
      status
    };

    setInvoices([newInvoice, ...invoices]);
    setIsModalOpen(false);

    // Reset Form
    setClient('');
    setProject('');
    setAmount('');
    setDate('');
    setStatus('Unpaid');
  };

  const triggerDownload = (id) => {
    setDownloadingId(id);
    // Simulate Download PDF Generation
    setTimeout(() => {
      setDownloadingId(null);
      alert(`Receipt ${id} downloaded successfully!`);
    }, 1500);
  };

  const filteredInvoices = invoices.filter(inv => {
    const matchesSearch = inv.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          inv.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          inv.project.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || inv.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="invoices-container">
      {/* Search and Action bars */}
      <div className="invoices-action-bar">
        <div className="search-and-filter">
          <div className="search-input-wrapper glass-card">
            <Search className="search-bar-icon" size={18} />
            <input 
              type="text" 
              placeholder="Search invoices (ID, Client, Project)..." 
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
              <option value="All">All Invoices</option>
              <option value="Paid">Paid</option>
              <option value="Unpaid">Unpaid</option>
              <option value="Overdue">Overdue</option>
            </select>
          </div>
        </div>

        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={16} />
          <span>New Invoice</span>
        </button>
      </div>

      {/* Invoices Table Card */}
      <div className="card table-card animate-fade-in">
        <div className="table-header">
          <h3>Invoicing Ledger</h3>
          <span className="badge badge-accent">{filteredInvoices.length} invoices found</span>
        </div>

        <div className="invoices-table-wrapper">
          <table className="invoices-table">
            <thead>
              <tr>
                <th>Invoice ID</th>
                <th>Client Partner</th>
                <th>Project Scope</th>
                <th>Date Issued</th>
                <th>Total Value</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredInvoices.map(inv => (
                <tr key={inv.id}>
                  <td>
                    <div className="invoice-id-cell">
                      <FileText size={16} className="text-muted" />
                      <span>{inv.id}</span>
                    </div>
                  </td>
                  <td className="font-semibold">{inv.client}</td>
                  <td>{inv.project}</td>
                  <td>{inv.date}</td>
                  <td className="amount-cell">{inv.amount}</td>
                  <td>
                    <span className={`badge ${
                      inv.status === 'Paid' ? 'badge-success' :
                      inv.status === 'Overdue' ? 'badge-danger' : 'badge-warning'
                    }`}>{inv.status}</span>
                  </td>
                  <td>
                    <button 
                      className={`btn btn-secondary btn-sm download-btn ${downloadingId === inv.id ? 'downloading' : ''}`}
                      onClick={() => triggerDownload(inv.id)}
                      disabled={downloadingId !== null}
                      title="Download PDF Invoice"
                    >
                      {downloadingId === inv.id ? (
                        <div className="spinner-small"></div>
                      ) : (
                        <>
                          <Download size={14} />
                          <span className="desktop-only">Receipt</span>
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              ))}

              {filteredInvoices.length === 0 && (
                <tr>
                  <td colSpan="7" className="no-table-results">
                    No matching invoices found in ledger.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Invoice Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content glass-card animate-fade-in">
            <div className="modal-header">
              <h3>Issue New Invoice</h3>
              <button className="btn-icon modal-close" onClick={() => setIsModalOpen(false)}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateInvoice} className="modal-form">
              <div className="form-group">
                <label className="form-label">Client Partner</label>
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
                <label className="form-label">Project Scope</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. Phoenix Portal Redesign"
                  value={project}
                  onChange={(e) => setProject(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Invoice Value ($)</label>
                <input 
                  type="number" 
                  className="form-input" 
                  placeholder="e.g. 4500.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Issue Date</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. May 30, 2026"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Status</label>
                <select 
                  className="form-input"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="Paid">Paid</option>
                  <option value="Unpaid">Unpaid</option>
                  <option value="Overdue">Overdue</option>
                </select>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  <span>Issue Invoice</span>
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

export default Invoices;
