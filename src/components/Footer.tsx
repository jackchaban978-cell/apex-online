import { Link } from 'react-router';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="bg-apex-dark pt-24 pb-12">
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4"
        >
          {/* Brand */}
          <div>
            <Link to="/" className="font-display text-[22px] text-white">
              Apex Capital
            </Link>
            <p className="mt-5 max-w-[260px] font-sans text-[14px] leading-relaxed text-apex-slate">
              Algorithmic wealth management for the discerning investor.
            </p>
          </div>

          {/* Strategies */}
          <div>
            <h4 className="mb-5 font-mono text-[12px] uppercase tracking-[0.08em] text-apex-slate">
              Strategies
            </h4>
            <ul className="flex flex-col gap-3">
              {['Momentum Alpha', 'Volatility Arbitrage', 'Multi-Factor Equity', 'Macro RV'].map(
                (item) => (
                  <li key={item}>
                    <span className="cursor-default font-sans text-[14px] text-apex-light-slate transition-colors hover:text-white">
                      {item}
                    </span>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-5 font-mono text-[12px] uppercase tracking-[0.08em] text-apex-slate">
              Company
            </h4>
            <ul className="flex flex-col gap-3">
              {['About', 'Team', 'Careers', 'Contact'].map((item) => (
                <li key={item}>
                  <span className="cursor-default font-sans text-[14px] text-apex-light-slate transition-colors hover:text-white">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="mb-5 font-mono text-[12px] uppercase tracking-[0.08em] text-apex-slate">
              Connect
            </h4>
            <ul className="flex flex-col gap-3">
              {['LinkedIn', 'Twitter/X', 'Newsletter'].map((item) => (
                <li key={item}>
                  <span className="cursor-default font-sans text-[14px] text-apex-light-slate transition-colors hover:text-white">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 sm:flex-row">
          <p className="font-sans text-[12px] text-apex-slate">
            2025 Apex Capital Management. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="cursor-default font-sans text-[12px] text-apex-slate transition-colors hover:text-white">
              Privacy
            </span>
            <span className="cursor-default font-sans text-[12px] text-apex-slate transition-colors hover:text-white">
              Terms
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
