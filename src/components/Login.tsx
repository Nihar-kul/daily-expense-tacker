import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LoginCredentials } from '../types';

interface LoginProps {
  onLogin: (credentials: LoginCredentials) => boolean;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [credentials, setCredentials] = useState<LoginCredentials>({
    email: '',
    password: ''
  });
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!credentials.email || !credentials.password) {
      setError('Please fill in all fields.');
      return;
    }

    // Simple login - just navigate to home page
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500)); // Short loading for UX
    onLogin(credentials); // This will always succeed with current App.tsx logic
    navigate('/landing');
    setIsLoading(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSignupClick = () => {
    navigate('/signup');
  };

  return (
    <div style={{
      minHeight: '100vh',
      width: '100vw',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Animated Background Elements */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '10%',
        width: '200px',
        height: '200px',
        background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 6s ease-in-out infinite'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '20%',
        right: '15%',
        width: '150px',
        height: '150px',
        background: 'radial-gradient(circle, rgba(255, 255, 255, 0.08) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 8s ease-in-out infinite reverse'
      }} />
      
      {/* Signup Button */}
      <button
        onClick={handleSignupClick}
        style={{
          position: 'absolute',
          top: '32px',
          right: '40px',
          background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
          color: 'white',
          border: 'none',
          borderRadius: '12px',
          padding: '12px 28px',
          fontWeight: '700',
          fontSize: '16px',
          boxShadow: '0 4px 15px rgba(67, 233, 123, 0.3)',
          cursor: 'pointer',
          zIndex: 10,
          transition: 'all 0.3s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 6px 20px rgba(67, 233, 123, 0.4)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 4px 15px rgba(67, 233, 123, 0.3)';
        }}
      >
        Sign Up
      </button>

      {/* Main Login Card */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.15)',
        border: '1.5px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '28px',
        boxShadow: '0 8px 40px rgba(102, 126, 234, 0.25)',
        backdropFilter: 'blur(20px)',
        padding: '48px 40px',
        width: '100%',
        maxWidth: '420px',
        position: 'relative',
        zIndex: 5,
        color: 'white',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}>
        {/* Logo and Title */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{
            fontSize: '64px',
            marginBottom: '20px',
            color: '#b3baff',
            textShadow: '0 4px 15px rgba(179, 186, 255, 0.4)',
            filter: 'drop-shadow(0 2px 8px rgba(0, 0, 0, 0.1))'
          }}>
            💰
          </div>
          <h1 style={{
            color: 'white',
            fontSize: '2.5rem',
            fontWeight: '800',
            marginBottom: '12px',
            letterSpacing: '1px',
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.3)'
          }}>
            Welcome Back
          </h1>
          <p style={{
            color: '#b3baff',
            fontSize: '18px',
            margin: 0,
            fontWeight: '500',
            opacity: 0.9
          }}>
            Sign in to your expense tracker
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <label htmlFor="email" style={{
              display: 'block',
              marginBottom: '10px',
              color: '#b3baff',
              fontWeight: '600',
              fontSize: '16px',
              letterSpacing: '0.5px'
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
                padding: '18px 20px',
                borderRadius: '16px',
                border: '2px solid rgba(179, 186, 255, 0.3)',
                fontSize: '16px',
                background: 'rgba(255, 255, 255, 0.1)',
                color: 'white',
                transition: 'all 0.3s ease',
                boxSizing: 'border-box',
                outline: 'none',
                backdropFilter: 'blur(10px)',
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.1)'
              }}
              placeholder="Enter your email"
              onFocus={(e) => {
                e.target.style.border = '2px solid #667eea';
                e.target.style.boxShadow = '0 4px 20px rgba(102, 126, 234, 0.2)';
              }}
              onBlur={(e) => {
                e.target.style.border = '2px solid rgba(179, 186, 255, 0.3)';
                e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.1)';
              }}
            />
          </div>

          <div>
            <label htmlFor="password" style={{
              display: 'block',
              marginBottom: '10px',
              color: '#b3baff',
              fontWeight: '600',
              fontSize: '16px',
              letterSpacing: '0.5px'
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
                padding: '18px 20px',
                borderRadius: '16px',
                border: '2px solid rgba(179, 186, 255, 0.3)',
                fontSize: '16px',
                background: 'rgba(255, 255, 255, 0.1)',
                color: 'white',
                transition: 'all 0.3s ease',
                boxSizing: 'border-box',
                outline: 'none',
                backdropFilter: 'blur(10px)',
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.1)'
              }}
              placeholder="Enter your password"
              onFocus={(e) => {
                e.target.style.border = '2px solid #667eea';
                e.target.style.boxShadow = '0 4px 20px rgba(102, 126, 234, 0.2)';
              }}
              onBlur={(e) => {
                e.target.style.border = '2px solid rgba(179, 186, 255, 0.3)';
                e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.1)';
              }}
            />
          </div>

          {error && (
            <div style={{
              padding: '16px',
              borderRadius: '12px',
              background: 'rgba(255, 107, 107, 0.15)',
              color: '#ff6b6b',
              fontSize: '15px',
              textAlign: 'center',
              border: '1.5px solid rgba(255, 107, 107, 0.3)', 
              fontWeight: '600',
              backdropFilter: 'blur(10px)'  
            }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            style={{
              width: '100%',
              padding: '18px',
              borderRadius: '16px',
              border: 'none',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              fontSize: '18px',
              fontWeight: '700',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              marginTop: '8px',
              boxShadow: '0 4px 20px rgba(102, 126, 234, 0.3)',
              transition: 'all 0.3s ease',
              opacity: isLoading ? 0.7 : 1,
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseEnter={(e) => {
              if (!isLoading) {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 25px rgba(102, 126, 234, 0.4)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isLoading) {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(102, 126, 234, 0.3)';
              }
            }}
          >
            {isLoading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        {/* Demo Info */}
        <div style={{
          marginTop: '32px',
          textAlign: 'center',
          color: '#b3baff',
          fontSize: '15px',
          fontWeight: '500',
          opacity: 0.8,
          padding: '16px',
          borderRadius: '12px',
          background: 'rgba(179, 186, 255, 0.1)',
          border: '1px solid rgba(179, 186, 255, 0.2)'
        }}>
          💡 Demo: Enter any email and password to access the app
        </div>
      </div>

      {/* Responsive Design */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @media (max-width: 600px) {
          .login-card {
            padding: 32px 20px;
            max-width: 95vw;
          }
          .signup-btn {
            top: 16px;
            right: 12px;
            padding: 10px 16px;
            font-size: 14px;
          }
        }
      `}</style>
    </div>
  );
};

export default Login; 