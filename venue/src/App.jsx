import React, { useState, useEffect } from 'react';
import { Activity } from 'lucide-react';
import EventSyncCard from './components/EventSyncCard';
import FoodCourtWidget from './components/FoodCourtWidget';
import WashroomWidget from './components/WashroomWidget';
import UpcomingMovies from './components/UpcomingMovies';

function App() {
  // Global simulation state
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000); // UI time ticks every second
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="app-container">
      <header>
        <h1 className="app-title text-gradient">Starlight Cinema Live</h1>
        <p className="app-subtitle">
          <span className="live-indicator" style={{ marginRight: '8px' }}></span>
          Your real-time companion for Screen 4
        </p>
      </header>

      <main>
        <div className="dashboard-grid">
          {/* Main Event Card spans 2 columns on larger screens */}
          <div className="col-span-2">
            <EventSyncCard currentTime={currentTime} />
          </div>
          
          {/* Live Facility Updates */}
          <div className="side-widgets" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <FoodCourtWidget />
            <WashroomWidget />
          </div>
        </div>

        {/* Global/Upcoming Widget Section */}
        <div style={{ marginTop: '0.5rem' }}>
          <UpcomingMovies />
        </div>
      </main>
    </div>
  );
}

export default App;
