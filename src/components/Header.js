import React from 'react';

function Header({ onAdd }) {
  return (
    <header style={{
      backgroundColor: '#1E3A5F',
      color: 'white',
      padding: '0 16px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
    }}>
      <div style={{
        maxWidth: '1100px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '64px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            backgroundColor: 'rgba(255,255,255,0.15)',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '20px'
          }}>
            ₹
          </div>
          <div>
            <h1 style={{ fontSize: '18px', fontWeight: '700', lineHeight: '1.2' }}>
              Business Expense Tracker
            </h1>
            <p style={{ fontSize: '12px', opacity: '0.7' }}>Personal Finance Manager</p>
          </div>
        </div>
        <button
          onClick={onAdd}
          style={{
            backgroundColor: '#F59E0B',
            color: '#1E3A5F',
            border: 'none',
            borderRadius: '8px',
            padding: '10px 18px',
            fontWeight: '700',
            fontSize: '14px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            cursor: 'pointer',
            boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
          }}
        >
          <span style={{ fontSize: '20px', lineHeight: '1' }}>+</span>
          Add Expense
        </button>
      </div>
    </header>
  );
}

export default Header;
