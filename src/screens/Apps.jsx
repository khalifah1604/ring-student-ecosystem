import React from 'react';
import { 
  BookOpen, 
  Calendar, 
  MessageSquare, 
  FileText, 
  Library, 
  Users,
  Camera,
  Music,
  MapPin
} from 'lucide-react';

const Apps = () => {
  const apps = [
    { icon: BookOpen, name: 'Courses', description: 'Manage your courses' },
    { icon: Calendar, name: 'Schedule', description: 'Class timetable' },
    { icon: MessageSquare, name: 'Messenger', description: 'Campus chat' },
    { icon: FileText, name: 'Notes', description: 'Digital notebook' },
    { icon: Library, name: 'Library', description: 'Study resources' },
    { icon: Users, name: 'Groups', description: 'Study groups' },
    { icon: Camera, name: 'Campus TV', description: 'University media' },
    { icon: Music, name: 'Radio', description: 'Campus radio' },
    { icon: MapPin, name: 'Navigation', description: 'Campus map' },
  ];

  return (
    <div className="main-content">
      <div className="card">
        <h2 style={{ marginBottom: '2rem', textAlign: 'center' }}>Ring Ecosystem Apps</h2>
        <div className="apps-grid">
          {apps.map((app, index) => {
            const Icon = app.icon;
            return (
              <div key={index} className="app-card">
                <div className="app-icon">
                  <Icon size={24} />
                </div>
                <h4 style={{ marginBottom: '0.5rem' }}>{app.name}</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  {app.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Apps;