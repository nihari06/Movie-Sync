import React, { useState, useEffect } from 'react';
import { Droplets, CheckCircle, AlertTriangle } from 'lucide-react';

const WashroomWidget = () => {
  // Initial status
  const initialWashrooms = [
    { id: 1, location: 'Near Screen 4 (Level 2)', status: 'open', qTime: 2 },
    { id: 2, location: 'Food Court (Level 2)', status: 'open', qTime: 8 },
    { id: 3, location: 'VIP Lounge (Level 3)', status: 'cleaning', qTime: null },
  ];

  const [washrooms, setWashrooms] = useState(initialWashrooms);

  // Dynamic simulation: mock queue times changing slightly every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setWashrooms(prev => prev.map(w => {
        if (w.status === 'cleaning') {
          // Random chance to finish cleaning
          if (Math.random() > 0.8) {
            return { ...w, status: 'open', qTime: 1 };
          }
          return w;
        } else {
          // Fluctuate queue time
          const fluctuation = Math.floor(Math.random() * 3) - 1; 
          const newTime = Math.max(0, Math.min(w.qTime + fluctuation, 15));
          
          // Random chance to close for cleaning if it gets too busy
          if (newTime > 12 && Math.random() > 0.9) {
             return { ...w, status: 'cleaning', qTime: null };
          }
          return { ...w, qTime: newTime };
        }
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-panel">
      <div className="section-title">
        <Droplets size={24} />
        <h2>Washroom Status</h2>
      </div>
      
      <div className="card-list">
        {washrooms.map(w => (
          <div key={w.id} className="card-item">
            <div className="item-header">
              <span className="item-title" style={{ fontSize: '1rem' }}>{w.location}</span>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem', fontSize: '0.85rem' }}>
              {w.status === 'cleaning' ? (
                <>
                  <AlertTriangle size={16} color="var(--warning)" />
                  <span style={{ color: 'var(--warning)' }}>Closed for Cleaning</span>
                </>
              ) : (
                <>
                  <CheckCircle size={16} color="var(--success)" />
                  <span style={{ color: 'var(--text-secondary)' }}>
                    Wait: <strong style={{ color: w.qTime > 5 ? 'var(--warning)' : 'var(--text-primary)' }}>{w.qTime} min</strong>
                  </span>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WashroomWidget;
