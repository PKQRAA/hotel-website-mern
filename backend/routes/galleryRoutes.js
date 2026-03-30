const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// Static gallery data (in production, use a database)
const galleryItems = [
  { id: 1, title: 'Luxury Lobby', category: 'interior', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800' },
  { id: 2, title: 'Swimming Pool', category: 'facilities', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800' },
  { id: 3, title: 'Deluxe Suite', category: 'rooms', image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800' },
  { id: 4, title: 'Restaurant', category: 'dining', image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800' },
  { id: 5, title: 'Spa & Wellness', category: 'facilities', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800' },
  { id: 6, title: 'Beach View', category: 'exterior', image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800' },
  { id: 7, title: 'Fitness Center', category: 'facilities', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800' },
  { id: 8, title: 'Conference Room', category: 'business', image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800' },
  { id: 9, title: 'Rooftop Bar', category: 'dining', image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800' },
  { id: 10, title: 'Garden View', category: 'exterior', image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800' },
  { id: 11, title: 'Presidential Suite', category: 'rooms', image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800' },
  { id: 12, title: 'Hotel Entrance', category: 'exterior', image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800' }
];

// Get all gallery items
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    if (category) {
      const filtered = galleryItems.filter(item => item.category === category);
      return res.json(filtered);
    }
    res.json(galleryItems);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
