import React, { useState } from 'react';
import search from '../Asset/Images/search icon.png';
import profile from '../Asset/Images/profile-icon.png';
import vector from '../Asset/Images/Vector (1).png';
import { NavLink, useNavigate } from 'react-router-dom';

function Header() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [dropDown, setDropDown] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    setToken(null);
    localStorage.removeItem("token");
    navigate('/signup'); // ✅ fixed path
  };

  return (
    <header className="w-full px-6 lg:px-12 py-4 flex items-center justify-between">
      {/* Left: Logo */}
      <div className="font-logo text-2xl font-semibold text-gray-800 tracking-widest">
        FOREVER<span className="text-pink-500">•</span>
      </div>

      {/* Middle: Navigation */}
      <nav className="hidden md:flex space-x-8 text-lg font-medium">
        <NavLink to="/" className="hover:text-primary transition">HOME</NavLink>
        <NavLink to="/collection" className="hover:text-primary transition">COLLECTION</NavLink>
        <NavLink to="/about" className="hover:text-primary transition">ABOUT</NavLink>
        <NavLink to="/contact" className="hover:text-primary transition">CONTACT</NavLink>
      </nav>

      {/* Admin Panel Button */}
      <a href="http://localhost:3001">
        <button className="font-medium bg-gray-100 h-10 rounded-xl w-32">Admin Panel</button>
      </a>

      {/* Right: Icons */}
      <div className="flex items-center space-x-6">
        {/* Search Icon */}
        <div className="w-6 h-6 cursor-pointer">
          <img src={search} alt="Search" className="w-full h-full" />
        </div>

        {/* Profile Icon + Dropdown */}
        {token ? (
          <div className="relative">
            <img
              src={profile}
              className="h-6 w-6 cursor-pointer"
              alt="profile-icon"
              onClick={() => setDropDown((prev) => !prev)}
            />
            {dropDown && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                <button
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  onClick={() => navigate('/orders')}
                >
                  Orders
                </button>
                <button
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <NavLink to="/signup"> {/* ✅ fixed path */}
            <img src={profile} alt="Profile" className="w-6 h-6 cursor-pointer" />
          </NavLink>
        )}

        {/* Cart Icon */}
        <div className="w-6 h-6 cursor-pointer">
          <img src={vector} alt="Cart" className="w-full h-full" />
        </div>
      </div>
    </header>
  );
}

export default Header;
