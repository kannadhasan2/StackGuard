import  react,{ useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Card, Button } from '../common/Layout';
import SignInForm from './SignInForm';
import SignUpForm from './SignUpForm';
import '../../styles/Auth.css';

const AuthPage = () => {
  const [isSignIn, setIsSignIn] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();

  const toggleMode = () => {
    setIsSignIn(!isSignIn);
    setError('');
  };

  const handleSignIn = async (formData) => {
    setLoading(true);
    setError('');
    
    try {
      const success = signIn(formData.email, formData.password);
      if (success) {
        navigate('/configuration');
      } else {
        setError('Invalid email or password');
      }
    } catch (err) {
      setError('An error occurred during sign in');
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (formData) => {
    setLoading(true);
    setError('');
    
    try {
      const success = signUp(formData.email, formData.password, formData.confirmPassword);
      if (success) {
        navigate('/configuration');
      } else {
        setError('Failed to create account. Please try again.');
      }
    } catch (err) {
      setError('An error occurred during sign up');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='auth-main-container'> 
      <div className='signup-image'>

      </div>
    <div className="auth-container">
      <Card className="auth-card">
        <div className="auth-header">
          <h1>{isSignIn ? 'Sign In' : 'Sign Up'}</h1>
          <p className="auth-subtitle">
            {isSignIn 
              ? 'Welcome back! Please sign in to your account.' 
              : 'Create a new account to get started.'}
          </p>
        </div>

        {error && <div className="error-message">{error}</div>}

        {isSignIn ? (
          <SignInForm onSubmit={handleSignIn} loading={loading} />
        ) : (
          <SignUpForm onSubmit={handleSignUp} loading={loading} />
        )}

        <div className="auth-toggle">
          <p>
            {isSignIn ? "Don't have an account? " : "Already have an account? "}
            <Button variant="link" onClick={toggleMode}>
              {isSignIn ? 'Sign Up' : 'Sign In'}
            </Button>
          </p>
        </div>
      </Card>
    </div>
  </div>
  );
};

export default AuthPage;