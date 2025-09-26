import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CurrencySelector from './CurrencySelector';
import { formatCurrency, getCurrencySymbol } from '../utils/currencyUtils';

const ExpenseInput = ({ onLogout, selectedCurrency, onCurrencyChange }) => {
  const [expense, setExpense] = useState({
    amount: '',
    category: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
    currency: selectedCurrency
  });
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('success');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const categories = [
    { value: 'Food & Dining', icon: '🍽️', color: '#FF6B6B' },
    { value: 'Transportation', icon: '🚗', color: '#4ECDC4' },
    { value: 'Shopping', icon: '🛍️', color: '#45B7D1' },
    { value: 'Entertainment', icon: '🎬', color: '#96CEB4' },
    { value: 'Bills & Utilities', icon: '💡', color: '#FFEAA7' },
    { value: 'Healthcare', icon: '🏥', color: '#DDA0DD' },
    { value: 'Education', icon: '📚', color: '#98D8C8' },
    { value: 'Travel', icon: '✈️', color: '#F7DC6F' },
    { value: 'Other', icon: '📦', color: '#BB8FCE' }
  ];

  const validateForm = () => {
    const newErrors = {};
    
    if (!expense.amount || parseFloat(expense.amount) <= 0) {
      newErrors.amount = 'Please enter a valid amount';
    }
    
    if (!expense.category) {
      newErrors.category = 'Please select a category';
    }
    
    if (!expense.description.trim()) {
      newErrors.description = 'Please enter a description';
    }
    
    if (!expense.date) {
      newErrors.date = 'Please select a date';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setExpense(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
    
    // Clear message when user starts typing
    if (message) {
      setMessage('');
      setMessageType('success');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const existingExpenses = JSON.parse(localStorage.getItem('expenses') || '[]');
      const newExpense = {
        id: Date.now().toString(),
        amount: parseFloat(expense.amount),
        category: expense.category,
        description: expense.description.trim(),
        date: expense.date,
        currency: selectedCurrency
      };
      
      localStorage.setItem('expenses', JSON.stringify([...existingExpenses, newExpense]));
      
      setMessage('Expense added successfully! 🎉');
      setMessageType('success');
      setExpense({
        amount: '',
        category: '',
        description: '',
        date: new Date().toISOString().split('T')[0],
        currency: selectedCurrency
      });
      
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to add expense. Please try again.');
      setMessageType('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedCategory = categories.find(cat => cat.value === expense.category);

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
      padding: '40px 0', 
      position: 'relative', 
      overflow: 'hidden' 
    }}>
      {/* Animated Background */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%)',
        animation: 'pulse 4s ease-in-out infinite',
        zIndex: 0
      }} />
      
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          background: 'rgba(255,255,255,0.10)',
          borderRadius: '24px',
          padding: '40px 32px',
          boxShadow: '0 8px 32px 0 rgba(33, 150, 243, 0.18)',
          border: '1.5px solid rgba(255,255,255,0.18)',
          maxWidth: '1100px',
          width: '100%',
          margin: '40px auto',
          minHeight: '80vh',
          backdropFilter: 'blur(16px)'
        }}>
          {/* Header Section */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginBottom: '40px',
            flexWrap: 'wrap',
            gap: '20px'
          }}>
            <div>
              <h1 style={{ 
                color: 'white',
                fontSize: '2.2rem',
                fontWeight: '800',
                marginBottom: '8px',
              }}>
                Add New Expense
              </h1>
              <p style={{ 
                color: 'rgba(255, 255, 255, 0.8)',
                fontSize: '1.1rem',
                margin: 0
              }}>
                Track your spending with detailed categorization
              </p>
            </div>
            
            <div style={{ 
              display: 'flex', 
              gap: '16px', 
              alignItems: 'center',
              flexWrap: 'wrap'
            }}>
              <CurrencySelector 
                selectedCurrency={selectedCurrency}
                onCurrencyChange={onCurrencyChange}
              />
              <button 
                onClick={() => navigate('/landing')}
                style={{ 
                  minWidth: '140px', 
                  background: 'rgba(255, 255, 255, 0.15)', 
                  color: 'white', 
                  border: '1.5px solid rgba(255, 255, 255, 0.2)', 
                  borderRadius: '8px', 
                  fontWeight: 700,
                  padding: '12px 16px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  backdropFilter: 'blur(10px)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <span>🏠</span>
                Dashboard
              </button>
              <button 
                onClick={() => {
                  onLogout();
                  navigate('/login');
                }}
                style={{ 
                  minWidth: '100px', 
                  background: 'rgba(255, 255, 255, 0.1)', 
                  color: 'white', 
                  border: '1.5px solid rgba(255, 255, 255, 0.2)', 
                  borderRadius: '8px', 
                  fontWeight: 700,
                  padding: '12px 16px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  backdropFilter: 'blur(10px)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <span>🚪</span>
                Logout
              </button>
            </div>
          </div>

          {/* Message Display */}
          {message && (
            <div style={{
              maxWidth: '420px',
              margin: '0 auto 24px auto',
              padding: '18px 28px',
              borderRadius: '16px',
              background: messageType === 'success'
                ? 'rgba(255,255,255,0.95)'
                : 'rgba(255, 107, 107, 0.15)',
              color: messageType === 'success' ? '#27ae60' : '#ff6b6b',
              fontSize: '1.1rem',
              fontWeight: 700,
              textAlign: 'center',
              border: `2.5px solid ${messageType === 'success' ? '#27ae60' : '#ff6b6b'}`,
              boxShadow: '0 4px 24px 0 rgba(39, 174, 96, 0.10)',
              backdropFilter: 'blur(6px)',
              letterSpacing: '0.5px',
              zIndex: 10,
            }}>
              {message}
            </div>
          )}

          {/* Main Form Card */}
          <div style={{ 
            width: '100%',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
            gap: '40px',
            alignItems: 'start',
            minHeight: '500px'
          }}>
            {/* Left Column - Form */}
            <div style={{ 
              padding: '40px',
              height: 'fit-content',
              background: 'rgba(255,255,255,0.10)',
              border: '1.5px solid rgba(255,255,255,0.18)',
              borderRadius: '20px',
              boxShadow: '0 4px 24px 0 rgba(33, 150, 243, 0.10)',
              color: 'white',
              backdropFilter: 'blur(10px)'
            }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '16px',
                marginBottom: '32px'
              }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px'
                }}>
                  💰
                </div>
                <div>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: '700', margin: 0 }}>
                    Expense Details
                  </h2>
                  <p style={{ fontSize: '14px', opacity: 0.8, margin: '4px 0 0 0' }}>
                    Fill in the details below
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {/* Amount Field */}
                <div>
                  <label htmlFor="amount" style={{ 
                    display: 'block', 
                    marginBottom: '8px', 
                    fontWeight: '600', 
                    fontSize: '14px' 
                  }}>
                    Amount ({getCurrencySymbol(selectedCurrency)})
                  </label>
                  <input
                    type="number"
                    id="amount"
                    name="amount"
                    value={expense.amount}
                    onChange={handleChange}
                    step="0.01"
                    min="0"
                    required
                    style={{
                      width: '100%',
                      padding: '16px',
                      borderRadius: '12px',
                      border: `2px solid ${errors.amount ? '#ff6b6b' : 'rgba(255, 255, 255, 0.2)'}`,
                      fontSize: '16px',
                      background: 'rgba(255,255,255,0.18)',
                      color: 'white',
                      boxSizing: 'border-box',
                      outline: 'none',
                      transition: 'all 0.3s ease'
                    }}
                    placeholder="0.00"
                  />
                  {errors.amount && (
                    <div style={{ color: '#ff6b6b', fontSize: '12px', marginTop: '4px' }}>
                      {errors.amount}
                    </div>
                  )}
                </div>

                {/* Category Field */}
                <div>
                  <label htmlFor="category" style={{ 
                    display: 'block', 
                    marginBottom: '8px', 
                    fontWeight: '600', 
                    fontSize: '14px' 
                  }}>
                    Category
                  </label>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                    gap: '16px',
                    marginBottom: '8px',
                  }}>
                    {categories.map(cat => (
                      <button
                        key={cat.value}
                        type="button"
                        onClick={() => handleChange({ target: { name: 'category', value: cat.value } })}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          padding: '14px 18px',
                          borderRadius: '14px',
                          border: expense.category === cat.value ? `2.5px solid ${cat.color}` : '2px solid rgba(255,255,255,0.18)',
                          background: expense.category === cat.value
                            ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                            : 'rgba(255,255,255,0.18)',
                          color: 'white',
                          fontWeight: 600,
                          fontSize: '16px',
                          cursor: 'pointer',
                          boxShadow: expense.category === cat.value
                            ? '0 4px 16px 0 rgba(102, 126, 234, 0.18)'
                            : '0 2px 8px 0 rgba(102, 126, 234, 0.08)',
                          outline: 'none',
                          transition: 'all 0.2s cubic-bezier(0.4,0,0.2,1)',
                          borderColor: expense.category === cat.value ? cat.color : 'rgba(255,255,255,0.18)',
                          transform: 'translateY(0)',
                        }}
                        aria-pressed={expense.category === cat.value}
                        onMouseEnter={e => {
                          e.currentTarget.style.background = 'linear-gradient(135deg, #7f9cf5 0%, #a084e8 100%)';
                          e.currentTarget.style.transform = 'translateY(-4px) scale(1.04)';
                          e.currentTarget.style.boxShadow = '0 8px 24px 0 rgba(102, 126, 234, 0.25)';
                        }}
                        onMouseLeave={e => {
                          e.currentTarget.style.background = expense.category === cat.value
                            ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                            : 'rgba(255,255,255,0.18)';
                          e.currentTarget.style.transform = 'translateY(0) scale(1)';
                          e.currentTarget.style.boxShadow = expense.category === cat.value
                            ? '0 4px 16px 0 rgba(102, 126, 234, 0.18)'
                            : '0 2px 8px 0 rgba(102, 126, 234, 0.08)';
                        }}
                      >
                        <span style={{ fontSize: '1.5rem' }}>{cat.icon}</span>
                        <span>{cat.value}</span>
                      </button>
                    ))}
                  </div>
                  {errors.category && (
                    <div style={{ color: '#ff6b6b', fontSize: '12px', marginTop: '4px' }}>
                      {errors.category}
                    </div>
                  )}
                </div>

                {/* Description Field */}
                <div>
                  <label htmlFor="description" style={{ 
                    display: 'block', 
                    marginBottom: '8px', 
                    fontWeight: '600', 
                    fontSize: '14px' 
                  }}>
                    Description
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    value={expense.description}
                    onChange={handleChange}
                    required
                    rows={3}
                    style={{
                      width: '100%',
                      padding: '16px',
                      borderRadius: '12px',
                      border: `2px solid ${errors.description ? '#ff6b6b' : 'rgba(255, 255, 255, 0.2)'}`,
                      fontSize: '16px',
                      background: 'rgba(255,255,255,0.18)',
                      color: 'white',
                      boxSizing: 'border-box',
                      outline: 'none',
                      transition: 'all 0.3s ease',
                      resize: 'vertical',
                      fontFamily: 'inherit'
                    }}
                    placeholder="What was this expense for?"
                  />
                  {errors.description && (
                    <div style={{ color: '#ff6b6b', fontSize: '12px', marginTop: '4px' }}>
                      {errors.description}
                    </div>
                  )}
                </div>

                {/* Date Field */}
                <div>
                  <label htmlFor="date" style={{ 
                    display: 'block', 
                    marginBottom: '8px', 
                    fontWeight: '600', 
                    fontSize: '14px' 
                  }}>
                    Date
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={expense.date}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '16px',
                      borderRadius: '12px',
                      border: `2px solid ${errors.date ? '#ff6b6b' : 'rgba(255, 255, 255, 0.2)'}`,
                      fontSize: '16px',
                      background: 'rgba(255,255,255,0.18)',
                      color: 'white',
                      boxSizing: 'border-box',
                      outline: 'none',
                      transition: 'all 0.3s ease'
                    }}
                  />
                  {errors.date && (
                    <div style={{ color: '#ff6b6b', fontSize: '12px', marginTop: '4px' }}>
                      {errors.date}
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{
                    width: '100%',
                    padding: '16px',
                    borderRadius: '12px',
                    border: 'none',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: isSubmitting ? 'not-allowed' : 'pointer',
                    opacity: isSubmitting ? 0.7 : 1,
                    transition: 'all 0.3s ease',
                    marginTop: '16px'
                  }}
                  onMouseEnter={(e) => {
                    if (!isSubmitting) {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.3)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  {isSubmitting ? 'Adding Expense...' : 'Add Expense'}
                </button>
              </form>
            </div>

            {/* Right Column - Preview */}
            <div style={{ 
              padding: '40px',
              height: 'fit-content',
              background: 'rgba(255,255,255,0.10)',
              border: '1.5px solid rgba(255,255,255,0.18)',
              borderRadius: '20px',
              boxShadow: '0 4px 24px 0 rgba(33, 150, 243, 0.10)',
              color: 'white',
              backdropFilter: 'blur(10px)'
            }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '16px',
                marginBottom: '32px'
              }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px'
                }}>
                  👁️
                </div>
                <div>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: '700', margin: 0 }}>
                    Preview
                  </h2>
                  <p style={{ fontSize: '14px', opacity: 0.8, margin: '4px 0 0 0' }}>
                    How your expense will appear
                  </p>
                </div>
              </div>

              {expense.amount && expense.category && expense.description ? (
                <div style={{
                  background: 'rgba(255,255,255,0.15)',
                  borderRadius: '16px',
                  padding: '24px',
                  border: '1px solid rgba(255,255,255,0.2)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      background: selectedCategory?.color || '#BB8FCE',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '18px',
                      marginRight: '12px'
                    }}>
                      {selectedCategory?.icon || '📦'}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '16px', fontWeight: '600', marginBottom: '4px' }}>
                        {expense.description}
                      </div>
                      <div style={{ fontSize: '14px', opacity: 0.8 }}>
                        {expense.category}
                      </div>
                    </div>
                    <div style={{ fontSize: '18px', fontWeight: '700' }}>
                      {formatCurrency(parseFloat(expense.amount) || 0, selectedCurrency)}
                    </div>
                  </div>
                  <div style={{ fontSize: '12px', opacity: 0.7 }}>
                    Date: {new Date(expense.date).toLocaleDateString()}
                  </div>
                </div>
              ) : (
                <div style={{
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: '16px',
                  padding: '40px',
                  border: '1px solid rgba(255,255,255,0.2)',
                  textAlign: 'center',
                  opacity: 0.6
                }}>
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>📝</div>
                  <div style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>
                    Fill in the form
                  </div>
                  <div style={{ fontSize: '14px', opacity: 0.8 }}>
                    Your expense preview will appear here
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpenseInput; 