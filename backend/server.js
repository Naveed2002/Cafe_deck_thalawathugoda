const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5001; // Changed to 5001

// CORS configuration - more permissive for development
const corsOptions = {
  origin: true, // Reflect the request origin
  credentials: true,
  optionsSuccessStatus: 200
};

// Middleware
app.use(cors(corsOptions));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files from uploads directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Mock data for menu items
let menuItems = [
  {
    _id: '1',
    name: 'Cortado',
    category: 'Coffee',
    description: 'Espresso with a small amount of steamed milk',
    price: 3.50,
    image: '/images/cortado.jpg',
    available: true,
    featured: true
  },
  {
    _id: '2',
    name: 'Frappuccino',
    category: 'Cold Beverages',
    description: 'Blended iced coffee with milk and flavorings',
    price: 4.75,
    image: '/images/Frappuccino.jpg',
    available: true,
    featured: false
  },
  {
    _id: '3',
    name: 'Latte',
    category: 'Coffee',
    description: 'Espresso with steamed milk and a light layer of foam',
    price: 4.25,
    image: '/images/latte.jpg',
    available: true,
    featured: true
  }
];

// Mock data for gallery images
let galleryImages = [
  '/images/image_coffe.png',
  '/images/image_coffe.png',
  '/images/image_coffe.png'
];

// Mock data for categories
const categories = ['Coffee', 'Tea', 'Snacks', 'Desserts', 'Cold Beverages'];

// Menu routes (public)
app.get('/api/menu', (req, res) => {
  const { category } = req.query;
  let filteredItems = menuItems;
  
  if (category) {
    filteredItems = menuItems.filter(item => item.category === category);
  }
  
  res.json(filteredItems);
});

app.get('/api/menu/:id', (req, res) => {
  const item = menuItems.find(item => item._id === req.params.id);
  if (!item) {
    return res.status(404).json({ error: 'Menu item not found' });
  }
  res.json(item);
});

app.get('/api/menu/featured/items', (req, res) => {
  const featuredItems = menuItems.filter(item => item.featured);
  res.json(featuredItems);
});

app.get('/api/menu/categories/list', (req, res) => {
  res.json(categories);
});

// Gallery routes (public)
app.get('/api/gallery', (req, res) => {
  res.json(galleryImages);
});

// Admin routes
// app.use('/api/admin', require('./routes/admin'));

// Upload routes
app.use('/api/upload', require('./routes/upload'));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});