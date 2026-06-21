import React, { useState } from "react";

import { FaMoon, FaSun, FaShoppingCart, FaUserCircle } from "react-icons/fa";

import { LuShoppingBag } from "react-icons/lu";

import { NavLink, useNavigate } from "react-router-dom";
import Login from "../pages/Login";

const Nav = () => {
  const [darkMode, setDarkMode] = useState(false);

  // Change this based on authentication state
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate("/Login");
  };

  return (
    <nav
      className={`shadow-md h-18 ${
        darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-800"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div
          className={`text-2xl font-bold ${darkMode ? "text-white" : "text-blue-600"} cursor-pointer`}
        >
          <NavLink to="/" className="flex items-center gap-2">
            <LuShoppingBag />
            ShopHub
          </NavLink>
        </div>
        {/* Nav Links */}

        <ul className="hidden md:flex items-center gap-8 font-medium">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1"
                : "hover:text-blue-500 transition duration-300"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/Product"
            className={({ isActive }) =>
              isActive
                ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1"
                : "hover:text-blue-500 transition duration-300"
            }
          >
            Shop
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive
                ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1"
                : "hover:text-blue-500 transition duration-300"
            }
          >
            Categories
          </NavLink>

          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `flex items-center gap-2 transition duration-300 ${
                isActive
                  ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1"
                  : "hover:text-blue-500"
              }`
            }
          >
            Deals
          </NavLink>
        </ul>
        {/* Right Section */}
        <div className="flex items-center gap-5">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="text-xl p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>

          <button className="text-xl p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition">
            <FaShoppingCart />
          </button>

          {/* Login or Avatar */}
          {!isLoggedIn ? (
            <button
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-medium transition"
              onClick={handleNavigate}
            >
              Login
            </button>
          ) : (
            <div className="cursor-pointer">
              <img
                src="https://i.pravatar.cc/150?img=12"
                alt="Profile"
                className="w-10 h-10 rounded-full border-2 border-blue-500 object-cover"
              />
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Nav;
