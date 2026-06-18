import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

interface StatProps {
  value: string;
  label: string;
  prefix?: string;
  suffix?: string;
  delay: number;
  inView: boolean;
}

function AnimatedStat({ value, label, prefix = '', suffix = '', delay, inView }: StatProps) {
  const [displayValue, setDisplayValue] = useState('0');
  const hasAnimated = useRef(false);

  useEffect(() => {
    const numericValue = parseFloat(value.replace(/[^0-9.]/g, ''));
    const decimalPlaces = value.includes('.') ? value.split('.')[1].length : 0;

    if (inView && !hasAnimated.current) {
      hasAnimated.current = true;
      const duration = 2500;
      const startTime = Date.now() + delay * 1000;

      const animate = () => {
        const now = Date.now();
        if (now < startTime) {
          requestAnimationFrame(animate);
          return;
        }
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = numericValue * eased;

        if (decimalPlaces > 0) {
          setDisplayValue(current.toFixed(decimalPlaces));
        } else {
          setDisplayValue(Math.floor(current).toLocaleString());
        }

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [inView, value, delay]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className="text-center"
    >
      <div className="font-display text-[64px] text-apex-gold max-md:text-[48px]">
        {prefix}{displayValue}{suffix}
      </div>
      <p className="mt-4 font-sans text-[14px] text-apex-slate">
        {label}
      </p>
    </motion.div>
  );
}

export default function Performance() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-30%' });

  return (
    <section
      id="performance"
      ref={sectionRef}
      className="bg-gradient-to-b from-white via-apex-off-white to-white py-[160px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-4 font-mono text-[12px] uppercase tracking-[0.1em] text-apex-gold"
        >
          Track Record
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20 font-display text-[52px] text-apex-dark max-md:text-[36px]"
        >
          Numbers That Speak
        </motion.h2>

        <div className="grid grid-cols-1 gap-16 sm:grid-cols-3">
          <AnimatedStat
            value="4.2"
            prefix="$"
            suffix="B"
            label="Assets Under Management"
            delay={0}
            inView={isInView}
          />
          <AnimatedStat
            value="31.4"
            suffix="%"
            label="Annualized Return Since 2019"
            delay={0.15}
            inView={isInView}
          />
          <AnimatedStat
            value="0.82"
            label="Sharpe Ratio — Risk-Adjusted Performance"
            delay={0.3}
            inView={isInView}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 overflow-hidden rounded-2xl shadow-md"
        >
          <img
            src="./images/performance-chart.png"
            alt="Performance chart"
            className="w-full"
          />
        </motion.div>
      </div>
    </section>
  );
}
