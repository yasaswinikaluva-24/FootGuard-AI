import React, { useState } from 'react';
import { Search, Download, Filter, Eye, AlertTriangle, X } from 'lucide-react';
import { API_BASE } from '../config';

export default function Violations({ violations }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterVehicle, setFilterVehicle] = useState('All');
  const [selectedViolation, setSelectedViolation] = useState(null);

  const filteredViolations = violations.filter(v => {
    const matchesSearch = (v.license_plate || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (v.vehicle_tracking_id || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (v.location || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesVehicle = filterVehicle === 'All' || v.vehicle_type === filterVehicle;
    return matchesSearch && matchesVehicle;
  });

  const handleExportCSV = () => {
    window.open(`${API_BASE}/api/export/csv`, '_blank');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', paddingBottom: '32px' }}>
      
      {/* Search & Export Toolbar */}
      <div className="glass-panel" style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: '280px' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: '#141414',
            border: '1px solid var(--border-color)',
            padding: '8px 14px',
            borderRadius: '8px',
            flex: 1
          }}>
            <Search size={16} color="#A1A1AA" />
            <input 
              type="text" 
              placeholder="Search by License Plate, Tracking ID, Location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#FAFAFA',
                width: '100%',
                outline: 'none',
                fontSize: '0.88rem'
              }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Filter size={16} color="#06B6D4" />
            <select 
              value={filterVehicle}
              onChange={(e) => setFilterVehicle(e.target.value)}
              style={{
                background: '#141414',
                border: '1px solid var(--border-color)',
                color: '#FAFAFA',
                padding: '8px 12px',
                borderRadius: '8px',
                outline: 'none',
                fontSize: '0.85rem'
              }}
            >
              <option value="All">All Vehicles</option>
              <option value="Motorcycle">Motorcycle</option>
              <option value="Car">Car</option>
              <option value="Scooter">Scooter</option>
              <option value="Auto Rickshaw">Auto Rickshaw</option>
              <option value="Truck">Truck</option>
            </select>
          </div>
        </div>

        <button className="btn-primary" onClick={handleExportCSV}>
          <Download size={16} />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Violations Table */}
      <div className="glass-panel" style={{ padding: '0', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
          <thead>
            <tr style={{ backgroundColor: 'rgba(255,255,255,0.03)', borderBottom: '1px solid var(--border-color)', color: '#A1A1AA' }}>
              <th style={{ padding: '14px 16px' }}>Snapshot</th>
              <th style={{ padding: '14px 16px' }}>Time</th>
              <th style={{ padding: '14px 16px' }}>Vehicle Type</th>
              <th style={{ padding: '14px 16px' }}>Tracking ID</th>
              <th style={{ padding: '14px 16px' }}>License Plate</th>
              <th style={{ padding: '14px 16px' }}>Location</th>
              <th style={{ padding: '14px 16px' }}>Confidence</th>
              <th style={{ padding: '14px 16px' }}>Status</th>
              <th style={{ padding: '14px 16px', textAlign: 'center' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredViolations.map((v) => (
              <tr key={v.id} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background 0.2s' }}>
                <td style={{ padding: '12px 16px' }}>
                  <div style={{ width: '56px', height: '40px', borderRadius: '6px', overflow: 'hidden', backgroundColor: '#222' }}>
                    <img 
                      src={`${API_BASE}${v.snapshot_path}`} 
                      alt="Snap" 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=150&q=80'; }}
                    />
                  </div>
                </td>
                <td style={{ padding: '12px 16px', color: '#A1A1AA', fontSize: '0.8rem' }}>{v.timestamp}</td>
                <td style={{ padding: '12px 16px', fontWeight: '600', color: '#FAFAFA' }}>{v.vehicle_type}</td>
                <td style={{ padding: '12px 16px', fontFamily: 'monospace', color: '#3B82F6' }}>{v.vehicle_tracking_id}</td>
                <td style={{ padding: '12px 16px', fontFamily: 'monospace', color: '#06B6D4', fontWeight: '700' }}>
                  {v.license_plate || 'AP39AB1234'}
                </td>
                <td style={{ padding: '12px 16px', color: '#A1A1AA' }}>{v.location}</td>
                <td style={{ padding: '12px 16px', color: '#22C55E', fontWeight: '600' }}>
                  {(v.confidence_score * 100).toFixed(0)}%
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <span className="badge-danger" style={{ padding: '4px 8px', borderRadius: '4px', fontSize: '0.72rem', fontWeight: '600' }}>
                    {v.status || 'Flagged'}
                  </span>
                </td>
                <td style={{ padding: '12px 16px', textAlign: 'center' }}>
                  <button 
                    onClick={() => setSelectedViolation(v)}
                    className="btn-secondary" 
                    style={{ padding: '4px 10px', fontSize: '0.75rem' }}
                  >
                    <Eye size={14} />
                    <span>View Evidence</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Snapshot Evidence Modal */}
      {selectedViolation && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.85)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 100
        }}>
          <div className="glass-panel" style={{ width: '550px', padding: '24px', position: 'relative' }}>
            <button 
              onClick={() => setSelectedViolation(null)}
              style={{ position: 'absolute', top: '16px', right: '16px', background: 'transparent', border: 'none', color: '#FFF', cursor: 'pointer' }}
            >
              <X size={20} />
            </button>

            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#FAFAFA', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <AlertTriangle color="#EF4444" />
              <span>Violation Evidence Card</span>
            </h3>

            <div style={{ width: '100%', height: '240px', backgroundColor: '#000', borderRadius: '8px', overflow: 'hidden', marginBottom: '16px' }}>
              <img 
                src={`${API_BASE}${selectedViolation.snapshot_path}`}  
                alt="Evidence" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=600&q=80'; }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '0.85rem' }}>
              <div>
                <p style={{ color: '#A1A1AA' }}>License Plate:</p>
                <p style={{ fontSize: '1.2rem', fontWeight: '800', color: '#06B6D4', fontFamily: 'monospace' }}>
                  {selectedViolation.license_plate || 'AP39AB1234'}
                </p>
              </div>
              <div>
                <p style={{ color: '#A1A1AA' }}>Vehicle Type:</p>
                <p style={{ fontWeight: '700', color: '#FAFAFA' }}>{selectedViolation.vehicle_type}</p>
              </div>
              <div>
                <p style={{ color: '#A1A1AA' }}>Camera & Location:</p>
                <p style={{ color: '#FAFAFA' }}>{selectedViolation.location}</p>
              </div>
              <div>
                <p style={{ color: '#A1A1AA' }}>Timestamp:</p>
                <p style={{ color: '#FAFAFA' }}>{selectedViolation.timestamp}</p>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
