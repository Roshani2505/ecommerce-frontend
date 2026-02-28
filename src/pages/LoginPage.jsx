import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Store, User, Mail, Lock, ArrowRight, Phone, Building2, MapPin, Briefcase } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import API from '../services/api';

export default function LoginPage() {
  const location = useLocation();
  const isSignup = location.pathname === '/signup';
  const [role, setRole] = useState('customer');
  
  // Common fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  
  // Vendor specific fields
  const [businessType, setBusinessType] = useState('');
  const [otherBusinessType, setOtherBusinessType] = useState('');
  const [shopName, setShopName] = useState('');
  const [address, setAddress] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';

  const businessOptions = [
    'Electronics',
    'Fashion',
    'Home & Kitchen',
    'Books',
    'Sports',
    'Beauty',
    'Toys',
    'Automotive',
    'Other'
  ];


const { login, register } = useAuth();

const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    let loggedUser;

    if (isSignup) {
      loggedUser = await register({
        name,
        email,
        password,
        phone,
        role,
      });
    } else {
      loggedUser = await login(email, password);
    }

    // ✅ USE RETURNED USER (NOT undefined variable)
    if (loggedUser.role === "vendor") {
      navigate("/vendor/dashboard");
    } else {
      navigate("/");
    }

  } catch (err) {
    alert(err.response?.data?.message || "Something went wrong");
  } finally {
    setIsLoading(false);
  }
};


  return (
    <div className={`min-h-[80vh] flex items-center justify-center px-4 py-12 transition-colors duration-500 ${
      role === 'vendor' 
        ? 'bg-slate-50 dark:bg-[#0f172a]/20' 
        : 'bg-white dark:bg-[#121212]'
    }`}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`max-w-md w-full space-y-8 p-8 rounded-2xl border shadow-xl transition-all duration-300 ${
          role === 'vendor'
            ? 'bg-white dark:bg-slate-900 border-indigo-100 dark:border-indigo-900/30 ring-1 ring-indigo-50 dark:ring-indigo-900/10'
            : 'bg-white dark:bg-[#1e1e1e] border-slate-200 dark:border-slate-800'
        }`}
      >
        <div className="text-center">
          <AnimatePresence mode="wait">
            <motion.div 
              key={role}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 transition-colors ${
                role === 'vendor' ? 'bg-indigo-100 dark:bg-indigo-900/30' : 'bg-primary/10'
              }`}
            >
              {role === 'vendor' ? (
                <Store className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
              ) : (
                <User className="w-8 h-8 text-primary" />
              )}
            </motion.div>
          </AnimatePresence>
          
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
            {isSignup ? 'Create Account' : 'Welcome Back'}
          </h2>
          <p className="mt-2 text-slate-500 dark:text-slate-400">
            {role === 'vendor' 
              ? (isSignup ? 'Start your business journey today.' : 'Manage your store and track performance.')
              : (isSignup ? 'Join our community of shoppers.' : 'Access your account and shop your favorites.')
            }
          </p>
        </div>

        {/* Role Selector */}
        <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
          <button
            onClick={() => setRole('customer')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-all ${
              role === 'customer' 
                ? 'bg-white dark:bg-slate-700 text-primary shadow-sm' 
                : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <User className="w-4 h-4" /> Customer
          </button>
          <button
            onClick={() => setRole('vendor')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-all ${
              role === 'vendor' 
                ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm' 
                : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <Store className="w-4 h-4" /> Vendor
          </button>
        </div>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-4">
            {isSignup && (
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="input-field pl-10"
                    placeholder="John Doe"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field pl-10"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            {isSignup && (
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="input-field pl-10"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>
            )}

            {isSignup && role === 'vendor' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Shop Name</label>
                  <div className="relative">
                    <Store className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={shopName}
                      onChange={(e) => setShopName(e.target.value)}
                      className="input-field pl-10"
                      placeholder="My Awesome Store"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Business Type</label>
                  <div className="relative">
                    <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <select
                      required
                      value={businessType}
                      onChange={(e) => setBusinessType(e.target.value)}
                      className="input-field pl-10 appearance-none"
                    >
                      <option value="" disabled>Select business type</option>
                      {businessOptions.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {businessType === 'Other' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                  >
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Describe your Business</label>
                    <textarea
                      required
                      value={otherBusinessType}
                      onChange={(e) => setOtherBusinessType(e.target.value)}
                      className="input-field min-h-[100px] py-2"
                      placeholder="Tell us more about what you do..."
                    />
                  </motion.div>
                )}

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Business Address</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                    <textarea
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="input-field pl-10 min-h-[80px] py-2"
                      placeholder="123 Business St, City, Country"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pl-10"
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          {!isSignup && (
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input type="checkbox" className="h-4 w-4 text-primary border-slate-300 rounded focus:ring-primary" />
                <label className="ml-2 block text-sm text-slate-600 dark:text-slate-400">Remember me</label>
              </div>
              <a href="#" className="text-sm font-medium text-primary hover:underline">Forgot password?</a>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-3 flex items-center justify-center gap-2 rounded-xl font-semibold text-white transition-all ${
              role === 'vendor' 
                ? 'bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200 dark:shadow-none' 
                : 'bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 dark:shadow-none'
            }`}
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                {isSignup ? 'Create Account' : 'Sign In'} 
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </form>

        <p className="text-center text-sm text-slate-600 dark:text-slate-400">
          {isSignup ? (
            <>
              Already have an account?{' '}
              <Link to="/login" className="font-medium text-primary hover:underline">Sign in</Link>
            </>
          ) : (
            <>
              Don't have an account?{' '}
              <Link to="/signup" className="font-medium text-primary hover:underline">Create an account</Link>
            </>
          )}
        </p>
      </motion.div>
    </div>
  );
}
