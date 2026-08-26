import React from 'react';
import { 
  LayoutDashboard, 
  Video, 
  AlertTriangle, 
  Car, 
  Camera, 
  BarChart3, 
  Bell, 
  Settings, 
  User, 
  ShieldAlert,
  LogOut
} from 'lucide-react';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'live-monitor', label: 'Live Monitor', icon: Video },
  { id: 'violations', label: 'Violations', icon: AlertTriangle },
  { id: 'vehicles', label: 'Vehicles', icon: Car },
  { id: 'cameras', label: 'Cameras', icon: Camera },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
  { id: 'alerts', label: 'Alerts', icon: Bell },
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'profile', label: 'Profile', icon: User },
];

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <aside style={{
      width: '260px',
      backgroundColor: 'var(--bg-sidebar)',
      borderRight: '1px solid var(--border-color)',
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      position: 'sticky',
      top: 0,
      zIndex: 50
    }}>
      {/* Brand Header */}
      <div style={{
        padding: '24px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        borderBottom: '1px solid var(--border-color)'
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '10px',
          background: 'linear-gradient(135deg, #3B82F6 0%, #06B6D4 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 15px rgba(6, 182, 212, 0.4)'
        }}>
          <ShieldAlert size={24} color="#FFF" />
        </div>
        <div>
          <h1 style={{ fontSize: '1.15rem', fontWeight: '800', letterSpacing: '0.5px', color: '#FAFAFA' }}>
            FootGuard <span style={{ color: '#3B82F6' }}>AI</span>
          </h1>
          <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: '500' }}>
            Smart City Surveillance
          </p>
        </div>
      </div>

      {/* Navigation List */}
      <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                padding: '12px 16px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: isActive ? 'rgba(59, 130, 246, 0.15)' : 'transparent',
                color: isActive ? '#3B82F6' : 'var(--text-secondary)',
                fontWeight: isActive ? '600' : '400',
                fontSize: '0.92rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                textAlign: 'left',
                borderLeft: isActive ? '3px solid #3B82F6' : '3px solid transparent'
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.04)';
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <Icon size={19} color={isActive ? '#3B82F6' : '#A1A1AA'} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* System Footer Status */}
      <div style={{
        padding: '16px 20px',
        borderTop: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#22C55E', boxShadow: '0 0 8px #22C55E' }} />
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>System Active</span>
        </div>
        <LogOut size={16} color="var(--text-muted)" style={{ cursor: 'pointer' }} />
      </div>
    </aside>
  );
}
