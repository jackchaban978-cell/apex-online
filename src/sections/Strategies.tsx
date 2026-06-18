import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, Shield, LayoutGrid, Globe } from 'lucide-react';

const features = [
  {
    icon: TrendingUp,
    title: 'Momentum Alpha',
    desc: 'Systematic trend-following across 80+ global markets with dynamic position sizing',
  },
  {
    icon: Shield,
    title: 'Volatility Arbitrage',
    desc: 'Exploiting mispriced volatility surfaces in equity and crypto derivatives',
  },
  {
    icon: LayoutGrid,
    title: 'Multi-Factor Equity',
    desc: 'Proprietary factor models targeting quality, value, and momentum premia',
  },
  {
    icon: Globe,
    title: 'Macro Relative Value',
    desc: 'Cross-asset convergence trades driven by macroeconomic regime detection',
  },
];

const leftVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

const cardContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

export default function Strategies() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-25%' });

  return (
    <section id="strategies" ref={sectionRef} className="bg-white py-[160px]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2">
        {/* Left Column */}
        <motion.div
          variants={leftVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <p className="mb-4 font-mono text-[12px] uppercase tracking-[0.1em] text-apex-gold">
            Our Strategies
          </p>
          <h2 className="font-display text-[52px] leading-[1.1] text-apex-dark max-md:text-[36px]">
            Four Pillars of Outperformance
          </h2>
          <p className="mt-6 max-w-[480px] font-sans text-[16px] font-light leading-[1.7] text-apex-slate">
            Our quantitative models analyze over 2,400 data points per second
            across global markets. Each strategy is stress-tested against 20
            years of market data including the 2008 crisis, COVID crash, and
            2022 volatility.
          </p>
        </motion.div>

        {/* Right Column - Glass Cards */}
        <motion.div
          variants={cardContainerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              whileHover={{
                y: -4,
                boxShadow: '0 8px 32px rgba(12, 18, 34, 0.08)',
                transition: { duration: 0.3 },
              }}
              className="rounded-[20px] border border-apex-dark/[0.06] bg-apex-off-white/[0.6] p-9 backdrop-blur-xl"
              style={{ backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-apex-gold/10">
                <feature.icon size={24} className="text-apex-gold" strokeWidth={1.5} />
              </div>
              <h3 className="mt-5 font-display text-[20px] text-apex-dark">
                {feature.title}
              </h3>
              <p className="mt-2 font-sans text-[14px] font-light leading-[1.6] text-apex-slate">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
