import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Signup from './components/Signup';
import Landing from './components/Landing';
import ExpenseInput from './components/ExpenseInput';
import Summary from './components/Summary';
import ErrorBoundary from './components/ErrorBoundary';
import { ToastProvider } from './contexts/ToastContext';
import { LoginCredentials, SignupCredentials } from './types';

import './App.css';

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState(() => {
    return localStorage.getItem('selectedCurrency') || 'USD';
  });

  const handleLogin = (credentials: LoginCredentials) => {
    // For demo purposes, accept any non-empty credentials
    if (credentials.email && credentials.password) {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const handleSignup = (credentials: SignupCredentials) => {
    // For demo purposes, accept any valid signup credentials
    if (credentials.firstName && credentials.lastName && credentials.email && credentials.password && credentials.confirmPassword) {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  const handleCurrencyChange = (currencyCode: string) => {
    setSelectedCurrency(currencyCode);
    localStorage.setItem('selectedCurrency', currencyCode);
  };

  // Save currency preference to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('selectedCurrency', selectedCurrency);
  }, [selectedCurrency]);

  return (
    <ErrorBoundary>
      <ToastProvider>
        <Router>
          <div className="App">
            <Routes>
              <Route 
                path="/login" 
                element={
                  !isAuthenticated ? (
                    <Login onLogin={handleLogin} />
                  ) : (
                    <Navigate to="/landing" replace />
                  )
                } 
              />
              <Route 
                path="/signup" 
                element={
                  !isAuthenticated ? (
                    <Signup onSignup={handleSignup} onSwitchToLogin={() => {}} />
                  ) : (
                    <Navigate to="/landing" replace />
                  )
                } 
              />
              <Route 
                path="/landing" 
                element={
                  isAuthenticated ? (
                    <Landing 
                      onLogout={handleLogout} 
                      selectedCurrency={selectedCurrency}
                      onCurrencyChange={handleCurrencyChange}
                    />
                  ) : (
                    <Navigate to="/login" replace />
                  )
                } 
              />
              <Route 
                path="/expense-input" 
                element={
                  isAuthenticated ? (
                    <ExpenseInput 
                      onLogout={handleLogout} 
                      selectedCurrency={selectedCurrency}
                      onCurrencyChange={handleCurrencyChange}
                    />
                  ) : (
                    <Navigate to="/login" replace />
                  )
                } 
              />
              <Route 
                path="/summary" 
                element={
                  isAuthenticated ? (
                    <Summary 
                      onLogout={handleLogout} 
                      selectedCurrency={selectedCurrency}
                      onCurrencyChange={handleCurrencyChange}
                    />
                  ) : (
                    <Navigate to="/login" replace />
                  )
                } 
              />
              <Route 
                path="/" 
                element={<Navigate to="/login" replace />} 
              />
            </Routes>
          </div>
        </Router>
      </ToastProvider>
    </ErrorBoundary>
  );
};

export default App; 