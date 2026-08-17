import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaLock, FaUser, FaEnvelope, FaArrowLeft, FaCheckCircle, FaSpinner } from 'react-icons/fa';
import { ROUTE_PATHS } from '../routes/routePaths';
import { useAuth } from '../context/AuthContext';

export const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetError, setResetError] = useState('');
  const [resetSuccess, setResetSuccess] = useState('');
  const [isResetSubmitting, setIsResetSubmitting] = useState(false);

  const navigate = useNavigate();
  const { login, sendResetPasswordEmail } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const res = await login(email, password);
      if (res.success) {
        navigate(ROUTE_PATHS.ADMIN_DASHBOARD, { replace: true });
      } else {
        setError(res.error || 'Invalid credentials! Try admin@oxfordnarasaraopet.com / admin123');
      }
    } catch (err) {
      setError('An unexpected error occurred during login. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSendResetEmail = async (e) => {
    e.preventDefault();
    setResetError('');
    setResetSuccess('');
    setIsResetSubmitting(true);

    try {
      const res = await sendResetPasswordEmail(resetEmail);
      if (res.success) {
        setResetSuccess(res.message);
      } else {
        setResetError(res.error || 'Failed to send password reset email. Please try again.');
      }
    } catch (err) {
      setResetError('An error occurred. Please check your email and try again.');
    } finally {
      setIsResetSubmitting(false);
    }
  };

  const openForgotPassword = () => {
    setResetEmail(email);
    setResetError('');
    setResetSuccess('');
    setShowForgotPassword(true);
  };

  const closeForgotPassword = () => {
    setShowForgotPassword(false);
    setResetError('');
    setResetSuccess('');
  };

  return (
    <div className="min-h-screen bg-[#0A192F] flex items-center justify-center p-4 relative overflow-hidden font-body">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md bg-white rounded-2xl p-8 sm:p-10 shadow-md relative z-10 border border-slate-200"
      >
        <AnimatePresence mode="wait">
          {!showForgotPassword ? (
            <motion.div
              key="login-view"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-center space-y-3 mb-8">
                <div className="w-20 h-20 rounded-2xl bg-white p-1 mx-auto shadow-lg border-2 border-accent overflow-hidden flex items-center justify-center">
                  <img src="/logo.png" alt="Oxford School Crest Logo" className="w-full h-full object-contain" />
                </div>
                <h1 className="font-heading font-black text-primary text-2xl">Admin Portal Login</h1>
                <p className="text-xs text-text-secondary">Oxford Educational Institutions, Narasaraopet</p>
              </div>

              {error && (
                <div className="bg-red-50 text-red-700 border border-red-200 text-xs p-3 rounded-xl mb-4 text-center font-semibold">
                  {error}
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-primary mb-1.5 uppercase tracking-wide">
                    Admin Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <FaUser />
                    </div>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@oxfordnarasaraopet.com"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/50 text-sm"
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-bold text-primary uppercase tracking-wide">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={openForgotPassword}
                      className="text-xs font-semibold text-accent hover:text-accent-dark hover:underline cursor-pointer"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <FaLock />
                    </div>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/50 text-sm"
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary-dark text-white font-extrabold py-3.5 rounded-xl shadow-lg transition-all text-base cursor-pointer disabled:opacity-60 flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <>
                      <FaSpinner className="animate-spin" />
                      <span>Authenticating...</span>
                    </>
                  ) : (
                    <span>Login to Admin Dashboard</span>
                  )}
                </button>
              </form>

              <div className="mt-8 text-center">
                <a href="/" className="text-xs font-bold text-primary hover:text-accent transition-colors">
                  ← Return to Public Website
                </a>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="forgot-password-view"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-center space-y-3 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-slate-100 text-primary flex items-center justify-center text-3xl mx-auto shadow-sm">
                  <FaEnvelope className="text-accent" />
                </div>
                <h2 className="font-heading font-black text-primary text-xl">Reset Admin Password</h2>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Enter your registered administrator email address below. We'll send a password reset link to your inbox.
                </p>
              </div>

              {resetSuccess && (
                <div className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs p-4 rounded-xl mb-5 flex items-start space-x-3">
                  <FaCheckCircle className="text-emerald-600 text-base mt-0.5 shrink-0" />
                  <div className="leading-normal font-medium">{resetSuccess}</div>
                </div>
              )}

              {resetError && (
                <div className="bg-red-50 text-red-700 border border-red-200 text-xs p-3 rounded-xl mb-4 text-center font-semibold">
                  {resetError}
                </div>
              )}

              <form onSubmit={handleSendResetEmail} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-primary mb-1.5 uppercase tracking-wide">
                    Registered Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <FaEnvelope />
                    </div>
                    <input
                      type="email"
                      required
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      placeholder="admin@oxfordnarasaraopet.com"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/50 text-sm"
                      disabled={isResetSubmitting}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isResetSubmitting}
                  className="w-full bg-primary hover:bg-primary-dark text-white font-extrabold py-3.5 rounded-xl shadow-lg transition-all text-sm cursor-pointer disabled:opacity-60 flex items-center justify-center space-x-2"
                >
                  {isResetSubmitting ? (
                    <>
                      <FaSpinner className="animate-spin" />
                      <span>Sending Reset Link...</span>
                    </>
                  ) : (
                    <span>Send Reset Link</span>
                  )}
                </button>
              </form>

              <div className="mt-6 pt-5 border-t border-slate-100 text-center">
                <button
                  type="button"
                  onClick={closeForgotPassword}
                  className="text-xs font-bold text-primary hover:text-accent inline-flex items-center space-x-1.5 transition-colors cursor-pointer"
                >
                  <FaArrowLeft />
                  <span>Back to Login</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
