import React, { useState } from "react";
import {
  MapPin,
  Mail,
  PhoneCall,
  Linkedin,
  Instagram,
  Facebook,
  Menu,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <footer className="bg-black text-white py-6 px-4 relative">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center md:items-start space-y-4 md:space-y-0 md:space-x-10">
        
        {/* Left: Address */}
        <div className="flex items-start space-x-2 text-sm">
          <MapPin className="text-orange-500 mt-1" size={18} />
          <p className="text-gray-300">
            Talent Mesh, 16192 Coastal Highway, 19958, Sussex, INDIA
          </p>
        </div>

        {/* Right: Contact Info + Menu Button */}
        <div className="flex items-center space-x-4">
          {/* Contact info is always visible */}
          <div className="hidden md:flex flex-col md:flex-row md:items-start space-y-2 md:space-y-0 md:space-x-4 text-sm">
            <div className="flex items-center space-x-2">
              <Mail className="text-orange-500" size={18} />
              <span className="text-gray-300">TalentMesh@gmail.com</span>
            </div>
            <div className="flex items-center space-x-2">
              <PhoneCall className="text-orange-500" size={18} />
              <span className="text-gray-300">+1 3025979044</span>
            </div>

            {/* Social icons */}
            <div className="flex space-x-3 ml-4">
              <a href="#" className="text-orange-500 hover:text-white">
                <Linkedin size={18} />
              </a>
              <a href="#" className="text-orange-500 hover:text-white">
                <Instagram size={18} />
              </a>
              <a href="#" className="text-orange-500 hover:text-white">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Menu Button - Always Visible */}
          <button
            className="text-orange-500 hover:text-white"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Dropdown Menu */}
      {menuOpen && (
        <div className="absolute right-4 top-full mt-2 bg-gray-900 border border-gray-700 rounded-lg shadow-lg flex flex-col w-48 p-4 space-y-2 z-50">
          <Link
            to="/register"
            className="text-white hover:text-orange-500"
            onClick={() => setMenuOpen(false)}
          >
            Register
          </Link>
          <Link
            to="/jobs"
            className="text-white hover:text-orange-500"
            onClick={() => setMenuOpen(false)}
          >
            View Jobs
          </Link>
          <Link
            to="/admin-login"
            className="text-white hover:text-orange-500"
            onClick={() => setMenuOpen(false)}
          >
            Admin Login
          </Link>
          <Link
            to="/contact"
            className="text-white hover:text-orange-500"
            onClick={() => setMenuOpen(false)}
          >
            Contact Us
          </Link>
        </div>
      )}
    </footer>
  );
}

export default Navbar;
