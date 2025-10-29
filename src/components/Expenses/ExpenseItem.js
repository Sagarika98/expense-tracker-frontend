import React from 'react';

const ExpenseItem = ({ expense, onEdit, onDelete }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getCategoryData = (category) => {
    const categories = {
      Food: { emoji: '🍔', color: 'from-orange-400 to-red-500' },
      Transport: { emoji: '🚗', color: 'from-blue-400 to-cyan-500' },
      Entertainment: { emoji: '🎬', color: 'from-purple-400 to-pink-500' },
      Shopping: { emoji: '🛍️', color: 'from-pink-400 to-rose-500' },
      Bills: { emoji: '💡', color: 'from-yellow-400 to-orange-500' },
      Health: { emoji: '🏥', color: 'from-green-400 to-emerald-500' },
      Other: { emoji: '📦', color: 'from-gray-400 to-slate-500' },
    };
    return categories[category] || categories.Other;
  };

  const categoryData = getCategoryData(expense.category);

  return (
    <div className="group bg-white/10 backdrop-blur-2xl border-2 border-white/20 rounded-2xl p-6 hover:bg-white/20 hover:border-white/40 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 relative overflow-hidden">
      {/* Gradient Border Effect on Hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"></div>
      
      <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div className="flex-1">
          <div className="flex items-start space-x-4">
            <div className={`p-3 bg-gradient-to-br ${categoryData.color} rounded-xl shadow-lg flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
              <span className="text-3xl">{categoryData.emoji}</span>
            </div>
            
            <div className="flex-1">
              <h4 className="text-xl font-black text-white mb-2 group-hover:text-yellow-300 transition-colors">
                {expense.title}
              </h4>
              
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className={`inline-flex items-center px-4 py-1.5 bg-gradient-to-r ${categoryData.color} text-white text-sm font-bold rounded-full shadow-md`}>
                  {expense.category}
                </span>
                <span className="text-white/80 text-sm font-semibold flex items-center">
                  <span className="mr-1">📅</span>
                  {formatDate(expense.date)}
                </span>
              </div>
              
              {expense.notes && (
                <p className="mt-3 pt-3 border-t border-white/20 text-white/90 italic text-sm leading-relaxed">
                  💬 {expense.notes}
                </p>
              )}
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:ml-6 md:border-l md:border-white/20 md:pl-6">
          <div className="text-4xl font-black bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-400 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
            ${expense.amount.toFixed(2)}
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={() => onEdit(expense)}
              className="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold rounded-xl hover:shadow-xl hover:scale-110 active:scale-95 transition-all duration-300"
            >
              ✏️ Edit
            </button>
            <button
              onClick={() => onDelete(expense._id)}
              className="px-5 py-2.5 bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold rounded-xl hover:shadow-xl hover:scale-110 active:scale-95 transition-all duration-300"
            >
              🗑️ Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpenseItem;
