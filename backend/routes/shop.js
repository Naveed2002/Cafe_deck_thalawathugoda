const express = require('express');
const router = express.Router();
const ShopItem = require('../models/ShopItem');

// GET all shop items
router.get('/', async (req, res) => {
  try {
    const { category, available } = req.query;
    let filter = {};
    
    if (category) {
      filter.category = category;
    }
    
    if (available !== undefined) {
      filter.available = available === 'true';
    }
    
    const shopItems = await ShopItem.find(filter).sort({ category: 1, name: 1 });
    res.json(shopItems);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET shop item by ID
router.get('/:id', async (req, res) => {
  try {
    const shopItem = await ShopItem.findById(req.params.id);
    if (!shopItem) {
      return res.status(404).json({ error: 'Shop item not found' });
    }
    res.json(shopItem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET featured shop items
router.get('/featured/items', async (req, res) => {
  try {
    const featuredItems = await ShopItem.find({ 
      featured: true, 
      available: true,
      stock: { $gt: 0 }
    });
    res.json(featuredItems);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET shop categories
router.get('/categories/list', async (req, res) => {
  try {
    const categories = await ShopItem.distinct('category');
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create shop item (admin only - for demo purposes)
router.post('/', async (req, res) => {
  try {
    const shopItem = new ShopItem(req.body);
    await shopItem.save();
    res.status(201).json(shopItem);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// PUT update shop item stock
router.put('/:id/stock', async (req, res) => {
  try {
    const { stock } = req.body;
    
    if (stock < 0) {
      return res.status(400).json({ error: 'Stock cannot be negative' });
    }
    
    const shopItem = await ShopItem.findByIdAndUpdate(
      req.params.id,
      { stock, available: stock > 0 },
      { new: true }
    );
    
    if (!shopItem) {
      return res.status(404).json({ error: 'Shop item not found' });
    }
    
    res.json({
      message: 'Shop item stock updated successfully',
      shopItem
    });
    
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;