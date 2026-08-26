import React from 'react';
import { Car, ShieldCheck, Cpu } from 'lucide-react';

const vehicleCategories = [
  { type: "Motorcycle", count: 48, speedAvg: "38 km/h", risk: "High", color: "#3B82F6" },
  { type: "Car", count: 32, speedAvg: "42 km/h", risk: "Medium", color: "#06B6D4" },
  { type: "Scooter", count: 18, speedAvg: "32 km/h", risk: "High", color: "#F59E0B" },
  { type: "Auto Rickshaw", count: 8, speedAvg: "28 km/h", risk: "High", color: "#8B5CF6" },
  { type: "Truck", count: 4, speedAvg: "25 km/h", risk: "Severe", color: "#EF4444" },
  { type: "Bus", count: 2, speedAvg: "22 km/h", risk: "Severe", color: "#EF4444" },
];

export default function Vehicles() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', paddingBottom: '32px' }}>
      <div>
        <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#FAFAFA' }}>Tracked Vehicle Intelligence</h3>
        <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Categorized AI detection models & footprint analysis</p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '20px'
      }}>
        {vehicleCategories.map((v, idx) => (
          <div key={idx} className="glass-panel-interactive" style={{ padding: '20px', borderTop: `4px solid ${v.color}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ fontSize: '1.1rem', fontWeight: '700', color: '#FAFAFA' }}>{v.type}</span>
              <Car color={v.color} size={22} />
            </div>
            <p style={{ fontSize: '1.8rem', fontWeight: '800', color: '#FAFAFA', marginBottom: '8px' }}>{v.count}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#A1A1AA' }}>
              <span>Avg Speed: {v.speedAvg}</span>
              <span style={{ color: v.color, fontWeight: '600' }}>Risk: {v.risk}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
