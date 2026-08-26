import React from 'react';
import { Camera, ShieldCheck, MapPin, Sliders } from 'lucide-react';

const camerasList = [
  { id: "CAM-01", name: "MG Road Junction", location: "MG Road North Footpath", status: "Online", fps: 30, polygon: "Polygon [[50,200],[600,200],[620,340],[30,340]]" },
  { id: "CAM-02", name: "City Center Boulevard", location: "City Center West Corridor", status: "Online", fps: 30, polygon: "Polygon [[40,180],[580,180],[600,320],[20,320]]" },
  { id: "CAM-03", name: "Park Street Crossing", location: "Park Street East Sidewalk", status: "Online", fps: 28, polygon: "Polygon [[80,220],[610,220],[630,350],[60,350]]" },
  { id: "CAM-04", name: "Market Road Express", location: "Market Road South Passage", status: "Online", fps: 30, polygon: "Polygon [[60,190],[590,190],[610,330],[40,330]]" },
  { id: "CAM-05", name: "Station Road Plaza", location: "Station Road Main Sidewalk", status: "Online", fps: 29, polygon: "Polygon [[50,170],[570,170],[590,310],[30,310]]" }
];

export default function Cameras() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', paddingBottom: '32px' }}>
      <div>
        <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#FAFAFA' }}>Camera Network & Polygon ROI Configuration</h3>
        <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Configured Footpath Polygon Boundaries per Camera Stream</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
        {camerasList.map((cam) => (
          <div key={cam.id} className="glass-panel" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Camera color="#06B6D4" size={20} />
                <h4 style={{ fontSize: '1rem', fontWeight: '700', color: '#FAFAFA' }}>{cam.name}</h4>
              </div>
              <span className="badge-success" style={{ padding: '2px 8px', borderRadius: '4px', fontSize: '0.72rem' }}>
                ● {cam.status}
              </span>
            </div>
            
            <p style={{ fontSize: '0.82rem', color: '#A1A1AA', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <MapPin size={14} color="#F59E0B" />
              <span>{cam.location}</span>
            </p>

            <div style={{ backgroundColor: 'rgba(0,0,0,0.4)', padding: '10px', borderRadius: '6px', fontSize: '0.75rem', fontFamily: 'monospace', color: '#3B82F6', marginBottom: '14px' }}>
              {cam.polygon}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.78rem', color: '#71717A' }}>FPS: {cam.fps} FPS</span>
              <button className="btn-secondary" style={{ padding: '4px 10px', fontSize: '0.75rem' }}>
                <Sliders size={13} />
                <span>Adjust ROI</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
