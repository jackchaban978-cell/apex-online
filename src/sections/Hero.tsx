import CrystalScene from '@/components/CrystalScene';
import { Link } from 'react-router';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-apex-hero-bg">
      {/* 3D Crystal Canvas */}
      <CrystalScene />

      {/* Text Content */}
      <div
        className="absolute z-10 max-w-[600px]"
        style={{ bottom: '16vh', left: '6vw' }}
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-7 font-mono text-[12px] uppercase tracking-[0.14em] text-apex-gold"
        >
          Algorithmic Wealth Management
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[72px] leading-[1.05] text-apex-dark max-md:text-[44px]"
        >
          Precision in Every Position
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 max-w-[480px] font-sans text-[18px] font-light leading-[1.7] text-apex-slate"
        >
          Institutional-grade strategies powered by proprietary algorithms. Built
          for investors who demand more than market returns.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link
            to="/register"
            className="mt-11 inline-block rounded-full bg-apex-dark px-9 py-4 font-sans text-[14px] font-light text-white transition-all duration-300 hover:bg-apex-gold hover:shadow-gold"
          >
            Explore Strategies
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
