import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const API_URL = 'http://localhost:5000/api';

const RoomDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [booking, setBooking] = useState({
    checkIn: '',
    checkOut: '',
    adults: 1,
    children: 0,
    specialRequests: ''
  });
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    fetchRoom();
  }, [id]);

  const fetchRoom = async () => {
    try {
      const res = await axios.get(`${API_URL}/rooms/${id}`);
      setRoom(res.data);
    } catch (error) {
      console.error('Error fetching room:', error);
    }
    setLoading(false);
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      const checkInDate = new Date(booking.checkIn);
      const checkOutDate = new Date(booking.checkOut);
      const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));

      if (nights < 1) {
        alert('Check-out must be after check-in');
        return;
      }

      await axios.post(`${API_URL}/bookings`, {
        roomId: id,
        checkIn: booking.checkIn,
        checkOut: booking.checkOut,
        guests: {
          adults: parseInt(booking.adults),
          children: parseInt(booking.children)
        },
        specialRequests: booking.specialRequests
      });

      setBookingSuccess(true);
      setTimeout(() => {
        navigate('/bookings');
      }, 2000);
    } catch (error) {
      alert('Error booking room. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="loading" style={{ paddingTop: '100px' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  if (!room) {
    return (
      <div style={{ paddingTop: '100px', textAlign: 'center' }}>
        <h2>Room not found</h2>
        <Link to="/rooms" className="btn btn-primary" style={{ marginTop: '20px' }}>
          Back to Rooms
        </Link>
      </div>
    );
  }

  const images = room.images?.length > 0 
    ? room.images 
    : ['https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200'];

  return (
    <div style={{ paddingTop: '80px' }}>
      <div className="container" style={{ padding: '40px 20px' }}>
        {/* Breadcrumb */}
        <div style={{ marginBottom: '20px', color: 'var(--gray-500)' }}>
          <Link to="/">Home</Link> / <Link to="/rooms">Rooms</Link> / {room.name}
        </div>

        {/* Image Gallery */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px', marginBottom: '40px' }}>
          <div>
            <img 
              src={images[selectedImage]} 
              alt={room.name}
              style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '16px' }}
            />
          </div>
          <div style={{ display: 'grid', gridTemplateRows: 'repeat(3, 1fr)', gap: '16px' }}>
            {images.slice(0, 3).map((img, index) => (
              <img 
                key={index}
                src={img}
                alt={`${room.name} ${index + 1}`}
                onClick={() => setSelectedImage(index)}
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'cover', 
                  borderRadius: '12px', 
                  cursor: 'pointer',
                  border: selectedImage === index ? '3px solid var(--primary)' : '3px solid transparent'
                }}
              />
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '40px' }}>
          {/* Room Info */}
          <div>
            <span className="room-type">{room.type}</span>
            <h1 style={{ fontSize: '36px', margin: '16px 0' }}>{room.name}</h1>
            
            <div style={{ display: 'flex', gap: '24px', marginBottom: '24px', color: 'var(--gray-500)' }}>
              <span>👥 {room.capacity} Guests</span>
              <span>📐 {room.size} m²</span>
              <span>⭐ {room.rating} Rating</span>
            </div>

            <div className="card" style={{ padding: '24px', marginBottom: '24px' }}>
              <h3 style={{ marginBottom: '16px' }}>Description</h3>
              <p style={{ color: 'var(--gray-600)', lineHeight: '1.8' }}>{room.description}</p>
            </div>

            <div className="card" style={{ padding: '24px', marginBottom: '24px' }}>
              <h3 style={{ marginBottom: '16px' }}>Amenities</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
                {room.amenities?.map((amenity, index) => (
                  <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span>✓</span>
                    <span>{amenity}</span>
                  </div>
                )) || [
                  'Free WiFi', 'Air Conditioning', 'Mini Bar', 'Room Service',
                  'Flat TV', 'Coffee Maker', 'Safe', 'Hairdryer', 'Bathtub'
                ].map((item, index) => (
                  <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span>✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            {room.reviews?.length > 0 && (
              <div className="card" style={{ padding: '24px' }}>
                <h3 style={{ marginBottom: '20px' }}>Guest Reviews</h3>
                {room.reviews.slice(0, 5).map((review, index) => (
                  <div key={index} style={{ borderBottom: '1px solid var(--gray-200)', paddingBottom: '16px', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <strong>{review.name}</strong>
                      <span style={{ color: 'var(--accent)' }}>{'★'.repeat(review.rating)}</span>
                    </div>
                    <p style={{ color: 'var(--gray-600)' }}>{review.comment}</p>
                    <small style={{ color: 'var(--gray-400)' }}>
                      {new Date(review.date).toLocaleDateString()}
                    </small>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Booking Form */}
          <div>
            <div className="card" style={{ padding: '32px', position: 'sticky', top: '100px' }}>
              <div className="room-price" style={{ fontSize: '36px', marginBottom: '24px' }}>
                ${room.price} <span style={{ fontSize: '14px', color: 'var(--gray-500)' }}>/ night</span>
              </div>

              {bookingSuccess ? (
                <div style={{ background: '#d4edda', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
                  <h3 style={{ color: '#155724', marginBottom: '8px' }}>Booking Confirmed!</h3>
                  <p style={{ color: '#155724' }}>Redirecting to your bookings...</p>
                </div>
              ) : (
                <form onSubmit={handleBooking}>
                  <div style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', marginBottom: '8px' }}>Check In</label>
                    <input 
                      type="date" 
                      className="input"
                      required
                      value={booking.checkIn}
                      onChange={(e) => setBooking({...booking, checkIn: e.target.value})}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                  <div style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', marginBottom: '8px' }}>Check Out</label>
                    <input 
                      type="date" 
                      className="input"
                      required
                      value={booking.checkOut}
                      onChange={(e) => setBooking({...booking, checkOut: e.target.value})}
                      min={booking.checkIn || new Date().toISOString().split('T')[0]}
                    />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '8px' }}>Adults</label>
                      <select 
                        className="input"
                        value={booking.adults}
                        onChange={(e) => setBooking({...booking, adults: e.target.value})}
                      >
                        {[1, 2, 3, 4].map(n => (
                          <option key={n} value={n}>{n}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '8px' }}>Children</label>
                      <select 
                        className="input"
                        value={booking.children}
                        onChange={(e) => setBooking({...booking, children: e.target.value})}
                      >
                        {[0, 1, 2, 3].map(n => (
                          <option key={n} value={n}>{n}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', marginBottom: '8px' }}>Special Requests</label>
                    <textarea 
                      className="input"
                      rows="3"
                      placeholder="Any special requests..."
                      value={booking.specialRequests}
                      onChange={(e) => setBooking({...booking, specialRequests: e.target.value})}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    {user ? 'Book Now' : 'Login to Book'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomDetail;
