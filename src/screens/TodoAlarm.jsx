import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Bell, Check, X } from 'lucide-react';

const TodoAlarm = () => {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [alarms, setAlarms] = useState([]);
  const [newAlarmTime, setNewAlarmTime] = useState('');
  const [notification, setNotification] = useState(null);

  // Load from localStorage on component mount
  useEffect(() => {
    const savedTodos = localStorage.getItem('ring-todos');
    const savedAlarms = localStorage.getItem('ring-alarms');
    
    if (savedTodos) setTodos(JSON.parse(savedTodos));
    if (savedAlarms) setAlarms(JSON.parse(savedAlarms));
  }, []);

  // Save to localStorage whenever todos or alarms change
  useEffect(() => {
    localStorage.setItem('ring-todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem('ring-alarms', JSON.stringify(alarms));
  }, [alarms]);

  // Alarm checking interval
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const currentTime = now.toTimeString().slice(0, 5);
      
      alarms.forEach(alarm => {
        if (alarm.time === currentTime && !alarm.triggered) {
          // Trigger alarm
          showNotification(`Alarm: ${alarm.label || 'Reminder'}`);
          playAlarmSound();
          
          // Mark as triggered
          setAlarms(prev => prev.map(a => 
            a.id === alarm.id ? { ...a, triggered: true } : a
          ));
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [alarms]);

  const addTodo = () => {
    if (newTodo.trim()) {
      const todo = {
        id: Date.now(),
        text: newTodo.trim(),
        completed: false,
        createdAt: new Date().toISOString()
      };
      setTodos([...todos, todo]);
      setNewTodo('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const addAlarm = () => {
    if (newAlarmTime) {
      const alarm = {
        id: Date.now(),
        time: newAlarmTime,
        label: `Alarm ${alarms.length + 1}`,
        triggered: false
      };
      setAlarms([...alarms, alarm]);
      setNewAlarmTime('');
      showNotification('Alarm set successfully!');
    }
  };

  const deleteAlarm = (id) => {
    setAlarms(alarms.filter(alarm => alarm.id !== id));
  };

  const playAlarmSound = () => {
    // Create a simple alarm sound using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.frequency.setValueAtTime(600, audioContext.currentTime + 0.1);
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 1);
  };

  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  return (
    <div className="main-content">
      {notification && (
        <div className="notification">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Bell size={16} />
            {notification}
          </div>
        </div>
      )}
      
      <div className="todo-container">
        <div className="card">
          <h2 style={{ marginBottom: '1.5rem' }}>To-Do List</h2>
          
          <div className="todo-input-group">
            <input
              type="text"
              className="todo-input"
              placeholder="Add a new task..."
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <button className="btn btn-primary" onClick={addTodo}>
              <Plus size={20} />
            </button>
          </div>

          <div className="todo-list">
            {todos.map(todo => (
              <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                <input
                  type="checkbox"
                  className="todo-checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span className="todo-text">{todo.text}</span>
                <div className="todo-actions">
                  <button 
                    className="btn" 
                    onClick={() => deleteTodo(todo.id)}
                    style={{ padding: '0.5rem' }}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
            {todos.length === 0 && (
              <p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem' }}>
                No tasks yet. Add your first task above!
              </p>
            )}
          </div>
        </div>

        <div className="card alarm-section">
          <h2 style={{ marginBottom: '1.5rem' }}>Alarms</h2>
          
          <div className="alarm-input-group">
            <input
              type="time"
              className="alarm-input"
              value={newAlarmTime}
              onChange={(e) => setNewAlarmTime(e.target.value)}
            />
            <button className="btn btn-primary" onClick={addAlarm}>
              <Plus size={20} />
            </button>
          </div>

          <div className="alarm-list">
            {alarms.map(alarm => (
              <div key={alarm.id} className="alarm-item">
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '600', fontSize: '1.1rem' }}>
                    {alarm.time}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    {alarm.label}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  {alarm.triggered && <Bell size={16} color="var(--accent-color)" />}
                  <button 
                    className="btn" 
                    onClick={() => deleteAlarm(alarm.id)}
                    style={{ padding: '0.5rem' }}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
            {alarms.length === 0 && (
              <p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem' }}>
                No alarms set. Add your first alarm above!
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TodoAlarm;