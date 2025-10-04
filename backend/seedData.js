const mongoose = require('mongoose');
const MenuItem = require('./models/MenuItem');
const ShopItem = require('./models/ShopItem');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/cafe_deck';

// Sample menu items
const menuItems = [
  // Coffee
  {
    name: "Espresso",
    category: "Coffee",
    description: "Rich and bold shot of pure coffee perfection",
    price: 350,
    image: "/images/espresso.jpg",
    featured: true
  },
  {
    name: "Cappuccino",
    category: "Coffee",
    description: "Classic Italian coffee with steamed milk and foam",
    price: 450,
    image: "/images/cappuccino.jpg",
    featured: true
  },
  {
    name: "Latte",
    category: "Coffee",
    description: "Smooth espresso with steamed milk and light foam",
    price: 500,
    image: "/images/latte.jpg"
  },
  {
    name: "Americano",
    category: "Coffee",
    description: "Espresso diluted with hot water for a smooth taste",
    price: 400,
    image: "/images/americano.jpg"
  },
  
  // Tea
  {
    name: "Ceylon Black Tea",
    category: "Tea",
    description: "Premium Sri Lankan black tea with rich flavor",
    price: 300,
    image: "/images/ceylon-tea.jpg",
    featured: true
  },
  {
    name: "Earl Grey",
    category: "Tea",
    description: "Classic bergamot-flavored black tea",
    price: 350,
    image: "/images/earl-grey.jpg"
  },
  {
    name: "Green Tea",
    category: "Tea",
    description: "Light and refreshing green tea with antioxidants",
    price: 320,
    image: "/images/green-tea.jpg"
  },
  
  // Snacks
  {
    name: "Croissant",
    category: "Snacks",
    description: "Buttery, flaky pastry baked to perfection",
    price: 280,
    image: "/images/croissant.jpg"
  },
  {
    name: "Club Sandwich",
    category: "Snacks",
    description: "Triple-layer sandwich with chicken, bacon, and vegetables",
    price: 850,
    image: "/images/club-sandwich.jpg"
  },
  
  // Desserts
  {
    name: "Chocolate Brownie",
    category: "Desserts",
    description: "Rich, fudgy brownie with chocolate chunks",
    price: 480,
    image: "/images/brownie.jpg"
  },
  {
    name: "Cheesecake",
    category: "Desserts",
    description: "Creamy New York style cheesecake with berry compote",
    price: 550,
    image: "/images/cheesecake.jpg"
  },
  
  // Cold Beverages
  {
    name: "Iced Coffee",
    category: "Cold Beverages",
    description: "Chilled coffee served over ice with milk",
    price: 420,
    image: "/images/iced-coffee.jpg"
  },
  {
    name: "Frappe",
    category: "Cold Beverages",
    description: "Blended iced coffee with whipped cream",
    price: 520,
    image: "/images/frappe.jpg"
  }
];

// Sample shop items
const shopItems = [
  {
    name: "Premium Ceylon Coffee Beans",
    category: "Coffee Beans",
    description: "Single origin coffee beans from Sri Lankan highlands",
    price: 1200,
    image: "/images/ceylon-beans.jpg",
    stock: 50,
    weight: "250g",
    sku: "CB001",
    featured: true
  },
  {
    name: "French Press",
    category: "Equipment",
    description: "Classic French press for perfect coffee brewing",
    price: 3500,
    image: "/images/french-press.jpg",
    stock: 15,
    sku: "EQ001"
  },
  {
    name: "Cafe Deck Mug",
    category: "Merchandise",
    description: "Premium ceramic mug with Cafe Deck logo",
    price: 800,
    image: "/images/cafe-mug.jpg",
    stock: 100,
    sku: "MG001",
    featured: true
  },
  {
    name: "Gift Card - LKR 2000",
    category: "Gift Cards",
    description: "Perfect gift for coffee lovers",
    price: 2000,
    image: "/images/gift-card.jpg",
    stock: 999,
    sku: "GC001"
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('Connected to MongoDB');
    
    // Clear existing data
    await MenuItem.deleteMany({});
    await ShopItem.deleteMany({});
    console.log('Cleared existing data');
    
    // Insert menu items
    await MenuItem.insertMany(menuItems);
    console.log(`Inserted ${menuItems.length} menu items`);
    
    // Insert shop items
    await ShopItem.insertMany(shopItems);
    console.log(`Inserted ${shopItems.length} shop items`);
    
    console.log('Database seeded successfully!');
    process.exit(0);
    
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();