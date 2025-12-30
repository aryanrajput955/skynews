import React, { useState } from 'react';
import logo from '../assets/logo.png';
import { Link } from 'react-router-dom';
import { Menu, X, Search } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const categories = [
    { name: 'Travel', path: '/category/travel' },
    { name: 'Fashion', path: '/category/fashion' },
    { name: 'Health', path: '/category/health' },
    { name: 'Entertainment', path: '/category/entertainment' },
    { name: 'Tech', path: '/category/tech' },
    { name: 'About', path: '/about' },
  ];

  return (
    <nav className="bg-sky-900 sticky top-0 z-50 shadow-md border-t-4 border-red-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/">
              <img src={logo} alt="SkyNews" className="h-16  w-auto" />
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {categories.map((category) => (
                <Link
                  key={category.name}
                  to={category.path}
                  className="text-gray-300 hover:text-white px-1 py-2 text-sm font-bold uppercase tracking-widest transition-colors duration-200"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Search Icon (Placeholder) */}
          <div className="hidden md:block">
            <button className="text-gray-400 hover:text-sky-900 focus:outline-none">
              <Search size={20} />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-sky-900 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={category.path}
                onClick={() => setIsOpen(false)}
                className="text-gray-600 hover:text-red-600 block px-3 py-2 rounded-md text-base font-bold uppercase tracking-wider"
              >
                {category.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
