import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuthStore } from '@/store/authStore';
import { Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { login, isLoading } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    const success = await login(email, password);
    if (success) {
      const user = useAuthStore.getState().user;
      if (user?.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-apex-off-white via-white to-apex-hero-bg px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[420px]"
      >
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 font-sans text-[14px] text-apex-slate transition-colors hover:text-apex-dark"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        <h1 className="font-display text-[44px] text-apex-dark">Welcome Back</h1>
        <p className="mt-2 font-sans text-[14px] text-apex-slate">
          Sign in to access your investment dashboard.
        </p>

        <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-5">
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 font-sans text-[14px] text-red-600"
            >
              {error}
            </motion.div>
          )}

          <div>
            <label className="mb-2 block font-sans text-[12px] uppercase tracking-[0.08em] text-apex-slate">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-apex-dark/[0.08] bg-white px-4 py-3.5 font-sans text-[14px] text-apex-dark outline-none transition-all focus:border-apex-gold/50 focus:shadow-sm"
            />
          </div>

          <div>
            <label className="mb-2 block font-sans text-[12px] uppercase tracking-[0.08em] text-apex-slate">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-apex-dark/[0.08] bg-white px-4 py-3.5 pr-10 font-sans text-[14px] text-apex-dark outline-none transition-all focus:border-apex-gold/50 focus:shadow-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-apex-light-slate"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <motion.button
            type="submit"
            disabled={isLoading}
            whileHover={{ y: -2, boxShadow: '0 8px 32px rgba(196, 162, 101, 0.25)' }}
            whileTap={{ scale: 0.98 }}
            className="mt-3 w-full rounded-full bg-apex-dark py-3.5 font-sans text-[14px] font-light text-white transition-all hover:bg-apex-gold disabled:opacity-50"
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </motion.button>
        </form>

        <div className="mt-6 rounded-xl border border-apex-dark/[0.06] bg-white p-4">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.08em] text-apex-gold">
            Demo Credentials
          </p>
          <div className="flex flex-col gap-1 font-sans text-[12px] text-apex-slate">
            <p>Admin: admin@apex.com / admin123</p>
            <p>User: user@apex.com / user123</p>
          </div>
        </div>

        <p className="mt-6 text-center font-sans text-[14px] text-apex-slate">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="text-apex-gold hover:underline">
            Get Started
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
