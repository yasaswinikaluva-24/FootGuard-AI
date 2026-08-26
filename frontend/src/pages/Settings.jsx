import React, { useState } from 'react';
import { Sliders, Save, Cpu, RotateCcw, Trash2 } from 'lucide-react';
import { API_BASE } from '../config';

export default function Settings() {
  const [confThresh, setConfThresh] = useState(0.50);
  const [iouThresh, setIouThresh] = useState(0.15);
  const [cooldown, setCooldown] = useState(45);
  const [savedMsg, setSavedMsg] = useState(false);
  const [resetMsg, setResetMsg] = useState(false);

  const handleSave = () => {
    fetch(`${API_BASE}/api/settings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        confidence_threshold: confThresh,
        iou_threshold: iouThresh,
        cooldown_seconds: cooldown
      })
    }).then(() => {
      setSavedMsg(true);
      setTimeout(() => setSavedMsg(false), 3000);
    }).catch(err => console.error(err));
  };

  const handleResetStorage = () => {
    fetch(`${API_BASE}/api/storage/reset`, {
      method: 'POST'
    }).then(() => {
      setResetMsg(true);
      setTimeout(() => setResetMsg(false), 4000);
    }).catch(err => console.error(err));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', paddingBottom: '32px' }}>
      <div>
        <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#FAFAFA' }}>AI Model & System Settings</h3>
        <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Tune vehicle detection sensitivity, polygon intersection, and OCR parameters</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '20px' }}>
        
        {/* Model Parameters */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h4 style={{ fontSize: '1rem', fontWeight: '700', color: '#FAFAFA', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sliders size={18} color="#3B82F6" />
            <span>Detection Pipeline Parameters</span>
          </h4>

          {/* Slider 1 */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', marginBottom: '8px' }}>
              <span style={{ color: '#FAFAFA' }}>YOLOv11 Detection Confidence Threshold:</span>
              <span style={{ color: '#3B82F6', fontWeight: '700', fontFamily: 'monospace' }}>{(confThresh * 100).toFixed(0)}%</span>
            </div>
            <input 
              type="range" 
              min="0.1" 
              max="0.9" 
              step="0.05"
              value={confThresh}
              onChange={(e) => setConfThresh(parseFloat(e.target.value))}
              style={{ width: '100%', accentColor: '#3B82F6', cursor: 'pointer' }}
            />
          </div>

          {/* Slider 2 */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', marginBottom: '8px' }}>
              <span style={{ color: '#FAFAFA' }}>Footpath Polygon Overlap Threshold (IoU):</span>
              <span style={{ color: '#06B6D4', fontWeight: '700', fontFamily: 'monospace' }}>{(iouThresh * 100).toFixed(0)}%</span>
            </div>
            <input 
              type="range" 
              min="0.05" 
              max="0.50" 
              step="0.05"
              value={iouThresh}
              onChange={(e) => setIouThresh(parseFloat(e.target.value))}
              style={{ width: '100%', accentColor: '#06B6D4', cursor: 'pointer' }}
            />
          </div>

          {/* Slider 3 */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', marginBottom: '8px' }}>
              <span style={{ color: '#FAFAFA' }}>Vehicle Violation Cooldown Period (sec):</span>
              <span style={{ color: '#F59E0B', fontWeight: '700', fontFamily: 'monospace' }}>{cooldown}s</span>
            </div>
            <input 
              type="range" 
              min="10" 
              max="120" 
              step="5"
              value={cooldown}
              onChange={(e) => setCooldown(parseInt(e.target.value))}
              style={{ width: '100%', accentColor: '#F59E0B', cursor: 'pointer' }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '10px' }}>
            <button className="btn-primary" onClick={handleSave}>
              <Save size={16} />
              <span>Save Configuration</span>
            </button>
            {savedMsg && (
              <span style={{ color: '#22C55E', fontSize: '0.85rem', fontWeight: '600' }}>✓ Saved successfully</span>
            )}
          </div>
        </div>

        {/* System Diagnostics & Storage Reset */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: '700', color: '#FAFAFA', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Cpu size={18} color="#8B5CF6" />
              <span>System Information</span>
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.85rem', color: '#A1A1AA' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Backend Framework:</span>
                <span style={{ color: '#FAFAFA', fontWeight: '600' }}>FastAPI + PyTorch</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Vehicle Model:</span>
                <span style={{ color: '#3B82F6', fontWeight: '600' }}>YOLOv11 PyTorch</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Segmentation Model:</span>
                <span style={{ color: '#06B6D4', fontWeight: '600' }}>YOLOv11-Seg</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Tracking Engine:</span>
                <span style={{ color: '#F59E0B', fontWeight: '600' }}>ByteTrack</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>OCR Engine:</span>
                <span style={{ color: '#8B5CF6', fontWeight: '600' }}>EasyOCR</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Database:</span>
                <span style={{ color: '#22C55E', fontWeight: '600' }}>SQLite DB</span>
              </div>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: '700', color: '#EF4444', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Trash2 size={18} color="#EF4444" />
              <span>Storage Maintenance</span>
            </h4>
            <p style={{ fontSize: '0.82rem', color: '#A1A1AA' }}>
              Clear all stored violation logs and snapshots from disk, then generate a fresh new dataset with neat vehicle crops.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button 
                className="btn-primary" 
                onClick={handleResetStorage}
                style={{ background: 'linear-gradient(135deg, #EF4444 0%, #B91C1C 100%)', boxShadow: '0 4px 14px rgba(239, 68, 68, 0.4)' }}
              >
                <RotateCcw size={16} />
                <span>Wipe & Reset Storage Now</span>
              </button>
              {resetMsg && (
                <span style={{ color: '#22C55E', fontSize: '0.85rem', fontWeight: '600', textAlign: 'center' }}>
                  ✓ Storage wiped & fresh neat snapshots re-created!
                </span>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

