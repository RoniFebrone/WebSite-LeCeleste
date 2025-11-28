'use client';

import {motion, useScroll, useTransform} from 'framer-motion';
import {useRef} from 'react';

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  
  const {scrollYProgress} = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ y }}
      >
        <div
          className="w-full h-full bg-contain bg-center"
          style={{
            backgroundImage: "url('/restaurante.svg')",
          }}
        />
      </motion.div>
    </section>
  );
}

