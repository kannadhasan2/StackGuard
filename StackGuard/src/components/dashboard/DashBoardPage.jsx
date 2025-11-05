// src/components/dashboard/DashboardPage.js
import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Card, Button } from '../common/Layout';
import '../../styles/Dashboard1.css';

const DashboardPage = () => {
  const { signOut, configKey, currentUser } = useAuth();

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="header-content">
          <h1>Dashboard</h1>
          <div className="header-actions">
            <span className="user-email">Welcome, {currentUser?.email}</span>
            <Button variant="outline" onClick={signOut}>
              Sign Out
            </Button>
          </div>
        </div>
      </div>
      
      <div className="dashboard-content">
        <Card className="dashboard-card">
          <div className="dashboard-welcome">
            <h2>Dashboard Page</h2>
            <p>You have successfully authenticated and configured your application.</p>
          </div>
          
          <div className="config-info">
            <h3>Configuration Information</h3>
            <div className="info-grid">
              <div className="info-item">
                <label>Email:</label>
                <span>{currentUser?.email}</span>
              </div>
              <div className="info-item">
                <label>Key Length:</label>
                <span>{configKey.length} characters</span>
              </div>
              <div className="info-item">
                <label>Status:</label>
                <span className="status-badge">Active</span>
              </div>
            </div>
          </div>

          <div className="config-preview">
            <h4>Configuration Key Preview</h4>
            <div className="key-preview">
              {configKey.substring(0, 100)}...
            </div>
            <p className="key-note">
              Full key stored securely. Showing first 100 characters for preview.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;