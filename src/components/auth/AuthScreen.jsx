import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Loader2, ArrowRight } from 'lucide-react';

export default function AuthScreen() {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const isSignUp = mode === 'signup';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setSubmitting(true);

    try {
      if (isSignUp) {
        const { data, error: signUpError } = await signUp(email.trim(), password);
        if (signUpError) {
          setError(signUpError.message);
        } else if (!data?.session) {
          setMessage('Account created. Check your email to confirm your address, then sign in.');
          setMode('signin');
        }
      } else {
        const { error: signInError } = await signIn(email.trim(), password);
        if (signInError) {
          setError(signInError.message);
        }
      }
    } catch (err) {
      setError(err?.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface-canvas flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-sm bg-white rounded-3xl border border-border-hairline shadow-card p-7 sm:p-8 space-y-6">
        {/* Brand */}
        <div className="flex flex-col items-center text-center gap-3">
          <img
            src="/teganya-logo.png"
            alt="Teganya"
            className="w-12 h-12 rounded-2xl object-cover shadow-sm"
          />
          <div>
            <h1 className="text-xl font-bold tracking-tight text-text-main">
              {isSignUp ? 'Create your account' : 'Sign in to Teganya'}
            </h1>
            <p className="text-xs text-text-muted mt-1">
              Track your cash, MoMo, and bank balances in RWF.
            </p>
          </div>
        </div>

        {/* Status messages */}
        {error && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">
            {error}
          </div>
        )}
        {message && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
            {message}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="auth-email" className="block text-xs font-semibold text-text-muted mb-1.5">
              Email
            </label>
            <input
              id="auth-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-text-main focus:bg-white focus:outline-none focus:border-primary transition"
            />
          </div>

          <div>
            <label htmlFor="auth-password" className="block text-xs font-semibold text-text-muted mb-1.5">
              Password
            </label>
            <input
              id="auth-password"
              type="password"
              required
              minLength={6}
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-text-main focus:bg-white focus:outline-none focus:border-primary transition"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 rounded-xl bg-primary hover:bg-primary-dark disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 transition active:scale-[0.99]"
          >
            {submitting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <span>{isSignUp ? 'Create Account' : 'Sign In'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Toggle */}
        <p className="text-center text-xs text-text-muted">
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button
            type="button"
            onClick={() => {
              setMode(isSignUp ? 'signin' : 'signup');
              setError('');
              setMessage('');
            }}
            className="font-semibold text-primary hover:underline"
          >
            {isSignUp ? 'Sign in' : 'Create one'}
          </button>
        </p>
      </div>
    </div>
  );
}
