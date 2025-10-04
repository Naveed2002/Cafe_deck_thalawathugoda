const mongoose = require('mongoose');

const ShopItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  image: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Coffee Beans', 'Equipment', 'Merchandise', 'Gift Cards']
  },
  stock: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  available: {
    type: Boolean,
    default: true
  },
  featured: {
    type: Boolean,
    default: false
  },
  weight: {
    type: String, // e.g., "250g", "1kg"
    trim: true
  },
  sku: {
    type: String,
    unique: true,
    trim: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('ShopItem', ShopItemSchema);