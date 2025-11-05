// src/components/configuration/ConfigurationPage.js
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Card, Button, FormGroup } from '../common/Layout';
import '../../styles/Configuration.css';

const ConfigurationPage = () => {
  const [configKey, setConfigKey] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { saveConfigKey, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (configKey.length < 100 || configKey.length > 1000) {
      setError('Configuration key must be between 100 and 1000 characters');
      return;
    }

    setLoading(true);
    
    try {
      const success = saveConfigKey(configKey);
      if (success) {
        navigate('/dashboard');
      } else {
        setError('Failed to save configuration key');
      }
    } catch (err) {
      setError('An error occurred while saving configuration');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyChange = (e) => {
    const value = e.target.value;
    setConfigKey(value);
    
    // Clear error when user starts typing
    if (error && value.length >= 100 && value.length <= 1000) {
      setError('');
    }
  };

  const isValid = configKey.length >= 100 && configKey.length <= 1000;

  return (
    <div className="config-container">
      <Card className="config-card">
        <div className="config-header">
          <h1>Configuration</h1>
          <Button variant="outline" onClick={signOut}>
            Sign Out
          </Button>
        </div>

        <p className="config-subtitle">
          Please enter your configuration key (between 100-1000 characters)
        </p>

        <form onSubmit={handleSubmit} className="config-form">
          <FormGroup error={error}>
            <textarea
              value={configKey}
              onChange={handleKeyChange}
              rows="6"
              className={`config-textarea ${error ? 'error' : ''}`}
              placeholder="Enter your configuration key here..."
            />
            <div className="char-count">
              {configKey.length}/1000 characters
              {!isValid && configKey.length > 0 && (
                <span className="char-warning">
                  {configKey.length < 100 
                    ? ` - ${100 - configKey.length} more characters needed`
                    : ' - Too many characters'
                  }
                </span>
              )}
            </div>
          </FormGroup>

          <Button 
            type="submit" 
            disabled={!isValid || loading}
            className="config-button"
          >
            {loading ? 'Saving...' : 'Save Configuration'}
          </Button>
        </form>
      </Card>
    </div>
  );
};

export default ConfigurationPage;