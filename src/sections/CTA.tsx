import { useRef } from 'react';
import { Link } from 'react-router';
import { motion, useInView } from 'framer-motion';

export default function CTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-25%' });

  return (
    <section
      ref={sectionRef}
      className="bg-gradient-to-br from-apex-off-white via-white to-apex-off-white py-[160px] text-center"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[52px] text-apex-dark max-md:text-[36px]"
        >
          Ready to Rethink Your Portfolio?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-6 max-w-[500px] font-sans text-[18px] text-apex-slate"
        >
          Schedule a confidential consultation with our investment team.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link
            to="/register"
            className="mt-12 inline-block rounded-full bg-apex-dark px-11 py-4.5 font-sans text-[16px] font-light text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-apex-gold hover:shadow-gold"
          >
            Book a Consultation
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
