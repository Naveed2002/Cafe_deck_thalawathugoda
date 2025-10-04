import React, { useState } from "react";
import cortadoImage from "../assets/images/Cortado.jpg";
import frappuccinoImage from "../assets/images/Frappuccino.jpg";
import latteImage from "../assets/images/latte.jpg";
import mochaImage from "../assets/images/mocha.jpg";
import nespressoImage from "../assets/images/nespresso.jpg";
import ph2Image from "../assets/images/ph2.jpg";

export default function MenuSection() {
  // Hardcoded categories
  const categories = ['Coffee', 'Tea', 'Snacks', 'Desserts', 'Cold Beverages'];
  
  // Hardcoded menu items with LKR prices
  const menuItems = {
    'Coffee': [
      {
        _id: '1',
        name: 'Cortado',
        category: 'Coffee',
        description: 'Espresso with a small amount of steamed milk',
        price: 750,
        image: cortadoImage,
        available: true,
        featured: true
      },
      {
        _id: '2',
        name: 'Latte',
        category: 'Coffee',
        description: 'Espresso with steamed milk and a light layer of foam',
        price: 850,
        image: latteImage,
        available: true,
        featured: true
      },
      {
        _id: '3',
        name: 'Mocha',
        category: 'Coffee',
        description: 'Espresso with chocolate and steamed milk',
        price: 950,
        image: mochaImage,
        available: true,
        featured: false
      },
      {
        _id: '4',
        name: 'Cappuccino',
        category: 'Coffee',
        description: 'Espresso with steamed milk and thick foam',
        price: 800,
        image: cortadoImage,
        available: true,
        featured: false
      }
    ],
    'Tea': [
      {
        _id: '5',
        name: 'Green Tea',
        category: 'Tea',
        description: 'Freshly brewed green tea leaves',
        price: 450,
        image: ph2Image,
        available: true,
        featured: false
      },
      {
        _id: '6',
        name: 'Black Tea',
        category: 'Tea',
        description: 'Strong and aromatic black tea',
        price: 400,
        image: ph2Image,
        available: true,
        featured: false
      },
      {
        _id: '7',
        name: 'Herbal Tea',
        category: 'Tea',
        description: 'A blend of herbs and spices',
        price: 500,
        image: ph2Image,
        available: true,
        featured: false
      },
      {
        _id: '8',
        name: 'Chai Latte',
        category: 'Tea',
        description: 'Spiced tea with steamed milk',
        price: 600,
        image: ph2Image,
        available: true,
        featured: false
      }
    ],
    'Snacks': [
      {
        _id: '9',
        name: 'Croissant',
        category: 'Snacks',
        description: 'Buttery and flaky French pastry',
        price: 700,
        image: nespressoImage,
        available: true,
        featured: false
      },
      {
        _id: '10',
        name: 'Sandwich',
        category: 'Snacks',
        description: 'Freshly made sandwich with vegetables',
        price: 1200,
        image: nespressoImage,
        available: true,
        featured: false
      },
      {
        _id: '11',
        name: 'Muffin',
        category: 'Snacks',
        description: 'Blueberry muffin baked fresh daily',
        price: 650,
        image: nespressoImage,
        available: true,
        featured: false
      },
      {
        _id: '12',
        name: 'Cookies',
        category: 'Snacks',
        description: 'Homemade chocolate chip cookies',
        price: 550,
        image: nespressoImage,
        available: true,
        featured: false
      }
    ],
    'Desserts': [
      {
        _id: '13',
        name: 'Cheesecake',
        category: 'Desserts',
        description: 'Creamy New York style cheesecake',
        price: 1500,
        image: ph2Image,
        available: true,
        featured: false
      },
      {
        _id: '14',
        name: 'Brownie',
        category: 'Desserts',
        description: 'Rich chocolate brownie with nuts',
        price: 800,
        image: ph2Image,
        available: true,
        featured: false
      },
      {
        _id: '15',
        name: 'Tiramisu',
        category: 'Desserts',
        description: 'Classic Italian coffee-flavored dessert',
        price: 1200,
        image: ph2Image,
        available: true,
        featured: false
      },
      {
        _id: '16',
        name: 'Ice Cream',
        category: 'Desserts',
        description: 'Vanilla ice cream with chocolate sauce',
        price: 900,
        image: ph2Image,
        available: true,
        featured: false
      }
    ],
    'Cold Beverages': [
      {
        _id: '17',
        name: 'Frappuccino',
        category: 'Cold Beverages',
        description: 'Blended iced coffee with milk and flavorings',
        price: 1100,
        image: frappuccinoImage,
        available: true,
        featured: false
      },
      {
        _id: '18',
        name: 'Iced Latte',
        category: 'Cold Beverages',
        description: 'Chilled latte with ice cubes',
        price: 950,
        image: frappuccinoImage,
        available: true,
        featured: false
      },
      {
        _id: '19',
        name: 'Lemonade',
        category: 'Cold Beverages',
        description: 'Freshly squeezed lemonade',
        price: 600,
        image: frappuccinoImage,
        available: true,
        featured: false
      },
      {
        _id: '20',
        name: 'Smoothie',
        category: 'Cold Beverages',
        description: 'Mixed fruit smoothie with yogurt',
        price: 1000,
        image: frappuccinoImage,
        available: true,
        featured: false
      }
    ]
  };

  const [activeCategory, setActiveCategory] = useState("Coffee");

  // Format price as LKR
  const formatPrice = (price) => {
    return `LKR ${price.toLocaleString()}`;
  };

  return (
    <section className="w-full min-h-screen bg-black py-10 px-6">
      <h2 className="text-white text-3xl py-5 font-semibold text-center mb-6">
        Menu
      </h2>
      
      {/* Menu Tabs */}
      <div className="flex justify-center space-x-6 overflow-x-auto pb-4">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`flex-shrink-0 px-6 py-2 rounded-full font-semibold transition-colors duration-300 ${
              activeCategory === category
                ? "bg-white text-black"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="flex flex-wrap gap-8 mt-8 justify-center">
        {menuItems[activeCategory] && menuItems[activeCategory].map((product) => (
          <div
            key={product._id}
            className="w-[300px] h-[450px] flex flex-col items-center text-center rounded-lg overflow-hidden transition-transform duration-300 hover:scale-105"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[380px] object-cover"
            />
            <div className="mt-2 py-4">
              <h3 className="text-white font-semibold text-xl">{product.name}</h3>
              <p className="text-gray-400 mt-2">{product.description}</p>
              <p className="text-white font-bold mt-2">{formatPrice(product.price)}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}