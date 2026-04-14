import React, { useState } from 'react';
import { Play, Star, Ticket, TrendingUp } from 'lucide-react';

const UpcomingMovies = () => {
  const [hovered, setHovered] = useState(null);

  const movies = [
    {
      id: 1,
      title: 'Darling',
      time: '21:00',
      screen: 'Screen 1',
      type: 'IMAX',
      genre: 'Thriller / Horror',
      rating: '8.2',
      tag: '🔥 Trending',
      tagColor: '#f59e0b',
      color: '#7c3aed',
      poster: 'https://images.unsplash.com/photo-1518929458119-e5bf444c30f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
    },
    {
      id: 2,
      title: 'Mirchi',
      time: '21:30',
      screen: 'Screen 2',
      type: '4K Dolby',
      genre: 'Action / Romance',
      rating: '8.7',
      tag: '⚡ Superhit',
      tagColor: '#10b981',
      color: '#dc2626',
      poster: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
    },
    {
      id: 3,
      title: 'Salaar',
      time: '22:00',
      screen: 'Screen 3',
      type: 'IMAX 3D',
      genre: 'Action / Drama',
      rating: '9.1',
      tag: '🏆 Blockbuster',
      tagColor: '#3b82f6',
      color: '#ea580c',
      poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
    },
    {
      id: 4,
      title: 'Bahubali',
      time: '22:30',
      screen: 'Screen 5',
      type: '70mm',
      genre: 'Action / Epic',
      rating: '9.5',
      tag: '👑 All Time Hit',
      tagColor: '#f59e0b',
      color: '#b45309',
      poster: 'https://images.unsplash.com/photo-1574267432553-4b4628081c31?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
    },
    {
      id: 5,
      title: 'KGF Chapter 2',
      time: '23:00',
      screen: 'Screen 6',
      type: 'Dolby Atmos',
      genre: 'Action / Thriller',
      rating: '9.3',
      tag: '🔥 Housefull',
      tagColor: '#ef4444',
      color: '#991b1b',
      poster: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
    },
    {
      id: 6,
      title: 'RRR',
      time: '23:30',
      screen: 'Screen 7',
      type: 'Standard',
      genre: 'Action / Historical',
      rating: '9.2',
      tag: '🌟 Award Winner',
      tagColor: '#8b5cf6',
      color: '#4c1d95',
      poster: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
    },
  ];

  return (
    <div className="upcoming-section">
      <div className="upcoming-header">
        <div className="section-title" style={{ marginBottom: 0 }}>
          <TrendingUp size={24} />
          <h2>Upcoming Shows Today</h2>
        </div>
        <span className="shows-count">{movies.length} Shows</span>
      </div>

      <div className="movies-scroller">
        {movies.map(movie => (
          <div
            key={movie.id}
            className="movie-tile"
            onMouseEnter={() => setHovered(movie.id)}
            onMouseLeave={() => setHovered(null)}
            style={{ '--accent': movie.color }}
          >
            {/* Poster */}
            <div
              className="tile-poster"
              style={{ backgroundImage: `url(${movie.poster})` }}
            >
              <div className="tile-overlay" />
              {/* Tag */}
              <span className="tile-tag" style={{ background: `${movie.tagColor}22`, border: `1px solid ${movie.tagColor}`, color: movie.tagColor }}>
                {movie.tag}
              </span>
              {/* Rating */}
              <div className="tile-rating">
                <Star size={12} fill="#f59e0b" color="#f59e0b" />
                <span>{movie.rating}</span>
              </div>
            </div>

            {/* Info */}
            <div className="tile-info">
              <h4 className="tile-title">{movie.title}</h4>
              <p className="tile-genre">{movie.genre}</p>
              <div className="tile-meta">
                <span className="tile-time">{movie.time}</span>
                <span className="tile-screen">{movie.screen}</span>
              </div>
              <div className="tile-footer">
                <span className="tile-format">{movie.type}</span>
                <button className="book-btn">
                  <Ticket size={12} /> Book
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpcomingMovies;
