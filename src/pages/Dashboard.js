import React, { useState } from 'react';
import Navbar from '../components/Layout/Navbar';
import ExpenseForm from '../components/Expenses/ExpenseForm';
import ExpenseList from '../components/Expenses/ExpenseList';

const Dashboard = () => {
  const [refreshKey, setRefreshKey] = useState(0);
  const [editExpense, setEditExpense] = useState(null);

  const handleSuccess = () => {
    setRefreshKey((prev) => prev + 1);
    setEditExpense(null);
  };

  const handleEdit = (expense) => {
    setEditExpense(expense);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancel = () => {
    setEditExpense(null);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ExpenseForm
          editExpense={editExpense}
          onSuccess={handleSuccess}
          onCancel={handleCancel}
        />
        <ExpenseList refresh={refreshKey} onEdit={handleEdit} />
      </div>
    </div>
  );
};

export default Dashboard;
