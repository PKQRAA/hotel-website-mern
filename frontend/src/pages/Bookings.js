import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { format } from 'date-fns';
import { AuthContext } from '../context/AuthContext';

const API_URL = 'http://localhost:5000/api';

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await axios.get(`${API_URL}/bookings/my-bookings`);
      setBookings(res.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
    setLoading(false);
  };

  const cancelBooking = async (id) => {
    if (!confirm('Are you sure you want to cancel this booking?')) return;
    
    try {
      await axios.delete(`${API_URL}/bookings/${id}`);
      fetchBookings();
      alert('Booking cancelled successfully');
    } catch (error) {
      alert('Error cancelling booking');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return '#22c55e';
      case 'pending': return '#f59e0b';
      case 'cancelled': return '#ef4444';
      case 'completed': return '#6366f1';
      default: return '#718096';
    }
  };

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh', background: 'var(--gray-100)' }}>
      <div className="container" style={{ padding: '60px 20px' }}>
        <h1 style={{ fontSize: '32px', marginBottom: '32px' }}>My Bookings</h1>

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        ) : bookings.length === 0 ? (
          <div className="card" style={{ padding: '60px', textAlign: 'center' }}>
            <h3 style={{ marginBottom: '16px' }}>No Bookings Yet</h3>
            <p style={{ color: 'var(--gray-500)', marginBottom: '24px' }}>You haven't made any bookings yet.</p>
            <Link to="/rooms" className="btn btn-primary">Browse Rooms</Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {bookings.map(booking => (
              <div key={booking._id} className="card" style={{ padding: '24px', display: 'grid', gridTemplateColumns: '200px 1fr auto', gap: '24px', alignItems: 'center' }}>
                <img 
                  src={booking.room?.images?.[0] || 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400'} 
                  alt={booking.room?.name}
                  style={{ width: '200px', height: '150px', objectFit: 'cover', borderRadius: '12px' }}
                />
                
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
                    <h3 style={{ margin: 0 }}>{booking.room?.name || 'Room'}</h3>
                    <span style={{ 
                      background: getStatusColor(booking.status), 
                      color: 'white', 
                      padding: '4px 12px', 
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: '600'
                    }}>
                      {booking.status.toUpperCase()}
                    </span>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '32px', color: 'var(--gray-500)', marginBottom: '12px' }}>
                    <span>📅 Check-in: {format(new Date(booking.checkIn), 'MMM dd, yyyy')}</span>
                    <span>📅 Check-out: {format(new Date(booking.checkOut), 'MMM dd, yyyy')}</span>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '24px', color: 'var(--gray-500)', fontSize: '14px' }}>
                    <span>👥 {booking.guests?.adults || 1} Adults</span>
                    <span>💰 ${booking.totalPrice} Total</span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <Link to={`/rooms/${booking.room?._id}`} className="btn btn-outline" style={{ padding: '8px 16px' }}>
                    View Room
                  </Link>
                  {booking.status === 'pending' || booking.status === 'confirmed' ? (
                    <button 
                      onClick={() => cancelBooking(booking._id)}
                      className="btn"
                      style={{ 
                        padding: '8px 16px',
                        background: 'var(--danger)',
                        color: 'white'
                      }}
                    >
                      Cancel
                    </button>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Bookings;
