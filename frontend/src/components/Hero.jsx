import React, { useEffect, useState } from "react";
import coffeeCup from "../assets/images/image_coffe.png"; 
import backMask from "../assets/images/back_mask.png";
import leaf from "../assets/images/bg_leaf.png";


export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100); // trigger animation
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ 
          backgroundImage: `url(${backMask})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      
      {/* Leaf decoration */}
      <img 
        src={leaf} 
        alt="Leaf decoration" 
        className="absolute top-10 right-10 w-32 h-32 opacity-20"
      />
      
      {/* Main content container */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <div className={`transition-all duration-1000 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="relative">
            {/* Title text - white for visibility on black background */}
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Cafe <span className="text-gray-200">Deck</span>
            </h1>
            
            {/* Subtitle - lighter gray for better visibility */}
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl">
              Experience the finest coffee and ambiance in town
            </p>
            
            {/* Explore button - white with black text for contrast */}
            <button className="bg-white text-black font-bold py-3 px-8 rounded-full text-lg transition duration-300 transform hover:scale-105 mb-10">
              Explore Menu
            </button>
            
            {/* Larger coffee cup image centered */}
            <div className="flex justify-center">
              <img 
                src={coffeeCup} 
                alt="Coffee Cup" 
                className="w-3/4 max-w-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}