import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const testimonials = [
  {
    quote:
      'Apex delivered 28% net returns in a year when our previous manager lost 12%. Their risk management is unlike anything we have seen.',
    author: 'Elena Vasquez',
    role: 'CFO, Meridian Holdings',
  },
  {
    quote:
      'The transparency of their algorithmic process gave us confidence. Every decision is explainable, every trade is auditable.',
    author: 'David Park',
    role: 'Managing Partner, Altura Capital',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-25%' });

  return (
    <section id="testimonials" ref={sectionRef} className="bg-apex-off-white py-[160px]">
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-4 font-mono text-[12px] uppercase tracking-[0.1em] text-apex-gold"
        >
          Client Perspectives
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20 font-display text-[52px] text-apex-dark max-md:text-[36px]"
        >
          Trusted by Those Who Know
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 gap-10 lg:grid-cols-2"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.author}
              variants={cardVariants}
              whileHover={{
                y: -4,
                boxShadow: '0 12px 48px rgba(12, 18, 34, 0.08)',
                transition: { duration: 0.3 },
              }}
              className="rounded-3xl border border-white/50 bg-white/[0.7] p-14 shadow-sm backdrop-blur-xl max-md:p-10"
              style={{ backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }}
            >
              <p className="font-sans text-[18px] font-light italic leading-[1.7] text-apex-dark">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-10">
                <p className="font-sans text-[14px] font-normal text-apex-dark">
                  {t.author}
                </p>
                <p className="font-sans text-[14px] text-apex-slate">
                  {t.role}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
