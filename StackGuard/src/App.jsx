import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ConfigurationPage from './components/configuration/ConfigurationPage';
import AuthPage from './components/auth/AuthPage';
import DashboardPage from './components/dashboard/DashBoardPage';
import ProtectedRoute from './components/common/ProtectedRoute';
import ConfigProtectedRoute from './components/common/ConfigProtectedRoute';
import './styles/Common.css';


function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<AuthPage />} />
            <Route path="/configuration" 
              element={
                <ProtectedRoute>
                  <ConfigurationPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/dashboard" 
              element={
                <ConfigProtectedRoute>
                  <DashboardPage />
                </ConfigProtectedRoute>
              } 
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;