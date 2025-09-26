import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CurrencySelector from './CurrencySelector';
import { formatCurrency, convertCurrency } from '../utils/currencyUtils';
import { SummaryData, SummaryCard } from '../types';

interface LandingProps {
  onLogout: () => void;
  selectedCurrency: string;
  onCurrencyChange: (currency: string) => void;
}

interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  features: string[];
}

const Landing: React.FC<LandingProps> = ({ onLogout, selectedCurrency, onCurrencyChange }) => {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [isHovered, setIsHovered] = useState<string | null>(null);
  const [summary, setSummary] = useState<SummaryData>({ today: 0, month: 0, year: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const loadSummary = () => {
      const expenses = JSON.parse(localStorage.getItem('expenses') || '[]');
      const now = new Date();
      const today = now.toISOString().split('T')[0];
      const currentMonth = now.getMonth();
      const currentYear = now.getFullYear();

      const todayTotal = expenses
        .filter((expense: any) => expense.date === today)
        .reduce((sum: number, expense: any) => sum + convertCurrency(expense.amount, expense.currency || 'USD', selectedCurrency), 0);

      const monthTotal = expenses
        .filter((expense: any) => {
          const expenseDate = new Date(expense.date);
          return expenseDate.getMonth() === currentMonth && expenseDate.getFullYear() === currentYear;
        })
        .reduce((sum: number, expense: any) => sum + convertCurrency(expense.amount, expense.currency || 'USD', selectedCurrency), 0);

      const yearTotal = expenses
        .filter((expense: any) => {
          const expenseDate = new Date(expense.date);
          return expenseDate.getFullYear() === currentYear;
        })
        .reduce((sum: number, expense: any) => sum + convertCurrency(expense.amount, expense.currency || 'USD', selectedCurrency), 0);

      setSummary({ today: todayTotal, month: monthTotal, year: yearTotal });
    };
    loadSummary();
    window.addEventListener('storage', loadSummary);
    return () => window.removeEventListener('storage', loadSummary);
  }, [selectedCurrency]);

  const handleLogout = (): void => {
    onLogout();
    navigate('/login');
  };

  const features: Feature[] = [
    {
      id: 'expense',
      title: 'Smart Expense Tracking',
      description: 'AI-powered expense categorization and real-time insights',
      icon: '💰',
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      features: ['Auto-categorization', 'Receipt scanning', 'Smart suggestions']
    },
    {
      id: 'analytics',
      title: 'Advanced Analytics',
      description: 'Comprehensive financial insights and trend analysis',
      icon: '📊',
      color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      features: ['Real-time charts', 'Budget tracking', 'Spending patterns']
    },
    {
      id: 'reports',
      title: 'Detailed Reports',
      description: 'Generate professional reports and export data',
      icon: '📈',
      color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      features: ['PDF exports', 'Custom reports', 'Tax summaries']
    },
    {
      id: 'security',
      title: 'Bank-Level Security',
      description: 'Your financial data is protected with enterprise security',
      icon: '🔒',
      color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      features: ['256-bit encryption', 'Two-factor auth', 'Secure cloud sync']
    }
  ];

  const summaryCards: SummaryCard[] = [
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

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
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
        animation: 'pulse 4s ease-in-out infinite'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, padding: '40px 20px' }}>
        {/* Header */}
        <header style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '40px',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <div>
            <h1 style={{
              fontSize: '2.5rem',
              fontWeight: '800',
              color: 'white',
              margin: 0,
              textShadow: '0 2px 10px rgba(0,0,0,0.3)'
            }}>
              ExpenseTracker Pro
            </h1>
            <div style={{
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '1.1rem',
              fontWeight: 500,
              marginTop: '8px'
            }}>
              {currentTime.toLocaleDateString(undefined, {
                weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
              })} • {currentTime.toLocaleTimeString()}
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
            <CurrencySelector 
              selectedCurrency={selectedCurrency}
              onCurrencyChange={onCurrencyChange}
            />
            <button 
              onClick={handleLogout}
              style={{
                padding: '12px 24px',
                borderRadius: '12px',
                border: '2px solid rgba(255, 255, 255, 0.2)',
                background: 'rgba(255, 255, 255, 0.1)',
                color: 'white',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                backdropFilter: 'blur(10px)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              🚪 Logout
            </button>
          </div>
        </header>

        {/* Summary Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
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

        {/* Quick Actions */}
        <div style={{ marginBottom: '48px' }}>
          <h2 style={{ color: 'white', fontSize: '2rem', fontWeight: '700', marginBottom: '24px', textAlign: 'center' }}>
            Quick Actions
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '20px',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            <button
              onClick={() => navigate('/expense-input')}
              style={{
                padding: '20px',
                borderRadius: '16px',
                border: 'none',
                background: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(10px)',
                color: 'white',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '12px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
              }}
            >
              <span style={{ fontSize: '32px' }}>➕</span>
              Add Expense
            </button>
            <button
              onClick={() => navigate('/summary')}
              style={{
                padding: '20px',
                borderRadius: '16px',
                border: 'none',
                background: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(10px)',
                color: 'white',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '12px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
              }}
            >
              <span style={{ fontSize: '32px' }}>📊</span>
              View Analytics
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div>
          <h2 style={{ color: 'white', fontSize: '2rem', fontWeight: '700', marginBottom: '32px', textAlign: 'center' }}>
            Features
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px'
          }}>
            {features.map((feature) => (
              <div
                key={feature.id}
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '20px',
                  padding: '24px',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  color: 'white',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={e => {
                  setIsHovered(feature.id);
                  (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-5px)';
                  (e.currentTarget as HTMLDivElement).style.background = 'rgba(255, 255, 255, 0.15)';
                }}
                onMouseLeave={e => {
                  setIsHovered(null);
                  (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
                  (e.currentTarget as HTMLDivElement).style.background = 'rgba(255, 255, 255, 0.1)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                  <span style={{ fontSize: '32px', marginRight: '12px' }}>{feature.icon}</span>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', margin: 0 }}>{feature.title}</h3>
                </div>
                <p style={{ fontSize: '14px', opacity: 0.8, marginBottom: '16px', lineHeight: '1.5' }}>
                  {feature.description}
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {feature.features.map((item, idx) => (
                    <div key={idx} style={{ fontSize: '12px', opacity: 0.7, display: 'flex', alignItems: 'center' }}>
                      <span style={{ marginRight: '8px' }}>✓</span>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing; 