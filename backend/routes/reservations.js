const express = require('express');
const router = express.Router();
const Reservation = require('../models/Reservation');

// GET all reservations
router.get('/', async (req, res) => {
  try {
    const reservations = await Reservation.find().sort({ date: -1 });
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create reservation
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, date, time, guests, specialRequests } = req.body;
    
    // Validate required fields
    if (!name || !email || !phone || !date || !time || !guests) {
      return res.status(400).json({ 
        error: 'All fields are required: name, email, phone, date, time, guests' 
      });
    }
    
    // Check if the date is in the future
    const reservationDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (reservationDate < today) {
      return res.status(400).json({ 
        error: 'Reservation date must be today or in the future' 
      });
    }
    
    // Create reservation
    const reservation = new Reservation({
      name,
      email,
      phone,
      date: reservationDate,
      time,
      guests,
      specialRequests: specialRequests || ''
    });
    
    await reservation.save();
    res.status(201).json({
      message: 'Reservation created successfully',
      reservation
    });
    
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET reservation by ID
router.get('/:id', async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id);
    if (!reservation) {
      return res.status(404).json({ error: 'Reservation not found' });
    }
    res.json(reservation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update reservation status
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    
    if (!['pending', 'confirmed', 'cancelled'].includes(status)) {
      return res.status(400).json({ 
        error: 'Invalid status. Must be: pending, confirmed, or cancelled' 
      });
    }
    
    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    
    if (!reservation) {
      return res.status(404).json({ error: 'Reservation not found' });
    }
    
    res.json({
      message: 'Reservation status updated successfully',
      reservation
    });
    
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;