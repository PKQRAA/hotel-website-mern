import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const res = await axios.get(`${API_URL}/gallery`);
      setImages(res.data);
    } catch (error) {
      console.error('Error fetching gallery:', error);
    }
    setLoading(false);
  };

  const filteredImages = filter === 'all' 
    ? images 
    : images.filter(img => img.category === filter);

  const categories = ['all', 'interior', 'exterior', 'rooms', 'facilities', 'dining', 'business'];

  return (
    <div style={{ paddingTop: '80px' }}>
      <div style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)', color: 'white', padding: '60px 0', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ fontSize: '42px', marginBottom: '16px' }}>Photo Gallery</h1>
          <p style={{ fontSize: '18px', opacity: 0.9 }}>Take a virtual tour of our beautiful hotel</p>
        </div>
      </div>

      <div className="container" style={{ padding: '60px 20px' }}>
        {/* Filter Tabs */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '40px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={filter === cat ? 'btn btn-primary' : 'btn btn-outline'}
              style={{ textTransform: 'capitalize' }}
            >
              {cat === 'all' ? 'All' : cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
            {filteredImages.map(img => (
              <div 
                key={img.id} 
                className="card"
                style={{ cursor: 'pointer', overflow: 'hidden' }}
              >
                <img 
                  src={img.image} 
                  alt={img.title}
                  style={{ width: '100%', height: '250px', objectFit: 'cover', transition: 'transform 0.3s' }}
                  onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                  onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                />
                <div style={{ padding: '16px' }}>
                  <span style={{ 
                    background: 'var(--gray-100)', 
                    padding: '4px 12px', 
                    borderRadius: '20px', 
                    fontSize: '12px',
                    textTransform: 'capitalize'
                  }}>
                    {img.category}
                  </span>
                  <h4 style={{ marginTop: '12px' }}>{img.title}</h4>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
