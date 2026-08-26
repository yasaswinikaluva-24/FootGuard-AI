import React from 'react';
import { Bell, AlertTriangle, CheckCircle, ShieldAlert } from 'lucide-react';

export default function Alerts({ violations }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', paddingBottom: '32px' }}>
      <div>
        <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#FAFAFA' }}>Real-Time Alert Feed</h3>
        <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Instant notification logs generated on footpath breach</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {violations.map((alert, idx) => (
          <div key={idx} className="glass-panel" style={{ padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderLeft: '4px solid #EF4444' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '8px', backgroundColor: 'rgba(239,68,68,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <AlertTriangle size={20} color="#EF4444" />
              </div>
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#FAFAFA' }}>
                  Footpath Breach Detected: {alert.vehicle_type} ({alert.license_plate || 'AP39AB1234'})
                </h4>
                <p style={{ fontSize: '0.78rem', color: '#A1A1AA' }}>
                  Location: {alert.location} | Tracking ID: {alert.vehicle_tracking_id}
                </p>
              </div>
            </div>
            <span style={{ fontSize: '0.78rem', color: '#71717A', fontFamily: 'monospace' }}>{alert.timestamp}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
