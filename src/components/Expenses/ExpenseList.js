import React, { useState, useEffect, useCallback } from 'react';
import axios from '../../api/axios';
import ExpenseItem from './ExpenseItem';
import ExpenseFilter from './ExpenseFilter';
import Loading from '../Common/Loading';
import { toast } from 'react-toastify';

const ExpenseList = ({ refresh, onEdit }) => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({});
  const [total, setTotal] = useState(0);

  const fetchExpenses = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      Object.keys(filters).forEach((key) => {
        if (filters[key]) params.append(key, filters[key]);
      });

      const response = await axios.get(`/expenses?${params.toString()}`);
      setExpenses(response.data);
      
      const totalAmount = response.data.reduce((sum, exp) => sum + exp.amount, 0);
      setTotal(totalAmount);
    } catch (error) {
      toast.error('Failed to fetch expenses');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchExpenses();
  }, [refresh, fetchExpenses]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this expense?')) return;

    try {
      await axios.delete(`/expenses/${id}`);
      toast.success('Expense deleted successfully!');
      fetchExpenses();
    } catch (error) {
      toast.error('Failed to delete expense');
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="animate-slide-up">
      <ExpenseFilter onFilter={setFilters} />
      
      <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-3xl p-8 mb-8 text-white shadow-2xl transform hover:scale-[1.02] transition-all duration-300">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/80 font-semibold mb-2">💰 Total Expenses</p>
            <h3 className="text-5xl font-black mb-2">
              ${total.toFixed(2)}
            </h3>
            <p className="text-xl opacity-90 font-medium">
              📊 {expenses.length} expense{expenses.length !== 1 ? 's' : ''} found
            </p>
          </div>
          <div className="hidden md:block">
            <div className="w-32 h-32 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center shadow-xl animate-float">
              <span className="text-6xl">💸</span>
            </div>
          </div>
        </div>
      </div>

      {expenses.length === 0 ? (
        <div className="bg-white/10 backdrop-blur-2xl rounded-3xl p-16 text-center border border-white/20">
          <div className="text-8xl mb-6 opacity-50 animate-float">📊</div>
          <h3 className="text-2xl font-bold text-white mb-2">No Expenses Found</h3>
          <p className="text-xl text-white/70">
            Start by adding your first expense above!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {expenses.map((expense, index) => (
            <div
              key={expense._id}
              style={{ animationDelay: `${index * 0.1}s` }}
              className="animate-slide-up"
            >
              <ExpenseItem
                expense={expense}
                onEdit={onEdit}
                onDelete={handleDelete}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ExpenseList;
