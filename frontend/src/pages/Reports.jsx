import React from 'react';
import { BarChart3, Download, Calendar, TrendingUp } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { API_BASE } from '../config';

const dailyData = [
  { day: 'Mon', violations: 18 },
  { day: 'Tue', violations: 24 },
  { day: 'Wed', violations: 15 },
  { day: 'Thu', violations: 29 },
  { day: 'Fri', violations: 35 },
  { day: 'Sat', violations: 42 },
  { day: 'Sun', violations: 38 },
];

export default function Reports() {
  const handleDownloadPDF = () => {
    const link = document.createElement('a');
    link.href = `${API_BASE}/api/export/pdf`;
    link.setAttribute('download', 'footguard_surveillance_report.pdf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', paddingBottom: '32px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#FAFAFA' }}>Surveillance Reports & Analytics</h3>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Automated compliance and daily/weekly/monthly breakdown</p>
        </div>
        <button className="btn-primary" onClick={handleDownloadPDF}>
          <Download size={16} />
          <span>Download PDF Report</span>
        </button>
      </div>

      <div className="glass-panel" style={{ padding: '20px' }}>
        <h4 style={{ fontSize: '1rem', fontWeight: '700', color: '#FAFAFA', marginBottom: '16px' }}>Weekly Violation Trend</h4>
        <div style={{ width: '100%', height: '260px', minHeight: '260px' }}>
          <ResponsiveContainer width="100%" height={260} minWidth={100} minHeight={200}>
            <BarChart data={dailyData}>
              <XAxis dataKey="day" stroke="#71717A" />
              <YAxis stroke="#71717A" />
              <Tooltip contentStyle={{ backgroundColor: '#1C1C1C', borderColor: '#2E2E2E', borderRadius: '8px', color: '#FFF' }} />
              <Bar dataKey="violations" fill="#3B82F6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
