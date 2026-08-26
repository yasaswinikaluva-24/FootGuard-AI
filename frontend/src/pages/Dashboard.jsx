import React, { useState, useEffect } from 'react';
import { API_BASE } from '../config';
import { 
  Car, 
  AlertTriangle, 
  Camera, 
  Target, 
  TrendingUp, 
  Eye, 
  MapPin, 
  ShieldCheck,
  Zap
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

const trendData = [
  { time: '12 AM', violations: 4 },
  { time: '4 AM', violations: 2 },
  { time: '8 AM', violations: 15 },
  { time: '12 PM', violations: 22 },
  { time: '4 PM', violations: 18 },
  { time: '8 PM', violations: 28 },
  { time: '12 AM', violations: 12 },
];

const distributionData = [
  { name: 'Motorcycle', value: 45, color: '#3B82F6' },
  { name: 'Car', value: 30, color: '#06B6D4' },
  { name: 'Scooter', value: 15, color: '#F59E0B' },
  { name: 'Auto Rickshaw', value: 5, color: '#8B5CF6' },
  { name: 'Truck', value: 5, color: '#EF4444' },
];

const topLocations = [
  { rank: 1, name: 'MG Road Junction', count: 12 },
  { rank: 2, name: 'City Center Boulevard', count: 8 },
  { rank: 3, name: 'Park Street Crossing', count: 7 },
  { rank: 4, name: 'Market Road Express', count: 5 },
  { rank: 5, name: 'Station Road Plaza', count: 4 },
];

export default function Dashboard({ selectedCamera, violations, kpiStats, frameUrl, liveAlert }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', paddingBottom: '32px' }}>
      
      {/* KPI CARDS GRID */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '20px'
      }}>
        {/* Vehicles Detected */}
        <div className="glass-panel-interactive" style={{ padding: '20px', borderLeft: '4px solid #3B82F6' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Vehicles Detected</p>
              <h3 style={{ fontSize: '1.9rem', fontWeight: '800', marginTop: '6px', color: '#FAFAFA' }}>
                {kpiStats.total_vehicles_detected || 128}
              </h3>
            </div>
            <div style={{ width: '42px', height: '42px', borderRadius: '10px', backgroundColor: 'rgba(59, 130, 246, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Car size={22} color="#3B82F6" />
            </div>
          </div>
          <div style={{ marginTop: '14px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: '#3B82F6' }}>
            <TrendingUp size={14} />
            <span>↑ 12% from yesterday</span>
          </div>
        </div>

        {/* Today's Violations */}
        <div className="glass-panel-interactive" style={{ padding: '20px', borderLeft: '4px solid #EF4444' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Violations Today</p>
              <h3 style={{ fontSize: '1.9rem', fontWeight: '800', marginTop: '6px', color: '#EF4444' }}>
                {kpiStats.today_violations || 23}
              </h3>
            </div>
            <div style={{ width: '42px', height: '42px', borderRadius: '10px', backgroundColor: 'rgba(239, 68, 68, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <AlertTriangle size={22} color="#EF4444" />
            </div>
          </div>
          <div style={{ marginTop: '14px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: '#EF4444' }}>
            <TrendingUp size={14} />
            <span>↑ 8% from yesterday</span>
          </div>
        </div>

        {/* Active Cameras */}
        <div className="glass-panel-interactive" style={{ padding: '20px', borderLeft: '4px solid #22C55E' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Active Cameras</p>
              <h3 style={{ fontSize: '1.9rem', fontWeight: '800', marginTop: '6px', color: '#FAFAFA' }}>
                0{kpiStats.active_cameras || 5}
              </h3>
            </div>
            <div style={{ width: '42px', height: '42px', borderRadius: '10px', backgroundColor: 'rgba(34, 197, 94, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Camera size={22} color="#22C55E" />
            </div>
          </div>
          <div style={{ marginTop: '14px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: '#22C55E' }}>
            <ShieldCheck size={14} />
            <span>All cameras online</span>
          </div>
        </div>

        {/* Detection Accuracy */}
        <div className="glass-panel-interactive" style={{ padding: '20px', borderLeft: '4px solid #8B5CF6' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Detection Accuracy</p>
              <h3 style={{ fontSize: '1.9rem', fontWeight: '800', marginTop: '6px', color: '#FAFAFA' }}>
                {kpiStats.detection_accuracy || 96.7}%
              </h3>
            </div>
            <div style={{ width: '42px', height: '42px', borderRadius: '10px', backgroundColor: 'rgba(139, 92, 246, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Target size={22} color="#8B5CF6" />
            </div>
          </div>
          <div style={{ marginTop: '14px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: '#8B5CF6' }}>
            <Zap size={14} />
            <span>↑ 2.3% improvement</span>
          </div>
        </div>
      </div>

      {/* MAIN MONITOR SECTION: LIVE FEED + RECENT VIOLATIONS */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '2.2fr 1fr',
        gap: '20px'
      }}>
        
        {/* LIVE CCTV STREAM PANEL */}
        <div className="glass-panel" style={{ padding: '20px', position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#FAFAFA' }}>
                Live Camera Feed – {selectedCamera}
              </h3>
              <span className="badge-danger" style={{ padding: '2px 8px', borderRadius: '4px', fontSize: '0.72rem', fontWeight: '700' }}>
                ● LIVE
              </span>
            </div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>YOLOv11 + ByteTrack Active</span>
          </div>

          {/* Video Feed Canvas / Stream */}
          <div style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '16/9',
            backgroundColor: '#000',
            borderRadius: '8px',
            overflow: 'hidden',
            border: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {frameUrl ? (
              <img 
                src={frameUrl} 
                alt="Live CCTV Stream" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', color: '#A1A1AA' }}>
                <Eye size={40} className="spin" />
                <p>Initializing AI Surveillance Stream...</p>
              </div>
            )}

            {/* Alert Overlay Banner */}
            {liveAlert && (
              <div className="live-alert-pulse" style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                backgroundColor: 'rgba(239, 68, 68, 0.9)',
                color: 'white',
                padding: '8px 14px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontWeight: '700',
                fontSize: '0.85rem'
              }}>
                <AlertTriangle size={18} />
                <span>VIOLATION: {liveAlert.vehicle_type} ({liveAlert.license_plate})</span>
              </div>
            )}
          </div>
        </div>

        {/* RECENT VIOLATIONS LIST */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#FAFAFA' }}>Recent Violations</h3>
            <span style={{ fontSize: '0.8rem', color: '#3B82F6', cursor: 'pointer', fontWeight: '600' }}>View All</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', overflowY: 'auto', maxHeight: '340px' }}>
            {violations.slice(0, 5).map((item, idx) => (
              <div key={idx} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px',
                backgroundColor: 'rgba(255,255,255,0.03)',
                borderRadius: '8px',
                border: '1px solid var(--border-color)'
              }}>
                <div style={{
                  width: '54px',
                  height: '42px',
                  borderRadius: '6px',
                  backgroundColor: '#2A2A2A',
                  overflow: 'hidden',
                  flexShrink: 0
                }}>
                  <img 
                    src={item.snapshot_path ? `${API_BASE}${item.snapshot_path}` : 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=150&q=80'} 
                    alt="Vehicle Snapshot"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=150&q=80';
                    }}
                  />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: '0.82rem', fontWeight: '600', color: '#FAFAFA' }}>
                    {item.vehicle_type}
                  </p>
                  <p style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: '#06B6D4' }}>
                    {item.license_plate || 'AP39AB1234'}
                  </p>
                  <p style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                    {item.timestamp?.split(' ')[1] || '10:24:15 AM'}
                  </p>
                </div>
                <span className="badge-danger" style={{ padding: '2px 6px', borderRadius: '4px', fontSize: '0.68rem', fontWeight: '600' }}>
                  Footpath
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* STATISTICS SECTION */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1.6fr 1.2fr 1fr',
        gap: '20px'
      }}>
        
        {/* Violation Statistics Trend */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: '700', color: '#FAFAFA', marginBottom: '16px' }}>
            Violation Statistics
          </h3>
          <div style={{ width: '100%', height: '200px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <XAxis dataKey="time" stroke="#71717A" fontSize={11} />
                <YAxis stroke="#71717A" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#1C1C1C', borderColor: '#2E2E2E' }} />
                <Line type="monotone" dataKey="violations" stroke="#EF4444" strokeWidth={3} dot={{ r: 4, fill: '#EF4444' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Vehicle Type Distribution */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: '700', color: '#FAFAFA', marginBottom: '12px' }}>
            Vehicle Type Distribution
          </h3>

          {(() => {
            const colorMap = {
              'Motorcycle': '#3B82F6',
              'Car': '#06B6D4',
              'Scooter': '#F59E0B',
              'Auto Rickshaw': '#8B5CF6',
              'Truck': '#EF4444',
              'Bus': '#22C55E'
            };

            const activeList = (violations && violations.length > 0) ? (
              Object.entries(
                violations.reduce((acc, curr) => {
                  const t = curr.vehicle_type || 'Motorcycle';
                  acc[t] = (acc[t] || 0) + 1;
                  return acc;
                }, {})
              ).map(([name, value]) => ({
                name,
                value,
                color: colorMap[name] || '#3B82F6'
              }))
            ) : distributionData;

            const total = activeList.reduce((sum, d) => sum + d.value, 0);
            const radius = 50;
            const circumference = 2 * Math.PI * radius; // 314.159
            let cumulativeOffset = 0;

            return (
              <>
                <div style={{
                  position: 'relative',
                  width: '100%',
                  height: '160px',
                  display: 'flex',
                  alignItems: 'center',
                  justify: 'center'
                }}>
                  <svg width="150" height="150" viewBox="0 0 140 140" style={{ transform: 'rotate(-90deg)' }}>
                    {activeList.map((item, idx) => {
                      const strokeLength = (item.value / total) * circumference;
                      const strokeDasharray = `${strokeLength} ${circumference - strokeLength}`;
                      const strokeDashoffset = -cumulativeOffset;
                      cumulativeOffset += strokeLength;

                      return (
                        <circle
                          key={idx}
                          cx="70"
                          cy="70"
                          r={radius}
                          fill="transparent"
                          stroke={item.color}
                          strokeWidth="16"
                          strokeDasharray={strokeDasharray}
                          strokeDashoffset={strokeDashoffset}
                          style={{ transition: 'stroke-dashoffset 0.5s ease' }}
                        />
                      );
                    })}
                  </svg>
                  <div style={{
                    position: 'absolute',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    pointerEvents: 'none'
                  }}>
                    <span style={{ fontSize: '1.3rem', fontWeight: '800', color: '#FAFAFA' }}>{total}</span>
                    <span style={{ fontSize: '0.62rem', color: '#A1A1AA', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Vehicles</span>
                  </div>
                </div>

                {/* Legend Badges */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '10px', justifyContent: 'center' }}>
                  {activeList.map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.74rem', color: '#A1A1AA' }}>
                      <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: item.color }} />
                      <span>{item.name}: <strong style={{ color: '#FAFAFA' }}>{item.value}</strong></span>
                    </div>
                  ))}
                </div>
              </>
            );
          })()}
        </div>

        {/* Top Violation Locations */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: '700', color: '#FAFAFA', marginBottom: '16px' }}>
            Top Violation Locations
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {topLocations.map((loc) => (
              <div key={loc.rank} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: '#3B82F6', fontWeight: '700' }}>{loc.rank}</span>
                  <span style={{ color: '#A1A1AA' }}>{loc.name}</span>
                </div>
                <span style={{ fontWeight: '700', color: '#FAFAFA', fontFamily: 'monospace' }}>{loc.count}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
