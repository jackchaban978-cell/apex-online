import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { useAuthStore } from '@/store/authStore';
import { Menu, X, LogOut, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuthStore();
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Strategies', href: '#strategies' },
    { label: 'Performance', href: '#performance' },
    { label: 'About', href: '#philosophy' },
    { label: 'Insights', href: '#testimonials' },
  ];

  const scrollToSection = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/[0.92] shadow-[0_1px_20px_rgba(12,18,34,0.06)]'
          : 'bg-white/[0.72]'
      }`}
      style={{ backdropFilter: 'blur(20px) saturate(180%)', WebkitBackdropFilter: 'blur(20px) saturate(180%)' }}
    >
      <div className="mx-auto flex h-[80px] max-w-[1200px] items-center justify-between px-6">
        {/* Brand */}
        <Link to="/" className="font-display text-[22px] text-apex-dark tracking-tight">
          Apex Capital
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-8 md:flex">
          {isHome &&
            navLinks.map((link) => (
              <motion.button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className="relative font-sans text-[14px] font-light tracking-[0.02em] text-apex-slate transition-colors duration-300 hover:text-apex-dark"
                whileHover={{ y: -1 }}
                transition={{ duration: 0.2 }}
              >
                {link.label}
              </motion.button>
            ))}
          {!isHome && (
            <Link
              to="/"
              className="font-sans text-[14px] font-light tracking-[0.02em] text-apex-slate transition-colors duration-300 hover:text-apex-dark"
            >
              Home
            </Link>
          )}
        </div>

        {/* Right side */}
        <div className="hidden items-center gap-4 md:flex">
          {isAuthenticated && user ? (
            <>
              <motion.button
                onClick={() =>
                  navigate(user.role === 'admin' ? '/admin' : '/dashboard')
                }
                className="flex items-center gap-2 rounded-full bg-apex-dark px-7 py-3 font-sans text-[14px] font-light text-white transition-all duration-300 hover:bg-apex-gold"
                whileHover={{ y: -2, boxShadow: '0 8px 32px rgba(196, 162, 101, 0.25)' }}
                whileTap={{ scale: 0.98 }}
              >
                <LayoutDashboard size={16} />
                {user.role === 'admin' ? 'Admin Panel' : 'Dashboard'}
              </motion.button>
              <button
                onClick={logout}
                className="flex items-center gap-2 text-apex-slate transition-colors hover:text-apex-dark"
              >
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/login"
                className="inline-block rounded-full bg-apex-dark px-7 py-3 font-sans text-[14px] font-light text-white transition-all duration-300 hover:bg-apex-gold hover:shadow-gold"
              >
                Client Portal
              </Link>
            </motion.div>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="text-apex-dark md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-apex-dark/[0.04] bg-white/95 md:hidden"
            style={{ backdropFilter: 'blur(20px) saturate(180%)' }}
          >
            <div className="flex flex-col gap-4 px-6 py-6">
              {isHome &&
                navLinks.map((link) => (
                  <button
                    key={link.label}
                    onClick={() => scrollToSection(link.href)}
                    className="text-left font-sans text-[14px] font-light text-apex-slate transition-colors hover:text-apex-dark"
                  >
                    {link.label}
                  </button>
                ))}
              {isAuthenticated && user ? (
                <>
                  <button
                    onClick={() => {
                      navigate(user.role === 'admin' ? '/admin' : '/dashboard');
                      setMobileOpen(false);
                    }}
                    className="text-left font-sans text-[14px] font-light text-apex-gold"
                  >
                    {user.role === 'admin' ? 'Admin Panel' : 'Dashboard'}
                  </button>
                  <button
                    onClick={() => {
                      logout();
                      setMobileOpen(false);
                    }}
                    className="text-left font-sans text-[14px] font-light text-apex-slate"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="font-sans text-[14px] font-light text-apex-gold"
                >
                  Client Portal
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
