import React, { useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${API_URL}/contact`, formData);
      setSuccess(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (error) {
      alert('Error sending message. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div style={{ paddingTop: '80px' }}>
      <div style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)', color: 'white', padding: '60px 0', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ fontSize: '42px', marginBottom: '16px' }}>Contact Us</h1>
          <p style={{ fontSize: '18px', opacity: 0.9 }}>We'd love to hear from you</p>
        </div>
      </div>

      <div className="container" style={{ padding: '60px 20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px' }}>
          {/* Contact Info */}
          <div>
            <h2 style={{ fontSize: '28px', marginBottom: '32px' }}>Get in Touch</h2>
            
            <div style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                <div style={{ width: '50px', height: '50px', background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                  📍
                </div>
                <div>
                  <h4 style={{ marginBottom: '4px' }}>Address</h4>
                  <p style={{ color: 'var(--gray-500)' }}>123 Luxury Avenue, Paradise City, PC 12345</p>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                <div style={{ width: '50px', height: '50px', background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                  📞
                </div>
                <div>
                  <h4 style={{ marginBottom: '4px' }}>Phone</h4>
                  <p style={{ color: 'var(--gray-500)' }}>+1 (555) 123-4567</p>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                <div style={{ width: '50px', height: '50px', background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                  ✉️
                </div>
                <div>
                  <h4 style={{ marginBottom: '4px' }}>Email</h4>
                  <p style={{ color: 'var(--gray-500)' }}>info@grandluxuryhotel.com</p>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '50px', height: '50px', background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                  🕐
                </div>
                <div>
                  <h4 style={{ marginBottom: '4px' }}>Hours</h4>
                  <p style={{ color: 'var(--gray-500)' }}>24/7 Customer Support</p>
                </div>
              </div>
            </div>

            <div className="card" style={{ padding: '24px' }}>
              <h4 style={{ marginBottom: '16px' }}>Follow Us</h4>
              <div style={{ display: 'flex', gap: '12px' }}>
                {['Facebook', 'Twitter', 'Instagram', 'LinkedIn'].map(social => (
                  <div key={social} style={{ 
                    width: '40px', 
                    height: '40px', 
                    background: 'var(--gray-100)', 
                    borderRadius: '8px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}>
                    {social[0]}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="card" style={{ padding: '32px' }}>
              <h2 style={{ fontSize: '24px', marginBottom: '24px' }}>Send us a Message</h2>
              
              {success && (
                <div style={{ background: '#d4edda', padding: '16px', borderRadius: '8px', marginBottom: '24px', color: '#155724' }}>
                  Message sent successfully! We'll get back to you soon.
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px' }}>Name *</label>
                  <input 
                    type="text" 
                    name="name"
                    className="input" 
                    required
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px' }}>Email *</label>
                    <input 
                      type="email" 
                      name="email"
                      className="input" 
                      required
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px' }}>Phone</label>
                    <input 
                      type="tel" 
                      name="phone"
                      className="input"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px' }}>Subject *</label>
                  <select 
                    name="subject"
                    className="input" 
                    required
                    value={formData.subject}
                    onChange={handleChange}
                  >
                    <option value="">Select a subject</option>
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Reservation">Reservation</option>
                    <option value="Feedback">Feedback</option>
                    <option value="Complaint">Complaint</option>
                    <option value="Partnership">Partnership</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', marginBottom: '8px' }}>Message *</label>
                  <textarea 
                    name="message"
                    className="input" 
                    rows="5"
                    required
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
