import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, 
  CreditCard, 
  CheckCircle2, 
  ArrowLeft, 
  Lock,
  MapPin
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'motion/react';

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [isSuccess, setIsSuccess] = useState(false);

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleComplete = () => {
    setIsSuccess(true);
    setTimeout(() => {
      clearCart();
      navigate('/');
    }, 3000);
  };

  if (isSuccess) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center justify-center w-24 h-24 bg-emerald-100 dark:bg-emerald-900/30 rounded-full mb-8"
        >
          <CheckCircle2 className="w-12 h-12 text-emerald-500" />
        </motion.div>
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Order Confirmed!</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-md mx-auto">
          Thank you for your purchase. Your order #BM-92841 has been placed and is being processed.
        </p>
        <div className="flex justify-center gap-4">
          <button onClick={() => navigate('/orders')} className="btn-secondary px-8 py-3">View Order</button>
          <button onClick={() => navigate('/')} className="btn-primary px-8 py-3">Back to Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate('/cart')} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Checkout</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Checkout Steps */}
        <div className="lg:col-span-2 space-y-8">
          {/* Progress Bar */}
          <div className="flex items-center justify-between relative mb-12">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 dark:bg-slate-800 -translate-y-1/2 z-0" />
            {[
              { n: 1, label: 'Shipping' },
              { n: 2, label: 'Payment' },
              { n: 3, label: 'Review' }
            ].map((s) => (
              <div key={s.n} className="relative z-10 flex flex-col items-center gap-2">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                  step >= s.n ? 'bg-primary text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                }`}>
                  {step > s.n ? <CheckCircle2 className="w-6 h-6" /> : s.n}
                </div>
                <span className={`text-xs font-bold uppercase tracking-wider ${
                  step >= s.n ? 'text-primary' : 'text-slate-400'
                }`}>{s.label}</span>
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="card p-6 space-y-6">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" /> Shipping Information
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-400 uppercase">First Name</label>
                      <input type="text" className="input-field" placeholder="John" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-400 uppercase">Last Name</label>
                      <input type="text" className="input-field" placeholder="Doe" />
                    </div>
                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-xs font-bold text-slate-400 uppercase">Address</label>
                      <input type="text" className="input-field" placeholder="Plot No. 45, Sector 18" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-400 uppercase">City</label>
                      <input type="text" className="input-field" placeholder="Gurgaon" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-400 uppercase">Postal Code</label>
                      <input type="text" className="input-field" placeholder="122015" />
                    </div>
                  </div>
                </div>
                <button onClick={handleNext} className="w-full btn-primary py-4 text-lg font-bold">
                  Continue to Payment
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="card p-6 space-y-6">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-primary" /> Payment Method
                  </h2>
                  <div className="space-y-4">
                    <label className="flex items-center justify-between p-4 border-2 border-primary bg-primary/5 rounded-xl cursor-pointer">
                      <div className="flex items-center gap-4">
                        <div className="w-5 h-5 rounded-full border-4 border-primary" />
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white">Credit / Debit Card</p>
                          <p className="text-xs text-slate-500">Secure payment via Stripe</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <div className="w-8 h-5 bg-slate-200 rounded" />
                        <div className="w-8 h-5 bg-slate-200 rounded" />
                      </div>
                    </label>
                    <label className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-800 rounded-xl cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800">
                      <div className="flex items-center gap-4">
                        <div className="w-5 h-5 rounded-full border-2 border-slate-300" />
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white">PayPal</p>
                          <p className="text-xs text-slate-500">Fast and secure</p>
                        </div>
                      </div>
                      <div className="w-12 h-5 bg-slate-200 rounded" />
                    </label>
                  </div>

                  <div className="space-y-4 pt-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-400 uppercase">Card Number</label>
                      <div className="relative">
                        <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input type="text" className="input-field pl-10" placeholder="0000 0000 0000 0000" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-400 uppercase">Expiry Date</label>
                        <input type="text" className="input-field" placeholder="MM / YY" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-400 uppercase">CVV</label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input type="text" className="input-field pl-9" placeholder="123" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button onClick={handleBack} className="flex-1 btn-secondary py-4 font-bold">Back</button>
                  <button onClick={handleNext} className="flex-[2] btn-primary py-4 text-lg font-bold">Review Order</button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="card p-6 space-y-6">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">Review Your Order</h2>
                  <div className="space-y-4">
                    {items.map((item) => (
                      <div key={item.productId} className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800 last:border-0">
                        <div className="flex items-center gap-4">
                          <img src={item.product.images[0]} className="w-12 h-12 rounded bg-slate-100" />
                          <div>
                            <p className="text-sm font-bold text-slate-900 dark:text-white">{item.product.name}</p>
                            <p className="text-xs text-slate-500">Qty: {item.quantity}</p>
                          </div>
                        </div>
                        <span className="font-bold text-slate-900 dark:text-white">${(item.product.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex gap-4">
                  <button onClick={handleBack} className="flex-1 btn-secondary py-4 font-bold">Back</button>
                  <button onClick={handleComplete} className="flex-[2] btn-primary py-4 text-lg font-bold">Place Order</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Summary Sidebar */}
        <div className="space-y-6">
          <div className="card p-6 space-y-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Summary</h2>
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Subtotal</span>
                <span className="font-semibold text-slate-900 dark:text-white">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Shipping</span>
                <span className="text-emerald-500 font-semibold">FREE</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Tax</span>
                <span className="font-semibold text-slate-900 dark:text-white">${(totalPrice * 0.08).toFixed(2)}</span>
              </div>
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-slate-900 dark:text-white">Total</span>
                  <span className="text-2xl font-bold text-primary">${(totalPrice * 1.08).toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 text-center p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
            <ShieldCheck className="w-8 h-8 text-emerald-500" />
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">Buyer Protection</p>
              <p className="text-xs text-slate-500">Your purchase is protected from checkout to delivery.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
