import { ReactNode, useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

export const PRECISION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ScrollProgressBar() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#0066B3] via-[#38BDF8] to-emerald-500 will-change-transform"
    />
  );
}

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'none';
  distance?: number;
  duration?: number;
}

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  distance = 18,
  duration = 0.62,
}: ScrollRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialOffset =
    direction === 'up'
      ? { y: distance, x: 0 }
      : direction === 'left'
      ? { x: -distance, y: 0 }
      : direction === 'right'
      ? { x: distance, y: 0 }
      : { x: 0, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration,
        delay,
        ease: PRECISION_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedCounterProps {
  from?: number;
  to: number;
  duration?: number;
  delay?: number;
  prefix?: string;
  suffix?: string;
  triggerOnMount?: boolean;
}

export function AnimatedCounter({
  from = 0,
  to,
  duration = 0.9,
  delay = 0.25,
  prefix = '',
  suffix = '',
  triggerOnMount = false,
}: AnimatedCounterProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(prefersReducedMotion ? to : from);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplay(to);
      return;
    }
    if (!triggerOnMount && !inView) return;

    const controls = animate(from, to, {
      duration,
      delay,
      ease: PRECISION_EASE,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });

    return () => controls.stop();
  }, [from, to, duration, delay, triggerOnMount, inView, prefersReducedMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

interface ParallaxHeroVideoProps {
  videoSrc: string;
  posterSrc: string;
}

export function ParallaxHeroVideo({ videoSrc, posterSrc }: ParallaxHeroVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    setIsDesktop(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const { scrollY } = useScroll();
  // Maximum ~5-6% parallax on desktop only, zero on mobile or reduced-motion
  const y = useTransform(scrollY, [0, 800], [0, 44]);
  const scale = useTransform(scrollY, [0, 800], [1, 1.04]);

  const enableParallax = !prefersReducedMotion && isDesktop;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <motion.div
        style={enableParallax ? { y, scale } : undefined}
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
      <div className="absolute inset-0 bg-gradient-to-r from-[#061428]/85 via-[#061428]/52 to-[#061428]/24" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#061428]/88 via-transparent to-[#061428]/32" />
    </div>
  );
}
