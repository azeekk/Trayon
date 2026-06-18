import React from 'react'
import { Router } from 'react-router-dom'

const Header = () => {
  return (
      <header className="bg-white shadow-sm sticky top-0 z-50">
  <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
    
    {/* Logo */}
    <div>
      <h1 className="text-2xl font-bold tracking-wide">
        Furni<span className="text-gray-500">Craft</span>
      </h1>
    </div>

    {/* Navigation Links */}
    <ul className="hidden md:flex items-center gap-8 font-medium">
      <li>
        <a href="#" className="hover:text-gray-500 transition">
          Home
        </a>
      </li>
      <li>
        <a href="#" className="hover:text-gray-500 transition">
          Shop
        </a>
      </li>
      <li>
        <a href="#" className="hover:text-gray-500 transition">
          Categories
        </a>
      </li>
      <li>
        <a href="#" className="hover:text-gray-500 transition">
          About
        </a>
      </li>
      <li>
        <a href="#" className="hover:text-gray-500 transition">
          Contact
        </a>
      </li>
    </ul>

    {/* Actions */}
    <div className="flex items-center gap-4">
      <a href="/trayon/login">
      <button className="hidden md:block border border-black px-4 py-2 rounded-lg hover:bg-black hover:text-white transition">
        Login
      </button>
      </a>

      <button className="bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition">
        Cart (0)
      </button>
    </div>
  </nav>
</header>
  )
}

export default Header
