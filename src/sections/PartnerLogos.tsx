import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const logos = [
  { name: 'Goldman Sachs', id: 'gs' },
  { name: 'BlackRock', id: 'br' },
  { name: 'Vanguard', id: 'vg' },
  { name: 'Fidelity', id: 'fd' },
  { name: 'Morgan Stanley', id: 'ms' },
  { name: 'JP Morgan', id: 'jp' },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 0.25, transition: { duration: 0.8, ease: 'easeOut' as const } },
};

export default function PartnerLogos() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-20%' });

  return (
    <section className="border-y border-apex-dark/[0.04] bg-white py-14">
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-8 px-6"
      >
        {logos.map((logo) => (
          <motion.div
            key={logo.id}
            variants={itemVariants}
            whileHover={{ opacity: 0.5, transition: { duration: 0.3 } }}
            className="flex items-center justify-center"
          >
            <span className="whitespace-nowrap font-sans text-[13px] font-light uppercase tracking-[0.1em] text-apex-slate">
              {logo.name}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
