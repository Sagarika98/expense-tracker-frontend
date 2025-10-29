import React, { useState } from 'react';

const ExpenseFilter = ({ onFilter }) => {
  const [filters, setFilters] = useState({
    category: '',
    startDate: '',
    endDate: '',
    q: '',
  });

  const handleChange = (e) => {
    const newFilters = { ...filters, [e.target.name]: e.target.value };
    setFilters(newFilters);
    onFilter(newFilters);
  };

  const handleReset = () => {
    const resetFilters = { category: '', startDate: '', endDate: '', q: '' };
    setFilters(resetFilters);
    onFilter(resetFilters);
  };

  return (
    <div className="bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl p-8 mb-8 border border-white/20 animate-slide-up">
      <div className="flex items-center space-x-4 mb-6">
        <div className="p-3 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl shadow-lg">
          <span className="text-3xl">🔍</span>
        </div>
        <div>
          <h3 className="text-2xl font-black text-white">Filter Expenses</h3>
          <p className="text-white/70">Narrow down your search</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <div>
          <label className="block text-sm font-bold text-white mb-2 ml-1">
            🔎 Search
          </label>
          <input
            type="text"
            name="q"
            value={filters.q}
            onChange={handleChange}
            placeholder="Search title or notes..."
            className="w-full px-4 py-3 bg-white/10 backdrop-blur-md border-2 border-white/20 rounded-xl focus:border-blue-300 focus:ring-4 focus:ring-blue-300/20 transition-all outline-none text-white placeholder-white/40 font-medium hover:bg-white/20"
          />
        </div>
        
        <div>
          <label className="block text-sm font-bold text-white mb-2 ml-1">
            🏷️ Category
          </label>
          <select
            name="category"
            value={filters.category}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-white/10 backdrop-blur-md border-2 border-white/20 rounded-xl focus:border-purple-300 focus:ring-4 focus:ring-purple-300/20 transition-all outline-none text-white font-medium hover:bg-white/20 cursor-pointer"
          >
            <option value="" className="bg-gray-800">All Categories</option>
            <option value="Food" className="bg-gray-800">🍔 Food</option>
            <option value="Transport" className="bg-gray-800">🚗 Transport</option>
            <option value="Entertainment" className="bg-gray-800">🎬 Entertainment</option>
            <option value="Shopping" className="bg-gray-800">🛍️ Shopping</option>
            <option value="Bills" className="bg-gray-800">💡 Bills</option>
            <option value="Health" className="bg-gray-800">🏥 Health</option>
            <option value="Other" className="bg-gray-800">📦 Other</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-bold text-white mb-2 ml-1">
            📅 Start Date
          </label>
          <input
            type="date"
            name="startDate"
            value={filters.startDate}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-white/10 backdrop-blur-md border-2 border-white/20 rounded-xl focus:border-green-300 focus:ring-4 focus:ring-green-300/20 transition-all outline-none text-white font-medium hover:bg-white/20"
          />
        </div>
        
        <div>
          <label className="block text-sm font-bold text-white mb-2 ml-1">
            📅 End Date
          </label>
          <input
            type="date"
            name="endDate"
            value={filters.endDate}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-white/10 backdrop-blur-md border-2 border-white/20 rounded-xl focus:border-pink-300 focus:ring-4 focus:ring-pink-300/20 transition-all outline-none text-white font-medium hover:bg-white/20"
          />
        </div>
      </div>
      
      <button
        onClick={handleReset}
        className="px-6 py-3 bg-white/20 backdrop-blur-md text-white font-bold rounded-xl border-2 border-white/30 hover:bg-white/30 hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg"
      >
        🔄 Reset Filters
      </button>
    </div>
  );
};

export default ExpenseFilter;
