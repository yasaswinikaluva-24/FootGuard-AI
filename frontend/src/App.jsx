import React, { useState, useEffect } from 'react';
import Sidebar from './layouts/Sidebar';
import TopNavbar from './layouts/TopNavbar';
import Dashboard from './pages/Dashboard';
import LiveMonitor from './pages/LiveMonitor';
import Violations from './pages/Violations';
import Vehicles from './pages/Vehicles';
import Cameras from './pages/Cameras';
import Reports from './pages/Reports';
import Alerts from './pages/Alerts';
import Settings from './pages/Settings';
import Profile from './pages/Profile';
import { API_BASE, WS_BASE } from './config';

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [selectedCamera, setSelectedCamera] = useState('CAM-01');
  const [violations, setViolations] = useState([]);
  const [kpiStats, setKpiStats] = useState({});
  const [frameUrl, setFrameUrl] = useState('');
  const [liveAlert, setLiveAlert] = useState(null);
  const [userName, setUserName] = useState(() => localStorage.getItem('footguard_user_name') || 'K.Sudha Yasaswini');

  const handleUpdateUserName = (newName) => {
    setUserName(newName);
    localStorage.setItem('footguard_user_name', newName);
  };

  // Fetch REST API Data
  const fetchData = () => {
    fetch(`${API_BASE}/api/violations`)
      .then(res => res.json())
      .then(data => setViolations(data))
      .catch(err => console.log('REST fetch error:', err));

    fetch(`${API_BASE}/api/stats/kpis`)
      .then(res => res.json())
      .then(data => setKpiStats(data))
      .catch(err => console.log('KPI fetch error:', err));
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  // WebSocket Live Video Stream
  useEffect(() => {
    let ws;
    try {
      ws = new WebSocket(`${WS_BASE}/ws/stream/${selectedCamera}`);
      ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        if (data.type === 'frame') {
          setFrameUrl(data.frame);
          if (data.active_violations && data.active_violations.length > 0) {
            const latest = data.active_violations[0];
            setLiveAlert(latest);
            setTimeout(() => setLiveAlert(null), 4000);
            fetchData();
          }
        }
      };
    } catch (err) {
      console.log("WebSocket connection error:", err);
    }

    return () => {
      if (ws) ws.close();
    };
  }, [selectedCamera]);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg-main)' }}>
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <TopNavbar 
          activePage={activePage} 
          selectedCamera={selectedCamera} 
          setSelectedCamera={setSelectedCamera}
          unreadAlertsCount={violations.length}
          userName={userName}
        />
        
        <main style={{ flex: 1, padding: '28px', overflowY: 'auto' }}>
          {activePage === 'dashboard' && (
            <Dashboard 
              selectedCamera={selectedCamera} 
              violations={violations} 
              kpiStats={kpiStats} 
              frameUrl={frameUrl}
              liveAlert={liveAlert}
            />
          )}
          {activePage === 'live-monitor' && (
            <LiveMonitor 
              selectedCamera={selectedCamera} 
              setSelectedCamera={setSelectedCamera} 
              frameUrl={frameUrl} 
            />
          )}
          {activePage === 'violations' && <Violations violations={violations} />}
          {activePage === 'vehicles' && <Vehicles />}
          {activePage === 'cameras' && <Cameras />}
          {activePage === 'reports' && <Reports />}
          {activePage === 'alerts' && <Alerts violations={violations} />}
          {activePage === 'settings' && <Settings />}
          {activePage === 'profile' && <Profile userName={userName} onUpdateUserName={handleUpdateUserName} />}
        </main>
      </div>
    </div>
  );
}
