import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CurrencySelector from './CurrencySelector';
import { formatCurrency, convertCurrency } from '../utils/currencyUtils';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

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

const Summary = ({ onLogout, selectedCurrency, onCurrencyChange }) => {
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState({
    today: 0,
    month: 0,
    year: 0
  });
  const [filterCategory, setFilterCategory] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const loadExpenses = () => {
      try {
        setIsLoading(true);
        setError('');
        
        const storedExpenses = JSON.parse(localStorage.getItem('expenses') || '[]');
        setExpenses(storedExpenses);
        
        const now = new Date();
        const today = now.toISOString().split('T')[0];
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();

        const todayTotal = storedExpenses
          .filter(expense => expense.date === today)
          .reduce((sum, expense) => {
            const convertedAmount = convertCurrency(expense.amount, expense.currency || 'USD', selectedCurrency);
            return sum + convertedAmount;
          }, 0);

        const monthTotal = storedExpenses
          .filter(expense => {
            const expenseDate = new Date(expense.date);
            return expenseDate.getMonth() === currentMonth && 
                   expenseDate.getFullYear() === currentYear;
          })
          .reduce((sum, expense) => {
            const convertedAmount = convertCurrency(expense.amount, expense.currency || 'USD', selectedCurrency);
            return sum + convertedAmount;
          }, 0);

        const yearTotal = storedExpenses
          .filter(expense => {
            const expenseDate = new Date(expense.date);
            return expenseDate.getFullYear() === currentYear;
          })
          .reduce((sum, expense) => {
            const convertedAmount = convertCurrency(expense.amount, expense.currency || 'USD', selectedCurrency);
            return sum + convertedAmount;
          }, 0);

        setSummary({
          today: todayTotal,
          month: monthTotal,
          year: yearTotal
        });
      } catch (err) {
        setError('Failed to load expenses. Please refresh the page.');
        console.error('Error loading expenses:', err);
      } finally {
        setIsLoading(false);
      }
    };

    loadExpenses();
    // Listen for storage changes
    window.addEventListener('storage', loadExpenses);
    return () => window.removeEventListener('storage', loadExpenses);
  }, [selectedCurrency]);

  // Delete expense handler
  const handleDeleteExpense = (id) => {
    try {
      const updatedExpenses = expenses.filter(exp => exp.id !== id);
      setExpenses(updatedExpenses);
      localStorage.setItem('expenses', JSON.stringify(updatedExpenses));
    } catch (err) {
      console.error('Error deleting expense:', err);
    }
  };

  // Filtered expenses for table
  const filteredExpenses = filterCategory
    ? expenses.filter(exp => exp.category === filterCategory)
    : expenses;

  const getRecentExpenses = () => {
    return filteredExpenses
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5);
  };

  // Pie chart data: sum by category for filtered expenses
  const pieData = categories
    .map(cat => {
      const total = filteredExpenses
        .filter(exp => exp.category === cat.value)
        .reduce((sum, exp) => sum + convertCurrency(exp.amount, exp.currency || 'USD', selectedCurrency), 0);
      return { name: `${cat.icon} ${cat.value}`, value: total, color: cat.color };
    })
    .filter(d => d.value > 0);

  // Analytics summary cards config
  const summaryCards = [
    {
      label: "Today's Expenses",
      value: summary.today,
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      icon: '📅',
      trend: '+2.1%'
    },
    {
      label: 'This Month',
      value: summary.month,
      color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      icon: '🗓️',
      trend: '+8.2%'
    },
    {
      label: 'This Year',
      value: summary.year,
      color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      icon: '📈',
      trend: '+12.5%'
    }
  ];

  if (isLoading) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center' 
      }}>
        <div style={{
          background: 'rgba(255,255,255,0.1)',
          borderRadius: '20px',
          padding: '40px',
          color: 'white',
          textAlign: 'center',
          backdropFilter: 'blur(10px)'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>⏳</div>
          <div style={{ fontSize: '18px', fontWeight: '600' }}>Loading analytics...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center' 
      }}>
        <div style={{
          background: 'rgba(255,255,255,0.1)',
          borderRadius: '20px',
          padding: '40px',
          color: 'white',
          textAlign: 'center',
          backdropFilter: 'blur(10px)'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚠️</div>
          <div style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>Error</div>
          <div style={{ fontSize: '14px', opacity: 0.8 }}>{error}</div>
        </div>
      </div>
    );
  }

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
        {/* Header */}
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
              textShadow: '0 2px 10px rgba(0,0,0,0.3)'
            }}>
              Analytics & Summary
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem', margin: 0 }}>
              Visualize your spending and track your progress
            </p>
          </div>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
            <CurrencySelector 
              selectedCurrency={selectedCurrency}
              onCurrencyChange={onCurrencyChange}
            />
            <button 
              onClick={() => navigate('/landing')}
              style={{ 
                minWidth: '140px', 
                background: 'rgba(255,255,255,0.15)', 
                color: 'white', 
                border: 'none', 
                borderRadius: '8px', 
                fontWeight: 700, 
                boxShadow: '0 2px 8px 0 rgba(33, 150, 243, 0.08)',
                padding: '12px 16px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                backdropFilter: 'blur(10px)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.15)';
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
                background: 'rgba(255,255,255,0.10)', 
                color: 'white', 
                border: 'none', 
                borderRadius: '8px', 
                fontWeight: 700, 
                boxShadow: '0 2px 8px 0 rgba(33, 150, 243, 0.08)',
                padding: '12px 16px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                backdropFilter: 'blur(10px)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.15)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.10)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <span>🚪</span>
              Logout
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '24px',
          marginBottom: '48px'
        }}>
          {summaryCards.map((card, idx) => (
            <div key={card.label} style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              borderRadius: '20px',
              padding: '24px',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: 'white',
              transition: 'all 0.3s ease',
              animationDelay: `${idx * 0.1}s`
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
            }}
            >
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                <span style={{ fontSize: '32px', marginRight: '12px' }}>{card.icon}</span>
                <div>
                  <div style={{ fontSize: '14px', opacity: 0.8, marginBottom: '4px' }}>{card.label}</div>
                  <div style={{ fontSize: '24px', fontWeight: '700' }}>{formatCurrency(card.value, selectedCurrency)}</div>
                </div>
              </div>
              <div style={{ fontSize: '12px', opacity: 0.7 }}>{card.trend} from last period</div>
            </div>
          ))}
        </div>

        {/* Filter Section */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '16px',
            padding: '24px',
            border: '1px solid rgba(255,255,255,0.2)',
            backdropFilter: 'blur(10px)'
          }}>
            <h3 style={{ color: 'white', fontSize: '1.2rem', fontWeight: '600', marginBottom: '16px' }}>
              Filter by Category
            </h3>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: '12px'
            }}>
              <button
                onClick={() => setFilterCategory('')}
                style={{
                  padding: '12px 16px',
                  borderRadius: '8px',
                  border: 'none',
                  background: filterCategory === '' ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)',
                  color: 'white',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  if (filterCategory !== '') {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.15)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (filterCategory !== '') {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                  }
                }}
              >
                All Categories
              </button>
              {categories.map(cat => (
                <button
                  key={cat.value}
                  onClick={() => setFilterCategory(cat.value)}
                  style={{
                    padding: '12px 16px',
                    borderRadius: '8px',
                    border: 'none',
                    background: filterCategory === cat.value ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)',
                    color: 'white',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                  onMouseEnter={(e) => {
                    if (filterCategory !== cat.value) {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.15)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (filterCategory !== cat.value) {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                    }
                  }}
                >
                  <span>{cat.icon}</span>
                  {cat.value}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Charts and Data Section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: '32px',
          marginBottom: '48px'
        }}>
          {/* Pie Chart */}
          <div style={{
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '20px',
            padding: '32px',
            border: '1px solid rgba(255,255,255,0.2)',
            backdropFilter: 'blur(10px)',
            color: 'white'
          }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '600', marginBottom: '24px', textAlign: 'center' }}>
              Spending by Category
            </h3>
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value) => [formatCurrency(value, selectedCurrency), 'Amount']}
                    contentStyle={{
                      background: 'rgba(255,255,255,0.95)',
                      border: 'none',
                      borderRadius: '8px',
                      color: '#333'
                    }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ 
                textAlign: 'center', 
                padding: '40px', 
                opacity: 0.6 
              }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>📊</div>
                <div style={{ fontSize: '16px', fontWeight: '600' }}>No data to display</div>
                <div style={{ fontSize: '14px', opacity: 0.8 }}>Add some expenses to see charts</div>
              </div>
            )}
          </div>

          {/* Recent Expenses */}
          <div style={{
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '20px',
            padding: '32px',
            border: '1px solid rgba(255,255,255,0.2)',
            backdropFilter: 'blur(10px)',
            color: 'white'
          }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '600', marginBottom: '24px' }}>
              Recent Expenses
            </h3>
            {getRecentExpenses().length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {getRecentExpenses().map((expense) => {
                  const category = categories.find(cat => cat.value === expense.category);
                  return (
                    <div key={expense.id} style={{
                      display: 'flex',
                      alignItems: 'center',
                      padding: '16px',
                      background: 'rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                      border: '1px solid rgba(255,255,255,0.2)'
                    }}>
                      <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        background: category?.color || '#BB8FCE',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '18px',
                        marginRight: '12px'
                      }}>
                        {category?.icon || '📦'}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>
                          {expense.description}
                        </div>
                        <div style={{ fontSize: '12px', opacity: 0.7 }}>
                          {new Date(expense.date).toLocaleDateString()} • {expense.category}
                        </div>
                      </div>
                      <div style={{ fontSize: '16px', fontWeight: '700', marginRight: '12px' }}>
                        {formatCurrency(convertCurrency(expense.amount, expense.currency, selectedCurrency), selectedCurrency)}
                      </div>
                      <button
                        onClick={() => handleDeleteExpense(expense.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#ff6b6b',
                          cursor: 'pointer',
                          fontSize: '16px',
                          padding: '4px',
                          borderRadius: '4px',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'rgba(255, 107, 107, 0.2)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'transparent';
                        }}
                        title="Delete expense"
                      >
                        🗑️
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div style={{ 
                textAlign: 'center', 
                padding: '40px', 
                opacity: 0.6 
              }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>📝</div>
                <div style={{ fontSize: '16px', fontWeight: '600' }}>No expenses yet</div>
                <div style={{ fontSize: '14px', opacity: 0.8 }}>Add your first expense to get started</div>
              </div>
            )}
          </div>
        </div>

        {/* All Expenses Table */}
        {filteredExpenses.length > 0 && (
          <div style={{
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '20px',
            padding: '32px',
            border: '1px solid rgba(255,255,255,0.2)',
            backdropFilter: 'blur(10px)',
            color: 'white'
          }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '600', marginBottom: '24px' }}>
              All Expenses {filterCategory && `- ${filterCategory}`}
            </h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.2)' }}>
                    <th style={{ textAlign: 'left', padding: '12px', fontSize: '14px', fontWeight: '600' }}>Date</th>
                    <th style={{ textAlign: 'left', padding: '12px', fontSize: '14px', fontWeight: '600' }}>Category</th>
                    <th style={{ textAlign: 'left', padding: '12px', fontSize: '14px', fontWeight: '600' }}>Description</th>
                    <th style={{ textAlign: 'right', padding: '12px', fontSize: '14px', fontWeight: '600' }}>Amount</th>
                    <th style={{ textAlign: 'center', padding: '12px', fontSize: '14px', fontWeight: '600' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredExpenses
                    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                    .map((expense) => {
                      const category = categories.find(cat => cat.value === expense.category);
                      return (
                        <tr key={expense.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                          <td style={{ padding: '12px', fontSize: '14px' }}>
                            {new Date(expense.date).toLocaleDateString()}
                          </td>
                          <td style={{ padding: '12px', fontSize: '14px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <span>{category?.icon || '📦'}</span>
                              {expense.category}
                            </div>
                          </td>
                          <td style={{ padding: '12px', fontSize: '14px' }}>
                            {expense.description}
                          </td>
                          <td style={{ padding: '12px', fontSize: '14px', textAlign: 'right', fontWeight: '600' }}>
                            {formatCurrency(convertCurrency(expense.amount, expense.currency, selectedCurrency), selectedCurrency)}
                          </td>
                          <td style={{ padding: '12px', textAlign: 'center' }}>
                            <button
                              onClick={() => handleDeleteExpense(expense.id)}
                              style={{
                                background: 'none',
                                border: 'none',
                                color: '#ff6b6b',
                                cursor: 'pointer',
                                fontSize: '16px',
                                padding: '4px',
                                borderRadius: '4px',
                                transition: 'all 0.3s ease'
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'rgba(255, 107, 107, 0.2)';
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'transparent';
                              }}
                              title="Delete expense"
                            >
                              🗑️
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Summary; 