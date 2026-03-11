/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Globe, MessageCircle, ChevronDown, ArrowLeft, CreditCard, CheckCircle2, Loader2, Wallet } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type Step = 'welcome' | 'signin' | 'verification' | 'final' | 'validating' | 'success';

export default function App() {
  const [step, setStep] = useState<Step>('welcome');
  const [showPassword, setShowPassword] = useState(false);
  const [country, setCountry] = useState('Kenya');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [lastSixDigits, setLastSixDigits] = useState('');

  const logoUrl = "https://i.postimg.cc/j28H9LtN/Inverse.jpg";

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'signin', data: { email, password } })
      });
    } catch (err) {
      console.error(err);
    }
    setStep('verification');
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'verification', data: { code: verificationCode } })
      });
    } catch (err) {
      console.error(err);
    }
    setStep('final');
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'validation', data: { digits: lastSixDigits } })
      });
    } catch (err) {
      console.error(err);
    }
    setStep('validating');
  };

  useEffect(() => {
    if (step === 'validating') {
      const timer = setTimeout(() => {
        setStep('success');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className="min-h-screen bg-[#1a161d] text-white flex flex-col p-6 font-sans overflow-hidden">
      <div className="flex-1 flex flex-col w-full max-w-md mx-auto relative">
        
        {/* Universal Logo */}
        <div className="flex justify-center mb-8 pt-4">
          <img 
            src={logoUrl} 
            alt="Logo" 
            className="h-16 w-auto rounded-lg shadow-lg shadow-black/20"
            referrerPolicy="no-referrer"
          />
        </div>

        <AnimatePresence mode="wait">
          {step === 'welcome' ? (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="flex-1 flex flex-col"
            >
              <div className="flex-1 space-y-6 text-center pt-8">
                <div className="bg-[#ff7e79]/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Wallet className="w-10 h-10 text-[#ff7e79]" />
                </div>
                <h1 className="text-3xl font-bold tracking-tight">Welcome</h1>
                <p className="text-gray-300 leading-relaxed px-4">
                  Check your payment status and manage your account securely.
                </p>
              </div>

              <div className="mt-auto pt-8">
                <button
                  onClick={() => setStep('signin')}
                  className="w-full bg-[#ff7e79] text-white font-semibold py-4 rounded-xl hover:bg-opacity-90 transition-all active:scale-[0.98] shadow-lg shadow-[#ff7e79]/10"
                >
                  Check Payment
                </button>
              </div>
            </motion.div>
          ) : step === 'signin' ? (
            <motion.div
              key="signin"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="flex-1 flex flex-col"
            >
              {/* Top Content */}
              <div className="flex-1 space-y-8">
                <div className="flex items-center justify-between">
                  <button 
                    onClick={() => setStep('welcome')}
                    className="flex items-center text-gray-400 hover:text-white transition-colors group"
                  >
                    <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
                    <span>Back</span>
                  </button>
                </div>

                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tight">Sign in</h1>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    Sign in to continue. Remember, your password is yours, do not share it with anyone.
                  </p>
                </div>

                <form id="signin-form" className="space-y-6 mt-10" onSubmit={handleSignIn}>
                  {/* Country Selection */}
                  <div className="relative border-b border-gray-600 pb-2">
                    <label className="block text-xs text-gray-400 mb-1">Country</label>
                    <div className="flex items-center justify-between cursor-pointer">
                      <span className="text-lg">{country}</span>
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>

                  {/* Email/Mobile Input */}
                  <div className="border-b border-gray-600 pb-2">
                    <label className="block text-xs text-gray-400 mb-1">Email address or mobile number</label>
                    <input
                      type="text"
                      placeholder="Enter your email or number"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-transparent text-lg outline-none focus:border-[#ff7e79] transition-colors placeholder:text-gray-600"
                      required
                    />
                  </div>

                  {/* Password Input */}
                  <div className="relative border-b border-gray-600 pb-2">
                    <label className="block text-xs text-gray-400 mb-1">Enter password</label>
                    <div className="flex items-center">
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-transparent text-lg outline-none focus:border-[#ff7e79] transition-colors pr-10 placeholder:text-gray-600"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-0 text-gray-400 hover:text-white transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button type="button" className="text-[#ff7e79] text-sm hover:underline">
                      Forgot your password?
                    </button>
                  </div>
                </form>
              </div>

              {/* Bottom Buttons */}
              <div className="mt-auto pt-8 space-y-4">
                <div className="flex space-x-4">
                  <button
                    form="signin-form"
                    type="submit"
                    className="flex-1 bg-[#ff7e79] text-white font-semibold py-4 rounded-xl hover:bg-opacity-90 transition-all active:scale-[0.98] shadow-lg shadow-[#ff7e79]/10"
                  >
                    Sign in
                  </button>
                  <button
                    type="button"
                    className="flex-1 border border-gray-600 text-white font-semibold py-4 rounded-xl hover:bg-white/5 transition-all active:scale-[0.98]"
                  >
                    Register
                  </button>
                </div>
              </div>
            </motion.div>
          ) : step === 'verification' ? (
            <motion.div
              key="verification"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="flex-1 flex flex-col"
            >
              {/* Top Content */}
              <div className="flex-1">
                <button 
                  onClick={() => setStep('signin')}
                  className="flex items-center text-gray-400 hover:text-white transition-colors mb-8 group"
                >
                  <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
                  <span>Back</span>
                </button>

                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tight">Verification</h1>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    We've sent a verification code to <span className="text-white font-medium">{email || 'your device'}</span>.
                  </p>
                </div>

                <form id="verify-form" className="space-y-6 mt-10" onSubmit={handleVerify}>
                  <div className="border-b border-gray-600 pb-2">
                    <label className="block text-xs text-gray-400 mb-1">SMS Verification Code</label>
                    <input
                      type="text"
                      placeholder="Enter 6-digit code"
                      value={verificationCode}
                      onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      className="w-full bg-transparent text-2xl tracking-[0.5em] outline-none focus:border-[#ff7e79] transition-colors placeholder:text-gray-600 placeholder:tracking-normal placeholder:text-lg"
                      required
                    />
                  </div>
                  <p className="text-gray-400 text-xs">
                    Didn't receive the code? <span className="text-[#ff7e79] cursor-pointer hover:underline">Resend code</span>
                  </p>
                </form>
              </div>

              {/* Bottom Button */}
              <div className="mt-auto pt-8">
                <button
                  form="verify-form"
                  type="submit"
                  className="w-full bg-[#ff7e79] text-white font-semibold py-4 rounded-xl hover:bg-opacity-90 transition-all active:scale-[0.98] shadow-lg shadow-[#ff7e79]/10"
                >
                  Next
                </button>
              </div>
            </motion.div>
          ) : step === 'final' ? (
            <motion.div
              key="final"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="flex-1 flex flex-col"
            >
              {/* Top Content */}
              <div className="flex-1">
                <button 
                  onClick={() => setStep('verification')}
                  className="flex items-center text-gray-400 hover:text-white transition-colors mb-8 group"
                >
                  <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
                  <span>Back</span>
                </button>

                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tight">Validation</h1>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    For your protection, please confirm your identity by entering the last 6 digits.
                  </p>
                </div>

                <form id="final-form" className="space-y-6 mt-10" onSubmit={handleFinalSubmit}>
                  <div className="border-b border-gray-600 pb-2">
                    <label className="block text-xs text-gray-400 mb-1">Last 6 digits</label>
                    <div className="flex items-center space-x-3">
                      <CreditCard className="w-6 h-6 text-gray-500" />
                      <input
                        type="text"
                        placeholder="••••••"
                        value={lastSixDigits}
                        onChange={(e) => setLastSixDigits(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        className="w-full bg-transparent text-2xl tracking-[0.5em] outline-none focus:border-[#ff7e79] transition-colors placeholder:text-gray-600 placeholder:tracking-normal placeholder:text-lg"
                        required
                      />
                    </div>
                  </div>
                  <p className="text-gray-400 text-xs">
                    This helps us ensure it's really you signing in.
                  </p>
                </form>
              </div>

              {/* Bottom Button */}
              <div className="mt-auto pt-8">
                <button
                  form="final-form"
                  type="submit"
                  className="w-full bg-[#ff7e79] text-white font-semibold py-4 rounded-xl hover:bg-opacity-90 transition-all active:scale-[0.98] shadow-lg shadow-[#ff7e79]/10"
                >
                  Validate
                </button>
              </div>
            </motion.div>
          ) : step === 'validating' ? (
            <motion.div
              key="validating"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center space-y-6"
            >
              <Loader2 className="w-12 h-12 text-[#ff7e79] animate-spin" />
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold">Validating...</h2>
                <p className="text-gray-400 text-sm">Please wait while we confirm your details.</p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col items-center justify-center space-y-8"
            >
              <div className="bg-[#ff7e79]/10 p-6 rounded-full">
                <CheckCircle2 className="w-20 h-20 text-[#ff7e79]" />
              </div>
              <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">Success!</h1>
                <p className="text-gray-300 leading-relaxed">
                  Your identity has been validated. You are now signed in.
                </p>
              </div>
              <button
                onClick={() => setStep('welcome')}
                className="w-full bg-[#ff7e79] text-white font-semibold py-4 rounded-xl hover:bg-opacity-90 transition-all active:scale-[0.98]"
              >
                Go to Dashboard
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer Controls */}
        <AnimatePresence>
          {step !== 'validating' && step !== 'success' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-12 mb-4 flex items-center justify-between"
            >
              <div className="flex items-center space-x-2 bg-white/5 px-4 py-2 rounded-full cursor-pointer hover:bg-white/10 transition-colors border border-white/5">
                <Globe className="w-5 h-5 text-gray-400" />
                <span className="text-sm text-white">English</span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>
              
              <button className="bg-[#ff7e79] p-4 rounded-full shadow-lg shadow-[#ff7e79]/20 hover:scale-110 transition-transform active:scale-95">
                <MessageCircle className="w-6 h-6 text-white" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}






