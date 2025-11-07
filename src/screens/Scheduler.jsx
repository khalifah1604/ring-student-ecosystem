import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Calendar, Clock } from 'lucide-react';

const Scheduler = () => {
  const [schedules, setSchedules] = useState([]);
  const [newSchedule, setNewSchedule] = useState({
    title: '',
    day: 'monday',
    startTime: '',
    endTime: '',
    description: ''
  });
  const [notification, setNotification] = useState(null);

  const daysOfWeek = [
    'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'
  ];

  // Load from localStorage on component mount
  useEffect(() => {
    const savedSchedules = localStorage.getItem('ring-schedules');
    if (savedSchedules) {
      setSchedules(JSON.parse(savedSchedules));
    }
  }, []);

  // Save to localStorage whenever schedules change
  useEffect(() => {
    localStorage.setItem('ring-schedules', JSON.stringify(schedules));
  }, [schedules]);

  const addSchedule = () => {
    if (newSchedule.title && newSchedule.startTime && newSchedule.endTime) {
      const schedule = {
        id: Date.now(),
        ...newSchedule,
        createdAt: new Date().toISOString()
      };
      setSchedules([...schedules, schedule]);
      setNewSchedule({
        title: '',
        day: 'monday',
        startTime: '',
        endTime: '',
        description: ''
      });
      showNotification('Schedule added successfully!');
    }
  };

  const deleteSchedule = (id) => {
    setSchedules(schedules.filter(schedule => schedule.id !== id));
  };

  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addSchedule();
    }
  };

  const getSchedulesForDay = (day) => {
    return schedules.filter(schedule => schedule.day === day).sort((a, b) => a.startTime.localeCompare(b.startTime));
  };

  return (
    <div className="main-content">
      {notification && (
        <div className="notification">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Calendar size={16} />
            {notification}
          </div>
        </div>
      )}

      <div className="scheduler-container">
        <div className="card">
          <h2 style={{ marginBottom: '1.5rem' }}>Add New Schedule</h2>

          <div className="schedule-form">
            <input
              type="text"
              className="schedule-input"
              placeholder="Schedule title (e.g., Math Lecture)"
              value={newSchedule.title}
              onChange={(e) => setNewSchedule({ ...newSchedule, title: e.target.value })}
              onKeyPress={handleKeyPress}
            />

            <select
              className="schedule-select"
              value={newSchedule.day}
              onChange={(e) => setNewSchedule({ ...newSchedule, day: e.target.value })}
            >
              {daysOfWeek.map(day => (
                <option key={day} value={day}>
                  {day.charAt(0).toUpperCase() + day.slice(1)}
                </option>
              ))}
            </select>

            <div className="time-inputs">
              <input
                type="time"
                className="schedule-time-input"
                value={newSchedule.startTime}
                onChange={(e) => setNewSchedule({ ...newSchedule, startTime: e.target.value })}
              />
              <span style={{ margin: '0 0.5rem', color: 'var(--text-secondary)' }}>to</span>
              <input
                type="time"
                className="schedule-time-input"
                value={newSchedule.endTime}
                onChange={(e) => setNewSchedule({ ...newSchedule, endTime: e.target.value })}
              />
            </div>

            <textarea
              className="schedule-textarea"
              placeholder="Optional description"
              value={newSchedule.description}
              onChange={(e) => setNewSchedule({ ...newSchedule, description: e.target.value })}
              rows="3"
            />

            <button className="btn btn-primary" onClick={addSchedule}>
              <Plus size={20} />
              Add Schedule
            </button>
          </div>
        </div>

        <div className="schedule-week">
          {daysOfWeek.map(day => {
            const daySchedules = getSchedulesForDay(day);
            return (
              <div key={day} className="day-card card">
                <h3 style={{ marginBottom: '1rem', textAlign: 'center', textTransform: 'capitalize' }}>
                  {day}
                </h3>

                {daySchedules.length === 0 ? (
                  <p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem' }}>
                    No schedules for {day}
                  </p>
                ) : (
                  <div className="day-schedules">
                    {daySchedules.map(schedule => (
                      <div key={schedule.id} className="schedule-item">
                        <div className="schedule-header">
                          <h4>{schedule.title}</h4>
                          <button
                            className="btn"
                            onClick={() => deleteSchedule(schedule.id)}
                            style={{ padding: '0.25rem', marginLeft: 'auto' }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <div className="schedule-time">
                          <Clock size={14} />
                          <span>{schedule.startTime} - {schedule.endTime}</span>
                        </div>
                        {schedule.description && (
                          <p className="schedule-description">{schedule.description}</p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Scheduler;
