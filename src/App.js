import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Landing from './components/Landing';
import ExpenseInput from './components/ExpenseInput';
import Summary from './components/Summary';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [selectedCurrency, setSelectedCurrency] = React.useState(() => {
    return localStorage.getItem('selectedCurrency') || 'USD';
  });

  const handleLogin = (credentials) => {
    // For demo purposes, accept any non-empty credentials
    if (credentials.email && credentials.password) {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  const handleCurrencyChange = (currencyCode) => {
    setSelectedCurrency(currencyCode);
  };

  return (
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
  );
}

export default App; 