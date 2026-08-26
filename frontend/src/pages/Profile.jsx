import React, { useState } from 'react';
import { User, ShieldAlert, CheckCircle2, Shield, Key, Edit3, Save, X } from 'lucide-react';

export default function Profile({ userName = 'K.Sudha Yasaswini', onUpdateUserName }) {
  const [isEditing, setIsEditing] = useState(false);
  const [nameInput, setNameInput] = useState(userName);

  const getInitials = (name) => {
    if (!name) return 'KSY';
    const parts = name.replace(/[^a-zA-Z\s]/g, '').trim().split(/\s+/);
    if (parts.length >= 3) return (parts[0][0] + parts[1][0] + parts[2][0]).toUpperCase();
    if (parts.length === 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return name.slice(0, 3).toUpperCase();
  };

  const initials = getInitials(userName);

  const handleSave = () => {
    if (nameInput.trim() && onUpdateUserName) {
      onUpdateUserName(nameInput.trim());
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setNameInput(userName);
    setIsEditing(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', paddingBottom: '32px' }}>
      {/* Profile Header */}
      <div className="glass-panel" style={{ padding: '28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <div style={{
            width: '84px',
            height: '84px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #3B82F6 0%, #06B6D4 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem',
            fontWeight: '800',
            color: '#FFF',
            boxShadow: '0 0 20px rgba(6, 182, 212, 0.4)',
            letterSpacing: '1px'
          }}>
            {initials}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              {isEditing ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    style={{
                      background: '#141414',
                      border: '1px solid #3B82F6',
                      color: '#FAFAFA',
                      padding: '6px 12px',
                      borderRadius: '6px',
                      fontSize: '1.2rem',
                      fontWeight: '700',
                      outline: 'none'
                    }}
                    autoFocus
                  />
                  <button className="btn-primary" onClick={handleSave} style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
                    <Save size={14} /> Save
                  </button>
                  <button className="btn-secondary" onClick={handleCancel} style={{ padding: '6px 10px', fontSize: '0.8rem' }}>
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <>
                  <h3 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#FAFAFA' }}>{userName}</h3>
                  <span style={{
                    background: 'rgba(34, 197, 94, 0.15)',
                    color: '#22C55E',
                    border: '1px solid rgba(34, 197, 94, 0.3)',
                    padding: '2px 10px',
                    borderRadius: '20px',
                    fontSize: '0.75rem',
                    fontWeight: '700'
                  }}>
                    System Administrator
                  </span>
                </>
              )}
            </div>
            <p style={{ color: '#3B82F6', fontWeight: '600', fontSize: '0.92rem', marginTop: '2px' }}>
              Smart City Traffic & Footpath Violation Enforcement Command HQ
            </p>
            <p style={{ color: '#A1A1AA', fontSize: '0.82rem', marginTop: '4px' }}>
              FootGuard AI – Chief System Controller & AI Operations Specialist
            </p>
          </div>
        </div>

        {!isEditing && (
          <button className="btn-secondary" onClick={() => { setNameInput(userName); setIsEditing(true); }}>
            <Edit3 size={16} />
            <span>Edit Profile Name</span>
          </button>
        )}
      </div>

      {/* Details Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        {/* Administrator Details */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h4 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#FAFAFA', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <User size={18} color="#3B82F6" /> Administrator Information
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '0.88rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px', alignItems: 'center' }}>
              <span style={{ color: '#A1A1AA' }}>Full Name</span>
              <span style={{ fontWeight: '600', color: '#FAFAFA' }}>{userName}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
              <span style={{ color: '#A1A1AA' }}>Role Level</span>
              <span style={{ fontWeight: '600', color: '#06B6D4' }}>Super Administrator (Level 5)</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
              <span style={{ color: '#A1A1AA' }}>Department</span>
              <span style={{ fontWeight: '600', color: '#FAFAFA' }}>Surveillance & AI Security Operations</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#A1A1AA' }}>Status</span>
              <span style={{ fontWeight: '600', color: '#22C55E', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <CheckCircle2 size={14} /> Active Session
              </span>
            </div>
          </div>
        </div>

        {/* Security & Privileges */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h4 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#FAFAFA', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Shield size={18} color="#22C55E" /> Access Rights & Security
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.85rem' }}>
            <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Key size={16} color="#3B82F6" />
              <div>
                <div style={{ fontWeight: '600', color: '#FAFAFA' }}>Full Control Access</div>
                <div style={{ color: '#A1A1AA', fontSize: '0.78rem' }}>AI Model parameters, OCR thresholds & live feeds</div>
              </div>
            </div>
            <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <ShieldAlert size={16} color="#EAB308" />
              <div>
                <div style={{ fontWeight: '600', color: '#FAFAFA' }}>Violation Override & Export</div>
                <div style={{ color: '#A1A1AA', fontSize: '0.78rem' }}>Direct access to database logs and CSV export</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
