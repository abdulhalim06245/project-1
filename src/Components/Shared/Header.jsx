import React, { useState } from "react";
import { CiSearch, CiHeart, CiShoppingCart } from "react-icons/ci";
import { FaCodeCompare } from "react-icons/fa6";
import { IoPersonAddOutline } from "react-icons/io5";
import { CgMenuGridR } from "react-icons/cg";
import { RiArrowDropDownLine } from "react-icons/ri";
import { FaHeadphones } from "react-icons/fa";
import { Link, Links, NavLink } from "react-router";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="shadow-sm">
      <div className="hidden lg:flex items-center justify-between container mx-auto px-4 lg:px-12 py-4">
        <div>
          <img
            className="w-32 lg:w-48"
            src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/logo.svg"
            alt="logo"
          />
        </div>

        <div className="hidden lg:flex items-center border border-green-400 px-4 mx-8">
          <p className="text-lg py-4 mr-10">
            All Categories <span className="px-4 text-gray-400">|</span>
          </p>
          <p className="text-gray-500 mr-40">Search for items ......</p>
          <div className="text-3xl">
            <CiSearch />
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-6">
          <div className="flex items-center gap-1">
            <FaCodeCompare className="text-2xl" />
            <p>Compare</p>
          </div>
          <div className="flex items-center gap-1">
            <CiHeart className="text-3xl" />
            <p>Wishlist</p>
          </div>
          <div className="flex items-center gap-1">
            <CiShoppingCart className="text-3xl" />
            <p>Cart</p>
          </div>
          <div className="flex items-center gap-1">
            <IoPersonAddOutline className="text-2xl" />
            <p>Account</p>
          </div>
        </div>
      </div>

      <div className="flex lg:hidden items-center justify-between px-3 py-2 shadow-sm">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl focus:outline-none"
        >
          <CgMenuGridR />
        </button>

        <img
          className="w-32"
          src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/logo.svg"
          alt="logo"
        />

        <div className="flex items-center gap-3 text-xl">
          <CiShoppingCart />
          <IoPersonAddOutline />
        </div>
      </div>

      {/* ✅ navbar only visible on large screens */}
      <div className="hidden lg:flex navbar bg-base-100 shadow-sm px-4 lg:px-12">
        <div className="navbar-start">
          <div className="flex items-center bg-green-500 rounded-md px-4 py-2 gap-2 text-white font-medium">
            <CgMenuGridR className="text-2xl" />
            <span className="text-xl">Browse All Categories</span>
            <RiArrowDropDownLine className="text-3xl" />
          </div>
        </div>

        <div className="navbar-center">
          <ul className="menu menu-horizontal px-1 text-lg gap-3 font-semibold">
            <li><NavLink className={({isActive})=> isActive ? `text-green-500 scale-110`:``} to="/Deal">Deals</NavLink></li>
            <li><NavLink className={({isActive})=> isActive ? `text-green-500 scale-110`:``} to="/">Home</NavLink></li>
            <li><NavLink className={({isActive})=> isActive ? `text-green-500 scale-110`:``} to="/About">About</NavLink></li>
            <li><NavLink className={({isActive})=> isActive ? `text-green-500 scale-110`:``} to="/Shop">Shop</NavLink></li>
            <li><NavLink className={({isActive})=> isActive ? `text-green-500 scale-110`:``} to="/Vendors">Vendors</NavLink></li>
            <li><NavLink className={({isActive})=> isActive ? `text-green-500 scale-110`:``} to="/MegaMenu">Mega menu</NavLink></li>
            <li><NavLink className={({isActive})=> isActive ? `text-green-500 scale-110`:``} to="/Pages">Pages</NavLink></li>
            <li><NavLink className={({isActive})=> isActive ? `text-green-500 scale-110`:``} to="/Blog">Blog</NavLink></li>
            <li><NavLink className={({isActive})=> isActive ? `text-green-500 scale-110`:``} to="Contact">Contact</NavLink></li>
          </ul>
        </div>

        <div className="navbar-end items-center gap-2">
          <FaHeadphones className="text-5xl" />
          <div>
            <p className="text-green-500 text-xl font-bold">1990 - 888</p>
            <p>24/7 support center</p>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-white shadow-md border-t py-4">
          <ul className="flex flex-col items-center gap-3 font-semibold text-gray-700">
             <li><NavLink to="/Deals">Deals</NavLink></li>
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/About">About</NavLink></li>
            <li><NavLink to="/About">Shop</NavLink></li>
            <li><NavLink to="/About">Vendors</NavLink></li>
            <li><NavLink to="/About">Mega menu</NavLink></li>
            <li><NavLink to="/About">Pages</NavLink></li>
            <li><NavLink to="/About">Blog</NavLink></li>
            <li><NavLink to="Contact">Contact</NavLink></li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Header;
