import React, { useState, useEffect } from 'react';
import { User, Bell, Shield, Palette, Save, Check } from 'lucide-react';
import './Settings.css';

const Settings = () => {
  // Profile settings state
  const [name, setName] = useState('Sarah Jenkins');
  const [email, setEmail] = useState('sarah.j@apex.com');
  const [role, setRole] = useState('Project Manager');

  // Preferences
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [pushNotifs, setPushNotifs] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);
  const [themeMode, setThemeMode] = useState(localStorage.getItem('theme') || 'light');

  // Status
  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Sync theme changes with system variable
  const handleThemeChange = (newTheme) => {
    setThemeMode(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    // Trigger standard custom event to notify Header if necessary,
    // though the document attribute change alone handles CSS variables immediately!
  };

  const handleSaveChanges = (e) => {
    e.preventDefault();
    setIsSaving(true);
    setSavedSuccess(false);

    // Simulate API updates saving
    setTimeout(() => {
      setIsSaving(false);
      setSavedSuccess(true);
      
      // Hide success notification after 3 seconds
      setTimeout(() => setSavedSuccess(false), 3000);
    }, 1200);
  };

  return (
    <div className="settings-container animate-fade-in">
      <div className="settings-grid">
        {/* Profile Card details */}
        <div className="card settings-card text-left">
          <div className="card-section-title">
            <User size={20} className="accent-color" />
            <h3>Public Profile Details</h3>
          </div>
          <div className="details-divider"></div>
          
          <form className="settings-form" onSubmit={handleSaveChanges}>
            <div className="form-group">
              <label className="form-label">Full Account Name</label>
              <input 
                type="text" 
                className="form-input" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                required 
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input 
                type="email" 
                className="form-input" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Corporate Title</label>
              <input 
                type="text" 
                className="form-input" 
                value={role} 
                onChange={(e) => setRole(e.target.value)} 
                required 
              />
            </div>

            <button type="submit" className="btn btn-primary save-btn" disabled={isSaving}>
              {isSaving ? (
                <div className="spinner-small"></div>
              ) : savedSuccess ? (
                <>
                  <Check size={16} />
                  <span>Changes Saved</span>
                </>
              ) : (
                <>
                  <Save size={16} />
                  <span>Save Configuration</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Configurations preferences */}
        <div className="settings-side-grid">
          {/* Theme Display settings */}
          <div className="card settings-card text-left">
            <div className="card-section-title">
              <Palette size={20} className="info-color" />
              <h3>System Appearance</h3>
            </div>
            <div className="details-divider"></div>
            
            <div className="theme-toggle-selections">
              <button 
                className={`theme-select-btn ${themeMode === 'light' ? 'active' : ''}`}
                onClick={() => handleThemeChange('light')}
              >
                <div className="theme-preview-box light-preview"></div>
                <span>Light Mode</span>
              </button>
              
              <button 
                className={`theme-select-btn ${themeMode === 'dark' ? 'active' : ''}`}
                onClick={() => handleThemeChange('dark')}
              >
                <div className="theme-preview-box dark-preview"></div>
                <span>Dark Mode</span>
              </button>
            </div>
          </div>

          {/* Email Alerts settings */}
          <div className="card settings-card text-left">
            <div className="card-section-title">
              <Bell size={20} className="warning-color" />
              <h3>Alert Preferences</h3>
            </div>
            <div className="details-divider"></div>

            <div className="preferences-checkbox-list">
              <label className="preference-checkbox-label">
                <input 
                  type="checkbox" 
                  checked={emailAlerts}
                  onChange={(e) => setEmailAlerts(e.target.checked)}
                />
                <span className="pref-title">Email Notifications</span>
                <span className="pref-description">Receive daily invoice ledgers alerts.</span>
              </label>

              <label className="preference-checkbox-label">
                <input 
                  type="checkbox" 
                  checked={pushNotifs}
                  onChange={(e) => setPushNotifs(e.target.checked)}
                />
                <span className="pref-title">System Push Badging</span>
                <span className="pref-description">Show banner alerts for assigned tasks.</span>
              </label>

              <label className="preference-checkbox-label">
                <input 
                  type="checkbox" 
                  checked={weeklyDigest}
                  onChange={(e) => setWeeklyDigest(e.target.checked)}
                />
                <span className="pref-title">Weekly Digest Summaries</span>
                <span className="pref-description">Email weekly client activities analytics.</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {savedSuccess && (
        <div className="toast-notification animate-fade-in">
          <Check size={16} className="success-icon" />
          <span>Application configurations successfully updated.</span>
        </div>
      )}
    </div>
  );
};

export default Settings;
