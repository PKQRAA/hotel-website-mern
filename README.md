# Grand Luxury Hotel - MERN Stack Website

A full-stack hotel booking website built with MongoDB, Express, React, and Node.js.

![Version](https://img.shields.io/badge/Version-1.0.0-6366f1)
![License](https://img.shields.io/badge/License-MIT-green)
![MERN](https://img.shields.io/badge/MERN-Stack-00A86B)

## Features

### User Features
- 🔐 User Registration & Login
- 🏨 Browse Hotel Rooms
- 📅 Room Booking System
- 📊 View Booking History
- 📸 Photo Gallery
- 📞 Contact Form
- 👤 User Dashboard

### Admin Features (Coming Soon)
- Room Management
- Booking Management
- User Management
- Contact Messages

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB
- JWT Authentication
- bcryptjs for password hashing

### Frontend
- React.js
- React Router
- Context API (Auth)
- Axios
- date-fns

## Installation

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/hotel_website
JWT_SECRET=your_secret_key
```

Start server:
```bash
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

## Project Structure

```
hotel-website/
├── backend/
│   ├── models/         # MongoDB models
│   ├── routes/         # API routes
│   ├── middleware/     # Auth middleware
│   ├── config/        # Configuration
│   ├── server.js      # Entry point
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── pages/     # Page components
│   │   ├── context/   # Context providers
│   │   ├── hooks/     # Custom hooks
│   │   ├── utils/    # Utilities
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## API Endpoints

### Auth
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Rooms
- `GET /api/rooms` - Get all rooms
- `GET /api/rooms/featured` - Get featured rooms
- `GET /api/rooms/:id` - Get single room

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/my-bookings` - Get user bookings
- `DELETE /api/bookings/:id` - Cancel booking

### Gallery
- `GET /api/gallery` - Get all gallery images

### Contact
- `POST /api/contact` - Submit contact form

## Environment Variables

| Variable | Description |
|----------|-------------|
| PORT | Server port (default: 5000) |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Secret for JWT tokens |

## Screenshots

### Home Page
- Hero section with booking form
- Featured rooms
- Hotel amenities
- Customer testimonials

### Rooms Page
- Room listing with filters
- Room details
- Amenities list
- Booking form

### User Dashboard
- Profile management
- Booking history
- Quick actions

## License

MIT License - Feel free to use this project for personal or commercial purposes.
