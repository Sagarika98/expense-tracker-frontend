import React from 'react';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { logout } = useAuth();

  return (
    <nav className="bg-white/10 backdrop-blur-xl shadow-xl sticky top-0 z-50 border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-3 animate-slide-up">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg transform hover:rotate-12 transition-transform duration-300">
              <span className="text-2xl">💰</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-white drop-shadow-lg">
              Expense<span className="text-yellow-300">Tracker</span>
            </h1>
          </div>
          <button
            onClick={logout}
            className="group px-6 py-3 bg-white/20 backdrop-blur-md text-white font-bold rounded-xl border border-white/30 hover:bg-red-500 hover:border-red-400 hover:scale-105 transition-all duration-300 shadow-lg"
          >
            <span className="flex items-center space-x-2">
              <span>🚪</span>
              <span>Logout</span>
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
