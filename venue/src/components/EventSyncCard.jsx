import React, { useState, useEffect } from 'react';
import { Film, Clock, PlayCircle } from 'lucide-react';

const EventSyncCard = ({ currentTime }) => {
  const [progress, setProgress] = useState(0);

  // Dynamic progress simulation
  useEffect(() => {
    // Let's pretend the movie is exactly 120 minutes long and we are at a dynamic time point
    // We update this continuously for a smooth effect
    const interval = setInterval(() => {
      const now = new Date();
      // Use seconds & ms to make it move fast enough to see the animation
      const seconds = now.getSeconds() + now.getMilliseconds() / 1000;
      // Loop from 0 to 100% every 60 seconds for visual feedback
      const currentProgress = (seconds / 60) * 100;
      setProgress(currentProgress);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const eventTimeline = [
    { id: 1, label: 'Trailers & Ads', time: '18:00', status: progress > 15 ? 'past' : (progress < 5 ? 'active' : 'upcoming') },
    { id: 2, label: 'Feature Starts', time: '18:15', status: progress > 50 ? 'past' : (progress >= 5 && progress < 40 ? 'active' : 'upcoming') },
    { id: 3, label: 'Intermission', time: '19:45', status: progress > 70 ? 'past' : (progress >= 40 && progress < 60 ? 'active' : 'upcoming') },
    { id: 5, label: 'Movie Ends', time: '21:10', status: progress >= 100 ? 'active' : 'upcoming' }
  ];

  return (
    <div className="glass-panel" style={{ height: '100%', position: 'relative', overflow: 'hidden' }}>
      <div className="ambient-glow"></div>
      
      <div className="section-title" style={{ position: 'relative', zIndex: 2 }}>
        <Film size={24} />
        <h2>Now Showing - Screen 4</h2>
      </div>
      
      {/* Cinematic Movie Card */}
      <div className="movie-card" style={{ position: 'relative', zIndex: 2 }}>
        <div className="movie-poster" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')" }}></div>
        <div className="movie-info">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <PlayCircle size={18} color="var(--accent-blue)" />
              <span style={{ fontSize: '0.8rem', color: 'var(--accent-blue)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>Live Sync</span>
            </div>
            <h3 style={{ fontSize: '1.8rem', marginBottom: '0.2rem', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>Dune: Part Two</h3>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>Sci-Fi / Adventure • 2h 46m</p>
          </div>
          
          <div className="time-syncer">
            <Clock size={16} /> 
            <span>{currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
          </div>
        </div>

        {/* Dynamic event progress bar */}
        <div className="progress-container">
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
            <span>Movie Progress</span>
            <span style={{ fontWeight: 'bold', color: 'var(--text-primary)' }}>{progress.toFixed(1)}%</span>
          </div>
          <div className="progress-bg" style={{ height: '8px' }}>
            <div className="progress-fill fluid-fill" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      </div>

      <div style={{ position: 'relative', zIndex: 2 }}>
        <h4 style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)', fontSize: '1rem' }}>Live Event Timeline</h4>
        <ul className="timeline">
          {eventTimeline.map((item) => (
            <li key={item.id} className={`timeline-item ${item.status}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="timeline-label">
                  {item.status === 'active' && <span className="live-indicator timeline-dot"></span>}
                  {item.label}
                </span>
                <span style={{ 
                  fontSize: '0.95rem', 
                  color: item.status === 'active' ? 'var(--accent-blue)' : 'var(--text-secondary)',
                  fontWeight: item.status === 'active' ? 'bold' : 'normal'
                }}>
                  {item.time}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default EventSyncCard;
