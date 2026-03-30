import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const Home = () => {
  const [rooms, setRooms] = useState([]);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const res = await axios.get(`${API_URL}/rooms/featured`);
      setRooms(res.data);
    } catch (error) {
      console.error('Error fetching rooms:', error);
    }
  };

  const handleSearch = () => {
    window.location.href = `/rooms?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`;
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-content">
          <h1>Experience Luxury & Comfort</h1>
          <p>Discover the perfect blend of elegance and hospitality</p>
          
          <div className="booking-form">
            <input 
              type="date" 
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              placeholder="Check In"
            />
            <input 
              type="date" 
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              placeholder="Check Out"
            />
            <select value={guests} onChange={(e) => setGuests(e.target.value)}>
              {[1, 2, 3, 4, 5, 6].map(n => (
                <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>
              ))}
            </select>
            <button className="btn btn-accent" onClick={handleSearch}>
              Search Rooms
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container">
          <h2 className="section-title">Why Choose Us</h2>
          <p className="section-subtitle">Premium amenities for an unforgettable experience</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '32px' }}>
            {[
              { icon: '🏊', title: 'Swimming Pool', desc: 'Outdoor heated pool' },
              { icon: '💆', title: 'Spa & Wellness', desc: 'Full service spa' },
              { icon: '🍽️', title: 'Fine Dining', desc: 'Award-winning restaurant' },
              { icon: '🚗', title: 'Valet Parking', desc: 'Complimentary parking' },
              { icon: '📶', title: 'Free WiFi', desc: 'High-speed internet' },
              { icon: '🏋️', title: 'Fitness Center', desc: '24/7 gym access' },
            ].map((feature, index) => (
              <div key={index} style={{ textAlign: 'center', padding: '32px' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>{feature.icon}</div>
                <h3 style={{ marginBottom: '8px' }}>{feature.title}</h3>
                <p style={{ color: 'var(--gray-500)' }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Featured Rooms</h2>
          <p className="section-subtitle">Choose from our selection of luxurious accommodations</p>
          
          <div className="rooms-grid">
            {rooms.map(room => (
              <div key={room._id} className="card room-card">
                <img 
                  src={room.images?.[0] || 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800'} 
                  alt={room.name} 
                />
                <div className="room-card-content">
                  <span className="room-type">{room.type}</span>
                  <h3 style={{ marginBottom: '8px' }}>{room.name}</h3>
                  <p style={{ color: 'var(--gray-500)', marginBottom: '16px', fontSize: '14px' }}>
                    {room.description.substring(0, 100)}...
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className="room-price">
                      ${room.price} <span>/ night</span>
                    </div>
                    <Link to={`/rooms/${room._id}`} className="btn btn-primary" style={{ padding: '8px 16px' }}>
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link to="/rooms" className="btn btn-outline">
              View All Rooms
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container">
          <h2 className="section-title">What Our Guests Say</h2>
          <p className="section-subtitle">Real experiences from our valued guests</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
            {[
              { name: 'Sarah Johnson', text: 'Absolutely amazing stay! The service was impeccable and the rooms were stunning.', rating: 5 },
              { name: 'Michael Chen', text: 'Best hotel experience ever. The spa was incredible and the food was divine.', rating: 5 },
              { name: 'Emily Davis', text: 'Perfect for our anniversary. The staff went above and beyond!', rating: 5 },
            ].map((testimonial, index) => (
              <div key={index} className="card" style={{ padding: '32px' }}>
                <div style={{ color: 'var(--accent)', marginBottom: '16px' }}>
                  {'★'.repeat(testimonial.rating)}
                </div>
                <p style={{ fontStyle: 'italic', marginBottom: '16px' }}>"{testimonial.text}"</p>
                <p style={{ fontWeight: '600' }}>- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)', color: 'white' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '36px', marginBottom: '16px' }}>Ready for an Unforgettable Experience?</h2>
          <p style={{ fontSize: '18px', marginBottom: '32px', opacity: 0.9 }}>
            Book your stay today and discover luxury like never before
          </p>
          <Link to="/rooms" className="btn btn-accent" style={{ padding: '16px 48px', fontSize: '16px' }}>
            Book Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
