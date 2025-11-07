# TODO: Update Ring PWA with Scheduler and Notification Center

## 1. Configure PWA
- [x] Update vite.config.js to include vite-plugin-pwa plugin

## 2. Create New Screens
- [x] Create src/screens/Scheduler.jsx: Form to add/edit schedules (title, day, start/end time, description), display by day, localStorage 'ring-schedules'
- [x] Create src/screens/Notifications.jsx: Display notifications (title, type, timestamp, status), mark as read, clear all, localStorage 'ring-notifications'

## 3. Update App.jsx
- [x] Add 'scheduler' and 'notifications' to screenTitles
- [x] Add cases for 'scheduler' and 'notifications' in renderScreen()
- [x] Add notification checking useEffect: Check every minute for missed To-Dos (past due, not completed), triggered Alarms, upcoming/missed Schedules, add to notifications

## 4. Update Navbar.jsx
- [x] Change profile icon to circular User icon (white background)
- [x] Add Bell icon on right for notifications, onClick to set activeTab to 'notifications'

## 5. Update BottomNav.jsx
- [x] Add Scheduler icon (Calendar from lucide-react), update navItems to include scheduler (now 6 items, adjust layout if needed)

## 6. Update TodoAlarm.jsx
- [x] Add due time input to To-Do form, update todo object to include dueTime
- [x] Update localStorage saving to include dueTime
- [x] Add logic to check missed To-Dos in the notification checking

## 7. Update Home.jsx
- [x] Display upcoming schedules for today/tomorrow
- [x] Display missed To-Dos/Alarms
- [x] Link to respective screens

## 8. Add Notification Logic
- [x] For Schedules: Check every minute, if current time is within 5 minutes before start time, add upcoming notification; if past end time and not marked completed, add missed
- [x] For To-Dos: If past dueTime and not completed, add missed notification
- [x] For Alarms: When triggered, add notification
- [x] Notifications object: {id, title, type ('todo', 'schedule', 'alarm'), timestamp, status ('missed', 'upcoming', 'completed'), read: false}

## 9. Update CSS
- [x] Add styles for scheduler form, schedule list, notifications list
- [x] Ensure responsive design for new components
- [x] Update bottom nav for 6 items if needed

## 10. Add Splash Screen
- [x] Create SplashScreen component with "RING" name
- [x] Add splash screen state in App.jsx, show for 2-3 seconds on load
- [x] Style splash screen: full screen, black background, white "RING" text, fade out animation

## 11. Testing
- [ ] Test PWA installation
- [ ] Test notifications generation
- [ ] Test localStorage persistence
- [ ] Test responsive layout
- [ ] Test splash screen display and transition
