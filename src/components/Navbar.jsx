import React, { useContext, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { BookOpen, Menu, X } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (path) => {
    return location.pathname === path ? "text-blue-600 font-semibold" : "text-gray-600 hover:text-blue-600 transition";
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-[100]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity min-w-0">
            <BookOpen className="text-blue-600 h-7 w-7 sm:h-8 sm:w-8 shrink-0" />
            <span className="font-bold text-lg sm:text-xl text-gray-800 tracking-tight truncate">MK Tuition Points</span>
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path} className={isActive(link.path)}>
                {link.name}
              </Link>
            ))}
            
            {user ? (
              <div className="flex items-center gap-4 border-l pl-8 ml-4 border-gray-100">
                <Link to="/dashboard" className="font-medium text-gray-800 hover:text-blue-600 transition">
                  Dashboard
                </Link>
                <button 
                  onClick={logout} 
                  className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-all text-sm font-semibold active:scale-95"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all shadow-md hover:shadow-lg active:scale-95 font-semibold text-sm">
                Log In
              </Link>
            )}
          </div>

          {/* Mobile Menu Button - More visible and explicit */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="p-2 ml-2 rounded-md bg-gray-50 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all border border-gray-200"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel - Simplified with block/hidden for reliability */}
      <div 
        className={`${isOpen ? 'block' : 'hidden'} md:hidden bg-white border-t border-gray-100 shadow-xl absolute top-16 left-0 right-0 z-[110] animate-in slide-in-from-top duration-200`}
      >
        <div className="px-4 py-6 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-3 rounded-lg text-base font-semibold transition-colors ${
                location.pathname === link.path 
                  ? "bg-blue-600 text-white shadow-md shadow-blue-100" 
                  : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
              }`}
            >
              {link.name}
            </Link>
          ))}
          
          <div className="pt-4 mt-4 border-t border-gray-100">
            {user ? (
              <div className="space-y-3">
                <Link
                  to="/dashboard"
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 text-base font-semibold text-gray-800 hover:bg-gray-50 rounded-lg transition"
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setIsOpen(false);
                  }}
                  className="w-full text-left py-3 px-5 bg-red-50 text-red-600 rounded-lg font-bold hover:bg-red-100 transition active:scale-[0.98]"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="block w-full py-3.5 px-4 bg-blue-600 text-white rounded-lg text-center font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-100 active:scale-[0.98]"
              >
                Log In
              </Link>
            )}
          </div>
        </div>
      </div>
      
      {/* Overlay to close menu on outside click */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-[90] md:hidden" 
          onClick={() => setIsOpen(false)}
        />
      )}
    </nav>
  );
};

export default Navbar;
