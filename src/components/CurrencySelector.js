import React, { useState, useEffect } from 'react';

const CurrencySelector = ({ selectedCurrency, onCurrencyChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const currencies = [
    { code: 'USD', symbol: '$', name: 'US Dollar', flag: '🇺🇸' },
    { code: 'EUR', symbol: '€', name: 'Euro', flag: '🇪🇺' },
    { code: 'GBP', symbol: '£', name: 'British Pound', flag: '🇬🇧' },
    { code: 'JPY', symbol: '¥', name: 'Japanese Yen', flag: '🇯🇵' },
    { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', flag: '🇨🇦' },
    { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', flag: '🇦🇺' },
    { code: 'CHF', symbol: 'CHF', name: 'Swiss Franc', flag: '🇨🇭' },
    { code: 'CNY', symbol: '¥', name: 'Chinese Yuan', flag: '🇨🇳' },
    { code: 'INR', symbol: '₹', name: 'Indian Rupee', flag: '🇮🇳' },
    { code: 'BRL', symbol: 'R$', name: 'Brazilian Real', flag: '🇧🇷' }
  ];

  const currentCurrency = currencies.find(c => c.code === selectedCurrency) || currencies[0];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.currency-selector')) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCurrencySelect = (currency) => {
    onCurrencyChange(currency.code);
    setIsOpen(false);
    // Save to localStorage
    localStorage.setItem('selectedCurrency', currency.code);
  };

  return (
    <div className="currency-selector" style={{ position: 'relative', display: 'inline-block', zIndex: 100 }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="btn btn-secondary"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          minWidth: '120px',
          justifyContent: 'space-between',
          padding: '10px 16px',
          fontSize: '14px',
          fontWeight: '600',
          boxShadow: isOpen ? '0 8px 32px rgba(102, 126, 234, 0.15)' : 'none',
          border: isOpen ? '2px solid #667eea' : undefined,
          background: isOpen ? 'rgba(255,255,255,0.18)' : undefined
        }}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontSize: '16px' }}>{currentCurrency.flag}</span>
          <span>{currentCurrency.code}</span>
        </div>
        <span style={{ 
          fontSize: '12px', 
          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          transition: 'transform 0.3s ease'
        }}>
          ▼
        </span>
      </button>

      {isOpen && (
        <div style={{
          position: 'absolute',
          top: '110%',
          left: 0,
          right: 0,
          background: 'var(--color-card-bg)',
          backdropFilter: 'blur(12px)',
          border: '1.5px solid var(--color-border)',
          borderRadius: '16px',
          boxShadow: 'var(--color-shadow)',
          zIndex: 1000,
          marginTop: '8px',
          maxHeight: '340px',
          overflowY: 'auto',
          padding: '8px 0',
          minWidth: '220px',
          animation: 'fadeInUp 0.3s cubic-bezier(0.4,0,0.2,1)'
        }}>
          {currencies.map((currency) => {
            const isSelected = selectedCurrency === currency.code;
            return (
              <button
                key={currency.code}
                onClick={() => handleCurrencySelect(currency)}
                style={{
                  width: '100%',
                  padding: '14px 20px',
                  border: 'none',
                  background: isSelected ? 'var(--color-accent)' : 'transparent',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  fontSize: '15px',
                  fontWeight: isSelected ? '700' : '500',
                  color: isSelected ? 'var(--color-primary)' : 'var(--color-text)',
                  borderLeft: isSelected ? '4px solid var(--color-primary)' : '4px solid transparent',
                  borderBottom: '1px solid rgba(0, 0, 0, 0.04)',
                  transition: 'all 0.2s cubic-bezier(0.4,0,0.2,1)',
                  position: 'relative',
                  borderRadius: isSelected ? '8px' : '0'
                }}
                onMouseEnter={e => {
                  e.target.style.background = isSelected ? 'var(--color-accent)' : 'rgba(100,116,139,0.07)';
                }}
                onMouseLeave={e => {
                  e.target.style.background = isSelected ? 'var(--color-accent)' : 'transparent';
                }}
                aria-selected={isSelected}
                role="option"
              >
                <span style={{ fontSize: '20px' }}>{currency.flag}</span>
                <div style={{ textAlign: 'left', flex: 1 }}>
                  <div style={{ fontWeight: '600', fontSize: '15px' }}>{currency.code}</div>
                  <div style={{ fontSize: '12px', color: 'var(--color-secondary)' }}>{currency.name}</div>
                </div>
                <span style={{ fontSize: '16px', fontWeight: '600' }}>{currency.symbol}</span>
                {isSelected && (
                  <span style={{
                    color: '#22c55e',
                    fontSize: '18px',
                    marginLeft: '8px',
                    fontWeight: 700,
                    animation: 'bounce 0.5s'
                  }}>✔</span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CurrencySelector; 