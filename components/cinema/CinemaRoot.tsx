'use client';

import { m as motion, useScroll, useSpring } from 'motion/react';

export default function CinemaRoot({ children }: { children: React.ReactNode }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });

  return (
    <div className="cinema min-h-screen overflow-x-clip bg-paper text-ink">
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-accent via-accent-2 to-accent"
      />
      {children}
    </div>
  );
}
