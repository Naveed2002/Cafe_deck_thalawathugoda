const express = require('express');
const router = express.Router();

// In a real application, you would use a database model for gallery images
// For now, we'll use an in-memory array
let galleryImages = [
  '/images/image_coffe.png',
  '/images/image_coffe.png',
  '/images/image_coffe.png'
];

// GET all gallery images
router.get('/', (req, res) => {
  try {
    res.json(galleryImages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST add a new gallery image
router.post('/', (req, res) => {
  try {
    const { imageUrl } = req.body;
    
    if (!imageUrl) {
      return res.status(400).json({ error: 'Image URL is required' });
    }
    
    galleryImages.push(imageUrl);
    res.status(201).json({ message: 'Image added successfully', images: galleryImages });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE remove a gallery image
router.delete('/:index', (req, res) => {
  try {
    const index = parseInt(req.params.index);
    
    if (isNaN(index) || index < 0 || index >= galleryImages.length) {
      return res.status(400).json({ error: 'Invalid image index' });
    }
    
    galleryImages.splice(index, 1);
    res.json({ message: 'Image removed successfully', images: galleryImages });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;