import React, { useState, useEffect } from 'react';
import { Calendar, BookOpen, Users, TrendingUp, CheckSquare, Bell, Clock } from 'lucide-react';

const Home = () => {
  const [upcomingSchedules, setUpcomingSchedules] = useState([]);
  const [missedItems, setMissedItems] = useState([]);

  useEffect(() => {
    // Load data from localStorage
    const todos = JSON.parse(localStorage.getItem('ring-todos') || '[]');
    const alarms = JSON.parse(localStorage.getItem('ring-alarms') || '[]');

    const now = new Date();
    const currentTime = now.toTimeString().slice(0, 5);

    // Get missed items
    const missedTodos = todos.filter(todo =>
      !todo.completed
    );

    const triggeredAlarms = alarms.filter(alarm => alarm.triggered);

    setMissedItems([
      ...missedTodos.map(todo => ({ type: 'todo', item: todo })),
      ...triggeredAlarms.map(alarm => ({ type: 'alarm', item: alarm }))
    ].slice(0, 5)); // Limit to 5
  }, []);

  const stats = [
    { icon: BookOpen, label: 'Courses', value: '6' },
    { icon: Calendar, label: 'Today', value: `${upcomingSchedules.length} schedules` },
    { icon: Users, label: 'Study Groups', value: '2 active' },
    { icon: TrendingUp, label: 'GPA', value: '3.8' },
  ];

  return (
    <div className="main-content">
      <div className="card">
        <h2 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>Welcome Back, John! 👋</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          Ready to conquer your day? You have {missedItems.length} missed items and {upcomingSchedules.length} upcoming schedules.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} style={{
                textAlign: 'center',
                padding: '1rem',
                background: 'var(--secondary-bg)',
                borderRadius: '8px'
              }}>
                <Icon size={24} style={{ margin: '0 auto 0.5rem', color: 'var(--accent-color)' }} />
                <div style={{ fontSize: '1.2rem', fontWeight: '600' }}>{stat.value}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{stat.label}</div>
              </div>
            );
          })}
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1rem'
        }}>
          <div className="card">
            <h3 style={{ marginBottom: '1rem' }}>Upcoming Schedules</h3>
            {upcomingSchedules.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>No upcoming schedules</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {upcomingSchedules.map(schedule => (
                  <div key={schedule.id} style={{ padding: '0.5rem 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Calendar size={16} />
                      {schedule.title}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Clock size={14} />
                      {schedule.startTime} - {schedule.endTime} ({schedule.day})
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card">
            <h3 style={{ marginBottom: '1rem' }}>Missed Items</h3>
            {missedItems.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>All caught up! 🎉</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {missedItems.map(({ type, item }) => (
                  <div key={`${type}-${item.id}`} style={{ padding: '0.5rem 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      {type === 'todo' && <CheckSquare size={16} />}
                      {type === 'schedule' && <Calendar size={16} />}
                      {type === 'alarm' && <Bell size={16} />}
                      {type === 'todo' ? item.text : type === 'schedule' ? item.title : item.label}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      {type === 'todo' ? `Due: ${item.dueTime}` : type === 'schedule' ? `${item.startTime} - ${item.endTime}` : 'Triggered'}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;