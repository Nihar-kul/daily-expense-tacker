import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SignupCredentials } from '../types';

interface SignupProps {
  onSignup: (credentials: SignupCredentials) => boolean;
  onSwitchToLogin: () => void;
}

const Signup: React.FC<SignupProps> = ({ onSignup, onSwitchToLogin }) => {
  const [credentials, setCredentials] = useState<SignupCredentials>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Validation
    if (credentials.password !== credentials.confirmPassword) {
      setError('Passwords do not match. Please try again.');
      return;
    }
    
    if (credentials.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    const success = onSignup(credentials);
    if (success) {
      navigate('/landing');
    } else {
      setError('Signup failed. Please try again.');
    }
    setIsLoading(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSwitchToLogin = () => {
    navigate('/login');
  };

  return (
    <div style={{
      minHeight: '100vh',
      width: '100vw',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '0',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        background: 'rgba(255,255,255,0.13)',
        border: '1.5px solid rgba(255,255,255,0.18)',
        borderRadius: '24px',
        boxShadow: '0 8px 32px 0 rgba(102, 126, 234, 0.18)',
        backdropFilter: 'blur(18px)',
        padding: '48px 36px',
        width: '100%',
        maxWidth: '400px',
        position: 'relative',
        zIndex: 1,
        color: 'white',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={{
            fontSize: '48px',
            marginBottom: '16px',
            color: '#b3baff',
            textShadow: '0 2px 10px rgba(0,0,0,0.2)'
          }}>
            🚀
          </div>
          <h1 style={{
            color: 'white',
            fontSize: '2rem',
            fontWeight: 800,
            marginBottom: '8px',
            textShadow: '0 2px 10px rgba(0,0,0,0.2)'
          }}>
            Join Us
          </h1>
          <p style={{
            color: '#b3baff',
            fontSize: '16px',
            margin: 0
          }}>
            Create your expense tracker account
          </p>
        </div>
        <form onSubmit={handleSubmit} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ flex: 1 }}>
              <label htmlFor="firstName" style={{
                display: 'block',
                marginBottom: '8px',
                color: '#b3baff',
                fontWeight: 600,
                fontSize: '14px'
              }}>
                First Name
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={credentials.firstName}
                onChange={handleInputChange}
                required
                style={{
                  width: '100%',
                  padding: '16px',
                  borderRadius: '12px',
                  border: '2px solid #b3baff',
                  fontSize: '16px',
                  background: 'rgba(255,255,255,0.18)',
                  color: 'white',
                  transition: 'all 0.3s ease',
                  boxSizing: 'border-box',
                  outline: 'none',
                  boxShadow: '0 2px 8px 0 rgba(102, 126, 234, 0.08)'
                }}
                placeholder="First name"
              />
            </div>
            <div style={{ flex: 1 }}>
              <label htmlFor="lastName" style={{
                display: 'block',
                marginBottom: '8px',
                color: '#b3baff',
                fontWeight: 600,
                fontSize: '14px'
              }}>
                Last Name
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={credentials.lastName}
                onChange={handleInputChange}
                required
                style={{
                  width: '100%',
                  padding: '16px',
                  borderRadius: '12px',
                  border: '2px solid #b3baff',
                  fontSize: '16px',
                  background: 'rgba(255,255,255,0.18)',
                  color: 'white',
                  transition: 'all 0.3s ease',
                  boxSizing: 'border-box',
                  outline: 'none',
                  boxShadow: '0 2px 8px 0 rgba(102, 126, 234, 0.08)'
                }}
                placeholder="Last name"
              />
            </div>
          </div>
          <div>
            <label htmlFor="email" style={{
              display: 'block',
              marginBottom: '8px',
              color: '#b3baff',
              fontWeight: 600,
              fontSize: '14px'
            }}>
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={credentials.email}
              onChange={handleInputChange}
              required
              style={{
                width: '100%',
                padding: '16px',
                borderRadius: '12px',
                border: '2px solid #b3baff',
                fontSize: '16px',
                background: 'rgba(255,255,255,0.18)',
                color: 'white',
                transition: 'all 0.3s ease',
                boxSizing: 'border-box',
                outline: 'none',
                boxShadow: '0 2px 8px 0 rgba(102, 126, 234, 0.08)'
              }}
              placeholder="Enter your email"
            />
          </div>
          <div>
            <label htmlFor="password" style={{
              display: 'block',
              marginBottom: '8px',
              color: '#b3baff',
              fontWeight: 600,
              fontSize: '14px'
            }}>
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={credentials.password}
              onChange={handleInputChange}
              required
              style={{
                width: '100%',
                padding: '16px',
                borderRadius: '12px',
                border: '2px solid #b3baff',
                fontSize: '16px',
                background: 'rgba(255,255,255,0.18)',
                color: 'white',
                transition: 'all 0.3s ease',
                boxSizing: 'border-box',
                outline: 'none',
                boxShadow: '0 2px 8px 0 rgba(102, 126, 234, 0.08)'
              }}
              placeholder="Create a password"
            />
          </div>
          <div>
            <label htmlFor="confirmPassword" style={{
              display: 'block',
              marginBottom: '8px',
              color: '#b3baff',
              fontWeight: 600,
              fontSize: '14px'
            }}>
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={credentials.confirmPassword}
              onChange={handleInputChange}
              required
              style={{
                width: '100%',
                padding: '16px',
                borderRadius: '12px',
                border: '2px solid #b3baff',
                fontSize: '16px',
                background: 'rgba(255,255,255,0.18)',
                color: 'white',
                transition: 'all 0.3s ease',
                boxSizing: 'border-box',
                outline: 'none',
                boxShadow: '0 2px 8px 0 rgba(102, 126, 234, 0.08)'
              }}
              placeholder="Confirm your password"
            />
          </div>
          {error && (
            <div style={{
              padding: '12px',
              borderRadius: '8px',
              backgroundColor: 'rgba(255, 107, 107, 0.15)',
              color: '#ff6b6b',
              fontSize: '14px',
              textAlign: 'center',
              border: '1.5px solid #ff6b6b'
            }}>
              {error}
            </div>
          )}
          <button
            type="submit"
            disabled={isLoading}
            style={{
              width: '100%',
              padding: '16px',
              borderRadius: '12px',
              border: 'none',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              fontSize: '16px',
              fontWeight: 600,
              cursor: isLoading ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              opacity: isLoading ? 0.7 : 1,
              transform: isLoading ? 'scale(0.98)' : 'scale(1)',
              boxShadow: '0 2px 8px 0 rgba(102, 126, 234, 0.10)'
            }}
          >
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>
        <div style={{
          marginTop: '24px',
          textAlign: 'center',
          color: '#b3baff',
          fontSize: '14px'
        }}>
          <p style={{ margin: 0, marginBottom: '8px' }}>
            Already have an account?
          </p>
          <button
            onClick={handleSwitchToLogin}
            style={{
              background: 'none',
              border: 'none',
              color: 'white',
              textDecoration: 'underline',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 600,
              transition: 'all 0.3s ease'
            }}
          >
            Sign in here
          </button>
        </div>
      </div>
    </div>
  );
};

export default Signup; 