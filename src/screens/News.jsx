import React from 'react';
import { Newspaper, Clock } from 'lucide-react';

const News = () => {
  return (
    <div className="main-content">
      <div className="coming-soon">
        <Newspaper size={64} className="coming-soon-icon" />
        <h2 style={{ marginBottom: '1rem' }}>Campus News</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          Stay updated with the latest campus events, announcements, and student news.
        </p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <Clock size={20} />
          <span>Coming Soon</span>
        </div>
      </div>
    </div>
  );
};

export default News;