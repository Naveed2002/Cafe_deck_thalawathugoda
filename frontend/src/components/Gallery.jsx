// src/components/Gallery.jsx
import React from "react";

// Example images (replace with your own)
import cappuccino1 from "../assets/images/Cortado.jpg";
import cappuccino2 from "../assets/images/Frappuccino.jpg";
import cappuccino3 from "../assets/images/latte.jpg";
import dessert1 from "../assets/images/ph2.jpg";
import dessert2 from "../assets/images/nespresso.jpg";
import mocha from "../assets/images/mocha.jpg";

const images = [
  cappuccino1,
  cappuccino2,
  cappuccino3,
  dessert1,
  dessert2,
  mocha,
  cappuccino1,
  cappuccino2,
  cappuccino3,
  dessert1
];

const Gallery = () => {
  return (
    <div className="bg-black py-48 px-6">
      <h2 className="text-white text-5xl py-8 font-semibold text-center mb-8">
        Cafe Galleria
      </h2>

      <div
        className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4"
      >
        {images.map((img, index) => (
          <div key={index} className="break-inside-avoid">
            <img
              src={img}
              alt={`Cafe Item ${index + 1}`}
              className="w-full rounded-lg mb-4 hover:scale-105 transition-transform duration-300"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;