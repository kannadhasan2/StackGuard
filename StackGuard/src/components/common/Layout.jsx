import React from 'react';
import '../../styles/Common.css';

const Layout = ({ children, className = '' }) => {
  return (
    <div className={`layout ${className}`}>
      {children}
    </div>
  );
};

export const Card = ({ children, className = '' }) => {
  return (
    <div className={`card ${className}`}>
      {children}
    </div>
  );
};

export const Button = ({ children, onClick, type = 'button', variant = 'primary', disabled = false, className = '' }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn btn-${variant} ${className}`}
    >
      {children}
    </button>
  );
};

export const FormGroup = ({ label, error, children, className = '' }) => {
  return (
    <div className={`form-group ${className}`}>
      {label && <label>{label}</label>}
      {children}
      {error && <span className="error-text">{error}</span>}
    </div>
  );
};

export default Layout;