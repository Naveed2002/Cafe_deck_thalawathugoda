import React from "react";
import { Link } from "react-router-dom";

import logo from "../assets/images/cafe_deck_logo.png";

const Navbar = ({ onReservationClick }) => {
  return (
    <nav
      className="flex items-center justify-between px-10 py-5 shadow-sm"
      style={{ backgroundColor: "#D9D9D9" }}
    >
      {/* Left - Logo */}
      <div className="flex items-center space-x-3">
        <Link to="/">
          <img
            src={logo}
            alt="Cafe Deck"
            className="w-10 h-10 rounded-full"
          />
        </Link>
        <Link to="/" className="font-semibold text-black">
          Cafe Deck
        </Link>
      </div>

      {/* Center - Nav Links */}
      <ul className="flex items-center space-x-10 text-black font-medium">
        <li className="cursor-pointer">
          <Link to="/">Home</Link>
        </li>
        <li className="cursor-pointer">
          <Link to="/">Menu</Link>
        </li>
        <li className="cursor-pointer">
          <Link to="/">About Us</Link>
        </li>
        <li className="cursor-pointer">
          <Link to="/">Shop</Link>
        </li>
        <li className="cursor-pointer">
          <Link to="/">Locations</Link>
        </li>
      </ul>

      {/* Right - Reservation Button */}
      <button 
        className="px-5 py-2 bg-black text-white rounded-lg"
        onClick={onReservationClick}
      >
        Reservation
      </button>
    </nav>
  );
};

export default Navbar;