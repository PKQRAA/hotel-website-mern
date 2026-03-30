import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useSearchParams } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api';

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    type: '',
    minPrice: '',
    maxPrice: '',
    capacity: ''
  });
  const [searchParams] = useSearchParams();

  useEffect(() => {
    fetchRooms();
  }, [filters]);

  const fetchRooms = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (filters.type) params.append('type', filters.type);
      if (filters.minPrice) params.append('minPrice', filters.minPrice);
      if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
      if (filters.capacity) params.append('capacity', filters.capacity);

      const res = await axios.get(`${API_URL}/rooms?${params.toString()}`);
      setRooms(res.data);
    } catch (error) {
      console.error('Error fetching rooms:', error);
    }
    setLoading(false);
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div style={{ paddingTop: '80px' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)', color: 'white', padding: '60px 0', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ fontSize: '42px', marginBottom: '16px' }}>Our Rooms & Suites</h1>
          <p style={{ fontSize: '18px', opacity: 0.9 }}>Find your perfect accommodation</p>
        </div>
      </div>

      <div className="container" style={{ padding: '60px 20px' }}>
        {/* Filters */}
        <div className="card" style={{ padding: '24px', marginBottom: '40px' }}>
          <h3 style={{ marginBottom: '20px' }}>Filter Rooms</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--gray-600)' }}>Room Type</label>
              <select name="type" className="input" value={filters.type} onChange={handleFilterChange}>
                <option value="">All Types</option>
                <option value="standard">Standard</option>
                <option value="deluxe">Deluxe</option>
                <option value="suite">Suite</option>
                <option value="presidential">Presidential</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--gray-600)' }}>Min Price</label>
              <input type="number" name="minPrice" className="input" placeholder="$0" value={filters.minPrice} onChange={handleFilterChange} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--gray-600)' }}>Max Price</label>
              <input type="number" name="maxPrice" className="input" placeholder="$1000" value={filters.maxPrice} onChange={handleFilterChange} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--gray-600)' }}>Guests</label>
              <select name="capacity" className="input" value={filters.capacity} onChange={handleFilterChange}>
                <option value="">Any</option>
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
              </select>
            </div>
          </div>
        </div>

        {/* Rooms Grid */}
        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        ) : rooms.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px' }}>
            <h3>No rooms found</h3>
            <p style={{ color: 'var(--gray-500)' }}>Try adjusting your filters</p>
          </div>
        ) : (
          <div className="rooms-grid">
            {rooms.map(room => (
              <div key={room._id} className="card room-card">
                <div style={{ position: 'relative' }}>
                  <img 
                    src={room.images?.[0] || 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800'} 
                    alt={room.name} 
                  />
                  {room.featured && (
                    <span style={{ position: 'absolute', top: '12px', left: '12px', background: 'var(--accent)', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>
                      Featured
                    </span>
                  )}
                </div>
                <div className="room-card-content">
                  <span className="room-type">{room.type}</span>
                  <h3 style={{ marginBottom: '8px' }}>{room.name}</h3>
                  <div style={{ display: 'flex', gap: '16px', marginBottom: '12px', fontSize: '14px', color: 'var(--gray-500)' }}>
                    <span>👥 {room.capacity} Guests</span>
                    <span>📐 {room.size} m²</span>
                    <span>⭐ {room.rating}</span>
                  </div>
                  <p style={{ color: 'var(--gray-500)', marginBottom: '16px', fontSize: '14px' }}>
                    {room.description.substring(0, 100)}...
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className="room-price">
                      ${room.price} <span>/ night</span>
                    </div>
                    <Link to={`/rooms/${room._id}`} className="btn btn-primary" style={{ padding: '8px 16px' }}>
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Rooms;
