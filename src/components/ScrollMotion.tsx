import { ReactNode, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ScrollProgressBar() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#0066B3] via-[#38bdf8] to-emerald-400"
    />
  );
}

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'none';
}

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: ScrollRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialOffset =
    direction === 'up'
      ? { y: 20, x: 0 }
      : direction === 'left'
      ? { x: -20, y: 0 }
      : direction === 'right'
      ? { x: 20, y: 0 }
      : { x: 0, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.5,
        delay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxHeroVideoProps {
  videoSrc: string;
  posterSrc: string;
}

export function ParallaxHeroVideo({ videoSrc, posterSrc }: ParallaxHeroVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 90]);
  const scale = useTransform(scrollY, [0, 800], [1, 1.06]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <motion.div
        style={prefersReducedMotion ? undefined : { y, scale }}
        className="h-full w-full will-change-transform"
      >
        <video
          autoPlay={!prefersReducedMotion}
          muted
          loop
          playsInline
          preload="auto"
          poster={posterSrc}
          className="h-full w-full object-cover object-center opacity-100 brightness-95 contrast-105"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      </motion.div>
      {/* Focused readability scrim: keeps the workshop video vivid and clear while preserving text contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#061428]/82 via-[#061428]/48 to-[#061428]/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#061428]/85 via-transparent to-[#061428]/30" />
    </div>
  );
}
