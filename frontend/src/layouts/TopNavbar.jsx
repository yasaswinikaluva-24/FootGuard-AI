import React, { useState, useEffect } from 'react';
import { Bell, Camera, User, Clock } from 'lucide-react';

export default function TopNavbar({ activePage, selectedCamera, setSelectedCamera, unreadAlertsCount, userName = 'K.Sudha Yasaswini' }) {
  const [timeStr, setTimeStr] = useState('');
  
  const getInitials = (name) => {
    if (!name) return 'KSY';
    const parts = name.replace(/[^a-zA-Z\s]/g, '').trim().split(/\s+/);
    if (parts.length >= 3) return (parts[0][0] + parts[1][0] + parts[2][0]).toUpperCase();
    if (parts.length === 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return name.slice(0, 3).toUpperCase();
  };

  const initials = getInitials(userName);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const getTitle = () => {
    switch (activePage) {
      case 'dashboard': return 'Dashboard Overview';
      case 'live-monitor': return 'Live CCTV Camera Monitor';
      case 'violations': return 'Violation Detection Log';
      case 'vehicles': return 'Tracked Vehicles Analytics';
      case 'cameras': return 'Camera Network Configuration';
      case 'reports': return 'Surveillance Reports & Analytics';
      case 'alerts': return 'Real-Time Alert Feed';
      case 'settings': return 'System Settings & AI Parameters';
      case 'profile': return 'User Administrator Profile';
      default: return 'FootGuard AI Surveillance';
    }
  };

  return (
    <header style={{
      height: '70px',
      borderBottom: '1px solid var(--border-color)',
      backgroundColor: 'rgba(20, 20, 20, 0.8)',
      backdropFilter: 'blur(10px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 28px',
      position: 'sticky',
      top: 0,
      zIndex: 40
    }}>
      {/* Title */}
      <div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#FAFAFA' }}>{getTitle()}</h2>
        <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
          Real-time vehicle detection and footpath boundary violation enforcement
        </p>
      </div>

      {/* Right Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        {/* Camera Selector */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          background: '#1C1C1C',
          border: '1px solid var(--border-color)',
          padding: '6px 12px',
          borderRadius: '8px'
        }}>
          <Camera size={16} color="#06B6D4" />
          <select 
            value={selectedCamera}
            onChange={(e) => setSelectedCamera(e.target.value)}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#FAFAFA',
              fontSize: '0.85rem',
              fontWeight: '500',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            <option value="CAM-01" style={{ background: '#1C1C1C' }}>Camera 01 - MG Road</option>
            <option value="CAM-02" style={{ background: '#1C1C1C' }}>Camera 02 - City Center</option>
            <option value="CAM-03" style={{ background: '#1C1C1C' }}>Camera 03 - Park Street</option>
            <option value="CAM-04" style={{ background: '#1C1C1C' }}>Camera 04 - Market Road</option>
          </select>
        </div>

        {/* Live Clock */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          background: '#1C1C1C',
          border: '1px solid var(--border-color)',
          padding: '6px 12px',
          borderRadius: '8px',
          fontSize: '0.85rem',
          color: '#A1A1AA'
        }}>
          <Clock size={15} color="#3B82F6" />
          <span style={{ fontFamily: 'monospace', fontWeight: '600', color: '#FAFAFA' }}>{timeStr}</span>
        </div>

        {/* Notification Bell */}
        <div style={{ position: 'relative', cursor: 'pointer' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '8px',
            background: '#1C1C1C',
            border: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Bell size={18} color="#FAFAFA" />
          </div>
          {unreadAlertsCount > 0 && (
            <span style={{
              position: 'absolute',
              top: '-4px',
              right: '-4px',
              backgroundColor: '#EF4444',
              color: 'white',
              fontSize: '0.68rem',
              fontWeight: '700',
              width: '18px',
              height: '18px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 8px #EF4444'
            }}>
              {unreadAlertsCount}
            </span>
          )}
        </div>

        {/* Admin Profile */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          paddingLeft: '12px',
          borderLeft: '1px solid var(--border-color)'
        }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: '700',
            fontSize: '0.85rem',
            color: '#FFF'
          }}>
            {initials}
          </div>
          <div>
            <p style={{ fontSize: '0.85rem', fontWeight: '600', color: '#FAFAFA' }}>{userName}</p>
            <p style={{ fontSize: '0.7rem', color: '#22C55E' }}>Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}
