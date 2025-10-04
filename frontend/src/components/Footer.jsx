import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa"; 


const Footer = () => {
  return (
    <footer id="contact" className="bg-black text-white py-12">
      <div className="container-custom">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-white-300 mb-4">Cafe Deck</h3>
            <p className="text-gray-400 mb-4 max-w-md">
              Authentic Sri Lankan coffee experience in the heart of Colombo. 
              We serve the finest Ceylon coffee with a modern twist.
            </p>
            <div className="flex space-x-4">
  <a
    href="#"
    className="text-gray-400 hover:text-coffee-300 transition-colors"
    aria-label="Facebook"
  >
    <FaFacebookF className="text-2xl" />
  </a>

  <a
    href="#"
    className="text-gray-400 hover:text-coffee-300 transition-colors"
    aria-label="Instagram"
  >
    <FaInstagram className="text-2xl" />
  </a>

  <a
    href="#"
    className="text-gray-400 hover:text-coffee-300 transition-colors"
    aria-label="Twitter"
  >
    <FaTwitter className="text-2xl" />
  </a>
</div>

          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#menu" className="text-gray-400 hover:text-coffee-300 transition-colors">Menu</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-coffee-300 transition-colors">About Us</a></li>
              <li><a href="#reservation" className="text-gray-400 hover:text-coffee-300 transition-colors">Reservations</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-coffee-300 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
            <div className="space-y-2 text-gray-400">
              <p>290 U Salinda Dissanayaka Mawatha, Ruhunupura, Thalawathugoda</p>
              <p>076 136 9157</p>
              <p>email@cafedeck.lk</p>
              <p>Daily: 8:00 AM - 10:00 PM</p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-500">
            © 2024 Cafe Deck. All rights reserved. Made with ❤️ in Sri Lanka.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
