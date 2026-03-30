import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh', background: 'var(--gray-100)' }}>
      <div className="container" style={{ padding: '60px 20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '40px' }}>
          {/* Sidebar */}
          <div className="card" style={{ padding: '24px', height: 'fit-content' }}>
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div style={{ 
                width: '80px', 
                height: '80px', 
                background: 'var(--primary)', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'white',
                fontSize: '32px',
                margin: '0 auto 16px'
              }}>
                {user?.name?.[0]?.toUpperCase()}
              </div>
              <h3>{user?.name}</h3>
              <p style={{ color: 'var(--gray-500)', fontSize: '14px' }}>{user?.email}</p>
            </div>

            <nav style={{ borderTop: '1px solid var(--gray-200)', paddingTop: '24px' }}>
              <Link to="/dashboard" style={{ 
                display: 'block', 
                padding: '12px', 
                marginBottom: '8px',
                borderRadius: '8px',
                background: 'var(--primary)',
                color: 'white'
              }}>
                Dashboard
              </Link>
              <Link to="/bookings" style={{ 
                display: 'block', 
                padding: '12px', 
                marginBottom: '8px',
                borderRadius: '8px',
                background: 'var(--gray-100)'
              }}>
                My Bookings
              </Link>
              <Link to="/rooms" style={{ 
                display: 'block', 
                padding: '12px', 
                marginBottom: '8px',
                borderRadius: '8px',
                background: 'var(--gray-100)'
              }}>
                Browse Rooms
              </Link>
              <button 
                onClick={logout}
                style={{ 
                  display: 'block', 
                  width: '100%', 
                  padding: '12px',
                  marginTop: '24px',
                  borderRadius: '8px',
                  background: 'var(--danger)',
                  color: 'white',
                  cursor: 'pointer',
                  border: 'none'
                }}
              >
                Logout
              </button>
            </nav>
          </div>

          {/* Main Content */}
          <div>
            <h1 style={{ fontSize: '32px', marginBottom: '32px' }}>Welcome, {user?.name}!</h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '40px' }}>
              {[
                { icon: '📅', title: 'My Bookings', value: 'View', color: 'var(--primary)' },
                { icon: '❤️', title: 'Saved Rooms', value: '0', color: 'var(--danger)' },
                { icon: '⭐', title: 'Points', value: '100', color: 'var(--accent)' },
              ].map((stat, index) => (
                <div key={index} className="card" style={{ padding: '24px', textAlign: 'center' }}>
                  <div style={{ fontSize: '36px', marginBottom: '12px' }}>{stat.icon}</div>
                  <h3 style={{ fontSize: '28px', marginBottom: '4px' }}>{stat.value}</h3>
                  <p style={{ color: 'var(--gray-500)' }}>{stat.title}</p>
                </div>
              ))}
            </div>

            <div className="card" style={{ padding: '32px', marginBottom: '32px' }}>
              <h3 style={{ marginBottom: '20px' }}>Quick Actions</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
                <Link to="/rooms" className="btn btn-primary">Book a Room</Link>
                <Link to="/bookings" className="btn btn-outline">View Bookings</Link>
                <Link to="/gallery" className="btn btn-outline">View Gallery</Link>
              </div>
            </div>

            <div className="card" style={{ padding: '32px' }}>
              <h3 style={{ marginBottom: '20px' }}>Your Benefits</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
                {[
                  'Free room upgrade (subject to availability)',
                  'Late checkout until 2 PM',
                  '10% discount on all orders',
                  'Free airport transfer',
                  'Priority early check-in',
                  'Complimentary breakfast'
                ].map((benefit, index) => (
                  <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ color: 'var(--success)' }}>✓</span>
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
