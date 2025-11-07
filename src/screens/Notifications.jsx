import React, { useState, useEffect } from 'react';
import { Bell, Check, Trash2, AlertTriangle, Calendar, CheckSquare } from 'lucide-react';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);

  // Load from localStorage on component mount
  useEffect(() => {
    const savedNotifications = localStorage.getItem('ring-notifications');
    if (savedNotifications) {
      setNotifications(JSON.parse(savedNotifications));
    }
  }, []);

  // Save to localStorage whenever notifications change
  useEffect(() => {
    localStorage.setItem('ring-notifications', JSON.stringify(notifications));
  }, [notifications]);

  const markAsRead = (id) => {
    setNotifications(notifications.map(notif =>
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, read: true })));
  };

  const clearNotification = (id) => {
    setNotifications(notifications.filter(notif => notif.id !== id));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const getIcon = (type) => {
    switch (type) {
      case 'todo':
        return <CheckSquare size={16} />;
      case 'schedule':
        return <Calendar size={16} />;
      case 'alarm':
        return <Bell size={16} />;
      default:
        return <AlertTriangle size={16} />;
    }
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="main-content">
      <div className="notifications-container">
        <div className="notifications-header">
          <h2>Notifications {unreadCount > 0 && <span className="unread-badge">{unreadCount}</span>}</h2>
          <div className="notification-actions">
            {notifications.length > 0 && (
              <>
                <button className="btn" onClick={markAllAsRead}>
                  <Check size={16} />
                  Mark All Read
                </button>
                <button className="btn" onClick={clearAllNotifications}>
                  <Trash2 size={16} />
                  Clear All
                </button>
              </>
            )}
          </div>
        </div>

        <div className="notifications-list">
          {notifications.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
              <Bell size={48} style={{ opacity: 0.5, marginBottom: '1rem' }} />
              <p style={{ color: 'var(--text-secondary)' }}>No notifications yet</p>
            </div>
          ) : (
            notifications
              .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
              .map(notification => (
                <div
                  key={notification.id}
                  className={`notification-item card ${!notification.read ? 'unread' : ''}`}
                >
                  <div className="notification-content">
                    <div className="notification-icon">
                      {getIcon(notification.type)}
                    </div>
                    <div className="notification-details">
                      <h4 className="notification-title">{notification.title}</h4>
                      <div className="notification-meta">
                        <span className="notification-type">{notification.type}</span>
                        <span className="notification-status">{notification.status}</span>
                        <span className="notification-time">
                          {formatTimestamp(notification.timestamp)}
                        </span>
                      </div>
                    </div>
                    <div className="notification-actions">
                      {!notification.read && (
                        <button
                          className="btn btn-small"
                          onClick={() => markAsRead(notification.id)}
                        >
                          <Check size={14} />
                        </button>
                      )}
                      <button
                        className="btn btn-small"
                        onClick={() => clearNotification(notification.id)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Notifications;
