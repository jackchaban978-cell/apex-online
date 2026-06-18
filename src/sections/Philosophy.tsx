import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function Philosophy() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-30%' });

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative flex min-h-[80vh] items-center justify-center bg-white py-[160px]"
    >
      <div className="relative mx-auto max-w-[800px] px-6 text-center">
        <motion.span
          initial={{ opacity: 0, scale: 0 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
          className="absolute -top-12 -left-10 font-display text-[140px] leading-none text-apex-gold/15 max-md:left-0 max-md:text-[80px]"
        >
          &ldquo;
        </motion.span>
        <motion.blockquote
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[44px] italic leading-[1.3] text-apex-dark max-md:text-[28px]"
        >
          We do not predict the future. We build systems that adapt to it faster
          than anyone else.
        </motion.blockquote>
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-12 font-sans text-[14px] text-apex-light-slate"
        >
          — Marcus Chen, Chief Investment Officer
        </motion.p>
      </div>
    </section>
  );
}
