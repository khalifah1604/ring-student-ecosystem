import React from 'react';
import { CreditCard, Clock } from 'lucide-react';

const Wallet = () => {
  return (
    <div className="main-content">
      <div className="coming-soon">
        <CreditCard size={64} className="coming-soon-icon" />
        <h2 style={{ marginBottom: '1rem' }}>Digital Wallet</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          Manage your campus payments, meal plans, and transactions in one place.
        </p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <Clock size={20} />
          <span>Coming Soon</span>
        </div>
      </div>
    </div>
  );
};

export default Wallet;