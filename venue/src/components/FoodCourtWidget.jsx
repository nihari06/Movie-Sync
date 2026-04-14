import React, { useState, useEffect } from 'react';
import { Coffee } from 'lucide-react';

const FoodCourtWidget = () => {
  // Initial wait times (in minutes)
  const initialVendors = [
    { id: 1, name: 'Popcorn Express', time: 5, maxTime: 15 },
    { id: 2, name: 'Soda Fountain', time: 2, maxTime: 10 },
    { id: 3, name: 'Hot Dog Stand', time: 12, maxTime: 20 },
    { id: 4, name: 'Nachos & Snacks', time: 8, maxTime: 15 },
  ];

  const [vendors, setVendors] = useState(initialVendors);

  // Dynamic simulation: mock wait times changing slightly every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setVendors(prev => prev.map(vendor => {
        // Random fluctuation between -1, 0, and +1
        const fluctuation = Math.floor(Math.random() * 3) - 1; 
        const newTime = Math.max(1, Math.min(vendor.time + fluctuation, vendor.maxTime));
        return { ...vendor, time: newTime };
      }));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (time) => {
    if (time <= 5) return 'good';
    if (time <= 10) return 'warning';
    return 'danger';
  };

  const getStatusFillColor = (time) => {
    if (time <= 5) return 'var(--success)';
    if (time <= 10) return 'var(--warning)';
    return 'var(--danger)';
  };

  return (
    <div className="glass-panel">
      <div className="section-title">
        <Coffee size={24} />
        <h2>Food Court Wait Times</h2>
      </div>
      
      <div className="card-list">
        {vendors.map(vendor => (
          <div key={vendor.id} className="card-item">
            <div className="item-header">
              <span className="item-title">{vendor.name}</span>
              <span className={`badge ${getStatusColor(vendor.time)}`}>
                {vendor.time} min
              </span>
            </div>
            
            {/* Dynamic visual progress bar representing the wait time relative to max */}
            <div className="progress-bg">
              <div 
                className="progress-fill" 
                style={{ 
                  width: `${(vendor.time / vendor.maxTime) * 100}%`,
                  backgroundColor: getStatusFillColor(vendor.time)
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FoodCourtWidget;
