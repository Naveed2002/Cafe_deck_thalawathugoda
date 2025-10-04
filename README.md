# Cafe Deck - MERN Stack Web Application

A modern, dark-themed cafe website built with MongoDB, Express.js, React.js, Node.js, and Tailwind CSS.

## Features

- Modern dark theme with coffee aesthetics
- Responsive design for all devices
- Dynamic menu management
- Online reservation system
- MongoDB integration
- RESTful API backend

## Project Structure

```
Cafe_Deck/
├── backend/          # Express.js API server
│   ├── models/       # MongoDB models
│   ├── routes/       # API routes
│   └── server.js     # Main server file
├── frontend/         # React application
│   ├── src/          # Source files
│   └── public/       # Static assets
└── README.md
```

## Getting Started

### Backend Setup
```bash
cd backend
npm install
npm start
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## Tech Stack

- **Frontend**: React.js, Tailwind CSS, Vite
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Styling**: Tailwind CSS with custom dark theme

## API Endpoints

- `GET /api/menu` - Get all menu items
- `POST /api/reservations` - Create new reservation
- `POST /api/orders` - Create new order
- `GET /api/shop` - Get shop items