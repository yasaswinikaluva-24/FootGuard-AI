import React, { useState, useEffect } from 'react';
import { Camera, Eye, RefreshCw, AlertTriangle } from 'lucide-react';
import { WS_BASE } from '../config';

const cameraGrid = [
  { id: "CAM-01", name: "MG Road Junction", location: "MG Road North Footpath", status: "Online", fps: 30 },
  { id: "CAM-02", name: "City Center Boulevard", location: "City Center West Corridor", status: "Online", fps: 30 },
  { id: "CAM-03", name: "Park Street Crossing", location: "Park Street East Sidewalk", status: "Online", fps: 28 },
  { id: "CAM-04", name: "Market Road Express", location: "Market Road South Passage", status: "Online", fps: 30 },
];

export default function LiveMonitor({ selectedCamera, setSelectedCamera, frameUrl }) {
  const [camFrames, setCamFrames] = useState({});

  useEffect(() => {
    // Connect WebSocket for all 4 camera streams simultaneously
    const sockets = {};
    cameraGrid.forEach(cam => {
      try {
        const ws = new WebSocket(`${WS_BASE}/ws/stream/${cam.id}`);
        ws.onmessage = (evt) => {
          const data = JSON.parse(evt.data);
          if (data.type === 'frame') {
            setCamFrames(prev => ({ ...prev, [cam.id]: data.frame }));
          }
        };
        sockets[cam.id] = ws;
      } catch (err) {
        console.error("WS error:", err);
      }
    });

    return () => {
      Object.values(sockets).forEach(ws => ws.close());
    };
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', paddingBottom: '32px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#FAFAFA' }}>4-Camera CCTV Multi-Stream Grid</h3>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Live real video feeds loaded from camera files (cam1.mp4, cam2.mp4, cam3.mp4)</p>
        </div>
        <button className="btn-secondary" onClick={() => window.location.reload()}>
          <RefreshCw size={15} />
          <span>Refresh Feeds</span>
        </button>
      </div>

      {/* Grid of 4 cameras */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '20px'
      }}>
        {cameraGrid.map((cam) => {
          const isSelected = selectedCamera === cam.id;
          const currentFrame = camFrames[cam.id] || (isSelected ? frameUrl : null);

          return (
            <div 
              key={cam.id} 
              className="glass-panel"
              onClick={() => setSelectedCamera(cam.id)}
              style={{
                padding: '16px',
                border: isSelected ? '2px solid #3B82F6' : '1px solid var(--border-color)',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Camera size={18} color="#06B6D4" />
                  <span style={{ fontWeight: '700', fontSize: '0.92rem', color: '#FAFAFA' }}>{cam.name} ({cam.id})</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '0.75rem', color: '#22C55E', fontWeight: '600' }}>● {cam.status}</span>
                  <span style={{ fontSize: '0.75rem', color: '#A1A1AA', fontFamily: 'monospace' }}>{cam.fps} FPS</span>
                </div>
              </div>

              {/* Feed Display Container */}
              <div style={{
                position: 'relative',
                width: '100%',
                aspectRatio: '16/9',
                backgroundColor: '#000',
                borderRadius: '8px',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {currentFrame ? (
                  <img src={currentFrame} alt={cam.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', color: '#71717A' }}>
                    <Eye size={32} />
                    <span style={{ fontSize: '0.8rem' }}>Loading {cam.name} Video...</span>
                  </div>
                )}
                {isSelected && (
                  <div style={{
                    position: 'absolute',
                    bottom: '10px',
                    left: '10px',
                    backgroundColor: 'rgba(59, 130, 246, 0.85)',
                    padding: '4px 10px',
                    borderRadius: '4px',
                    fontSize: '0.72rem',
                    color: '#FFF',
                    fontWeight: '700'
                  }}>
                    ACTIVE DISPLAY
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
