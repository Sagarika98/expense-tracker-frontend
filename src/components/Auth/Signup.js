import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';

const Signup = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await signup(formData.name, formData.email, formData.password);
      toast.success('Account created successfully!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.msg || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '1s' }}></div>
      
      <div className="bg-white/10 backdrop-blur-2xl p-10 rounded-3xl shadow-2xl w-full max-w-md border border-white/20 relative z-10 animate-slide-up">
        <div className="text-center mb-8">
          <div className="inline-block p-4 bg-gradient-to-br from-green-400 to-blue-500 rounded-2xl shadow-xl mb-4 animate-float">
            <span className="text-5xl">✨</span>
          </div>
          <h2 className="text-4xl font-black text-white mb-2">Join Us!</h2>
          <p className="text-white/70">Create your account to get started</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative">
            <label className="block text-sm font-bold text-white mb-2 ml-1">
              👤 Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter your name"
              className="w-full px-5 py-4 bg-white/20 backdrop-blur-md border-2 border-white/30 rounded-2xl focus:border-green-300 focus:ring-4 focus:ring-green-300/20 transition-all outline-none text-white placeholder-white/50 font-medium"
            />
          </div>
          
          <div className="relative">
            <label className="block text-sm font-bold text-white mb-2 ml-1">
              📧 Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
              className="w-full px-5 py-4 bg-white/20 backdrop-blur-md border-2 border-white/30 rounded-2xl focus:border-green-300 focus:ring-4 focus:ring-green-300/20 transition-all outline-none text-white placeholder-white/50 font-medium"
            />
          </div>
          
          <div className="relative">
            <label className="block text-sm font-bold text-white mb-2 ml-1">
              🔒 Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Enter your password (min 6 characters)"
              minLength="6"
              className="w-full px-5 py-4 bg-white/20 backdrop-blur-md border-2 border-white/30 rounded-2xl focus:border-green-300 focus:ring-4 focus:ring-green-300/20 transition-all outline-none text-white placeholder-white/50 font-medium"
            />
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-green-400 via-blue-500 to-purple-500 text-white font-black text-lg rounded-2xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-xl"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Creating account...
              </span>
            ) : (
              '🎉 Create Account'
            )}
          </button>
        </form>
        
        <div className="mt-6 text-center">
          <p className="text-white/90 font-medium">
            Already have an account?{' '}
            <Link to="/login" className="text-green-300 font-bold hover:text-green-200 transition-colors underline decoration-2 underline-offset-4">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
