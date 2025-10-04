const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// GET all orders
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('items.menuItem')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create order
router.post('/', async (req, res) => {
  try {
    const { 
      customerName, 
      customerEmail, 
      customerPhone, 
      items, 
      orderType, 
      deliveryAddress 
    } = req.body;
    
    // Validate required fields
    if (!customerName || !customerEmail || !customerPhone || !items || !orderType) {
      return res.status(400).json({ 
        error: 'All fields are required: customerName, customerEmail, customerPhone, items, orderType' 
      });
    }
    
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ 
        error: 'Items must be a non-empty array' 
      });
    }
    
    // Validate delivery address for delivery orders
    if (orderType === 'delivery' && !deliveryAddress) {
      return res.status(400).json({ 
        error: 'Delivery address is required for delivery orders' 
      });
    }
    
    // Calculate total price
    let totalPrice = 0;
    const validatedItems = items.map(item => {
      if (!item.menuItem || !item.quantity || !item.price) {
        throw new Error('Each item must have menuItem, quantity, and price');
      }
      const itemTotal = item.quantity * item.price;
      totalPrice += itemTotal;
      return {
        menuItem: item.menuItem,
        quantity: item.quantity,
        price: item.price
      };
    });
    
    // Create order
    const order = new Order({
      customerName,
      customerEmail,
      customerPhone,
      items: validatedItems,
      totalPrice,
      orderType,
      deliveryAddress: orderType === 'delivery' ? deliveryAddress : undefined
    });
    
    await order.save();
    
    // Populate menu items for response
    await order.populate('items.menuItem');
    
    res.status(201).json({
      message: 'Order created successfully',
      order
    });
    
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET order by ID
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.menuItem');
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update order status
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    
    const validStatuses = ['pending', 'preparing', 'ready', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ 
        error: `Invalid status. Must be one of: ${validStatuses.join(', ')}` 
      });
    }
    
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('items.menuItem');
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    res.json({
      message: 'Order status updated successfully',
      order
    });
    
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;