import React, { useState } from 'react';
import { BarChart3, Download, FileSpreadsheet, FileText, Calendar, Filter, RefreshCw } from 'lucide-react';
import './Reports.css';

const Reports = () => {
  const [reportType, setReportType] = useState('revenue');
  const [isExporting, setIsExporting] = useState(false);

  // Dynamic Bar Chart datasets based on selected reportType
  const reportsData = {
    revenue: {
      title: 'Monthly Project Margins ($)',
      values: [12000, 15000, 18500, 22000, 16000, 27500, 31000],
      labels: ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'],
      color: 'var(--accent)',
      avg: '$20,300 / mo',
      total: '$142,000'
    },
    expenses: {
      title: 'Infrastructure & Operational Expenses ($)',
      values: [4000, 3500, 4800, 6000, 5200, 4100, 3800],
      labels: ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'],
      color: 'var(--danger)',
      avg: '$4,485 / mo',
      total: '$31,400'
    },
    hours: {
      title: 'Logged Billable Client Hours (h)',
      values: [140, 165, 180, 210, 150, 240, 265],
      labels: ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'],
      color: 'var(--info)',
      avg: '193 hrs / mo',
      total: '1,350 hrs'
    }
  };

  const currentReport = reportsData[reportType];

  const handleExport = (format) => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert(`Report exported successfully as ${format}!`);
    }, 1200);
  };

  // Find max value in dataset to scale SVG bar heights proportionally
  const maxValue = Math.max(...currentReport.values);

  return (
    <div className="reports-container">
      {/* Filters Header */}
      <div className="reports-header-actions">
        <div className="report-type-selector">
          <div className="filter-select-wrapper">
            <Filter size={16} className="filter-icon" />
            <select 
              value={reportType} 
              onChange={(e) => setReportType(e.target.value)}
              className="filter-select"
            >
              <option value="revenue">Revenue Report</option>
              <option value="expenses">Expenses Ledger</option>
              <option value="hours">Hours Logged</option>
            </select>
          </div>
        </div>

        <div className="export-actions">
          <button className="btn btn-secondary" onClick={() => handleExport('CSV')} disabled={isExporting}>
            <FileSpreadsheet size={16} />
            <span>Export CSV</span>
          </button>
          <button className="btn btn-primary" onClick={() => handleExport('PDF')} disabled={isExporting}>
            <Download size={16} />
            <span>Export PDF</span>
          </button>
        </div>
      </div>

      {/* Reports Summary Metrics */}
      <div className="metrics-grid">
        <div className="card report-metric-card">
          <h3>Report Segment</h3>
          <p className="large-stat-label" style={{ color: currentReport.color }}>
            {reportType === 'revenue' ? 'Gross Margins' : reportType === 'expenses' ? 'OpEx Ledger' : 'Billable Hours'}
          </p>
        </div>
        
        <div className="card report-metric-card">
          <h3>Total Sum</h3>
          <p className="large-stat">{currentReport.total}</p>
        </div>

        <div className="card report-metric-card">
          <h3>Monthly Average</h3>
          <p className="large-stat">{currentReport.avg}</p>
        </div>
      </div>

      {/* Bar Chart Analytics Card */}
      <div className="card bar-chart-card">
        <div className="chart-card-header">
          <div>
            <h3>{currentReport.title}</h3>
            <p>Audited performance statistics over the last 6 months</p>
          </div>
          <button className={`btn-icon ${isExporting ? 'spin-animation' : ''}`} onClick={() => handleExport('Refresh')} title="Refresh Report">
            <RefreshCw size={16} />
          </button>
        </div>

        <div className="bar-graph-wrapper">
          <div className="bar-chart-y-axis">
            <span>{Math.round(maxValue)}</span>
            <span>{Math.round(maxValue / 2)}</span>
            <span>0</span>
          </div>

          <div className="bar-chart-canvas">
            {currentReport.values.map((val, idx) => {
              // Calculate percentage height of bar based on max value (cap at 100)
              const heightPercent = maxValue > 0 ? (val / maxValue) * 100 : 0;
              return (
                <div key={idx} className="bar-column">
                  <div className="bar-track">
                    <div 
                      className="bar-fill" 
                      style={{ 
                        height: `${heightPercent}%`, 
                        backgroundColor: currentReport.color,
                        boxShadow: `0 0 10px ${currentReport.color}25`
                      }}
                    >
                      <span className="bar-tooltip-val">{val}</span>
                    </div>
                  </div>
                  <span className="bar-label">{currentReport.labels[idx]}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
