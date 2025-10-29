import React, { useState, useEffect } from 'react';
import axios from '../../api/axios';
import { toast } from 'react-toastify';

const ExpenseForm = ({ editExpense, onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: '',
    date: '',
    notes: '',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editExpense) {
      setFormData({
        title: editExpense.title,
        amount: editExpense.amount,
        category: editExpense.category,
        date: editExpense.date.split('T')[0],
        notes: editExpense.notes || '',
      });
    }
  }, [editExpense]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editExpense) {
        await axios.put(`/expenses/${editExpense._id}`, formData);
        toast.success('Expense updated successfully!');
      } else {
        await axios.post('/expenses', formData);
        toast.success('Expense added successfully!');
      }
      setFormData({ title: '', amount: '', category: '', date: '', notes: '' });
      onSuccess();
    } catch (error) {
      toast.error(error.response?.data?.msg || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl p-8 mb-8 border border-white/20 animate-slide-up">
      <div className="flex items-center space-x-4 mb-8">
        <div className="p-4 bg-gradient-to-br from-green-400 to-blue-500 rounded-2xl shadow-lg">
          <span className="text-4xl">{editExpense ? '✏️' : '➕'}</span>
        </div>
        <div>
          <h3 className="text-3xl font-black text-white">
            {editExpense ? 'Edit Expense' : 'Add New Expense'}
          </h3>
          <p className="text-white/70">Fill in the details below</p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="group">
            <label className="block text-sm font-bold text-white mb-2 ml-1 flex items-center">
              <span className="mr-2">📝</span>
              Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="e.g., Grocery shopping"
              className="w-full px-5 py-4 bg-white/10 backdrop-blur-md border-2 border-white/20 rounded-2xl focus:border-blue-300 focus:ring-4 focus:ring-blue-300/20 transition-all outline-none text-white placeholder-white/40 font-medium hover:bg-white/20"
            />
          </div>
          
          <div className="group">
            <label className="block text-sm font-bold text-white mb-2 ml-1 flex items-center">
              <span className="mr-2">💵</span>
              Amount *
            </label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              required
              min="0.01"
              step="0.01"
              placeholder="0.00"
              className="w-full px-5 py-4 bg-white/10 backdrop-blur-md border-2 border-white/20 rounded-2xl focus:border-green-300 focus:ring-4 focus:ring-green-300/20 transition-all outline-none text-white placeholder-white/40 font-medium hover:bg-white/20"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="group">
            <label className="block text-sm font-bold text-white mb-2 ml-1 flex items-center">
              <span className="mr-2">🏷️</span>
              Category *
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="w-full px-5 py-4 bg-white/10 backdrop-blur-md border-2 border-white/20 rounded-2xl focus:border-purple-300 focus:ring-4 focus:ring-purple-300/20 transition-all outline-none text-white font-medium hover:bg-white/20 cursor-pointer"
            >
              <option value="" className="bg-gray-800">Select category</option>
              <option value="Food" className="bg-gray-800">🍔 Food</option>
              <option value="Transport" className="bg-gray-800">🚗 Transport</option>
              <option value="Entertainment" className="bg-gray-800">🎬 Entertainment</option>
              <option value="Shopping" className="bg-gray-800">🛍️ Shopping</option>
              <option value="Bills" className="bg-gray-800">💡 Bills</option>
              <option value="Health" className="bg-gray-800">🏥 Health</option>
              <option value="Other" className="bg-gray-800">📦 Other</option>
            </select>
          </div>
          
          <div className="group">
            <label className="block text-sm font-bold text-white mb-2 ml-1 flex items-center">
              <span className="mr-2">📅</span>
              Date *
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              className="w-full px-5 py-4 bg-white/10 backdrop-blur-md border-2 border-white/20 rounded-2xl focus:border-pink-300 focus:ring-4 focus:ring-pink-300/20 transition-all outline-none text-white font-medium hover:bg-white/20"
            />
          </div>
        </div>
        
        <div className="group">
          <label className="block text-sm font-bold text-white mb-2 ml-1 flex items-center">
            <span className="mr-2">📋</span>
            Notes (Optional)
          </label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Add any additional details..."
            rows="4"
            className="w-full px-5 py-4 bg-white/10 backdrop-blur-md border-2 border-white/20 rounded-2xl focus:border-yellow-300 focus:ring-4 focus:ring-yellow-300/20 transition-all outline-none text-white placeholder-white/40 resize-none font-medium hover:bg-white/20"
          />
        </div>
        
        <div className="flex gap-4 pt-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 py-4 bg-gradient-to-r from-green-400 via-blue-500 to-purple-500 text-white font-black text-lg rounded-2xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-xl"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Saving...
              </span>
            ) : (
              <span>{editExpense ? '💾 Update Expense' : '✨ Add Expense'}</span>
            )}
          </button>
          
          {editExpense && (
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 py-4 bg-white/20 backdrop-blur-md text-white font-bold text-lg rounded-2xl border-2 border-white/30 hover:bg-white/30 hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg"
            >
              ❌ Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default ExpenseForm;
