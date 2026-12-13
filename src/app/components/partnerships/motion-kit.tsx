"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Thin brand-gradient bar at the top of the viewport showing page scroll progress. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-triage-lime via-triage-teal to-triage-orange"
    />
  );
}

/**
 * Headline text whose words rise out of a mask one after another.
 * Screen readers get the plain sentence; the animated words are hidden from them.
 */
export function SplitWords({
  text,
  className = "",
  wordClassName = "",
  delay = 0,
  stagger = 0.06,
  inView = false,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  /** Animate when scrolled into view instead of on mount. */
  inView?: boolean;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  // Watch the whole line, not each word: a word hidden below its mask never counts as "in view"
  const ref = useRef<HTMLSpanElement | null>(null);
  const seen = useInView(ref, { once: true, amount: 0.5 });
  const play = !inView || seen;

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={`${word}-${i}`}>
            <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
              <motion.span
                className={`inline-block ${wordClassName}`}
                initial={reduce ? false : { y: "110%", rotate: 4 }}
                animate={play ? { y: "0%", rotate: 0 } : undefined}
                transition={{ duration: 0.9, ease: EASE, delay: delay + i * stagger }}
              >
                {word}
              </motion.span>
            </span>
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </span>
  );
}

/** Fade, lift and un-blur into view once. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Card that tilts toward the cursor in 3D, with a soft glare following the pointer. */
export function TiltCard({
  children,
  className = "",
  max = 8,
  glareColor = "rgba(255, 255, 255, 0.18)",
}: {
  children: ReactNode;
  className?: string;
  /** Maximum tilt in degrees. */
  max?: number;
  glareColor?: string;
}) {
  const reduce = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    e.currentTarget.style.setProperty("--mx", `${px * 100}%`);
    e.currentTarget.style.setProperty("--my", `${py * 100}%`);
    if (reduce) return;
    rotateY.set((px - 0.5) * max * 2);
    rotateX.set(-(py - 0.5) * max * 2);
  }

  function handleLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 1100 }}
      className={`group relative ${className}`}
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), ${glareColor}, transparent 65%)` }}
      />
    </motion.div>
  );
}

/** Wrapper that pulls its child gently toward the cursor (for primary buttons). */
export function Magnetic({
  children,
  strength = 0.25,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 15, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 15, mass: 0.4 });

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  }

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ x, y }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/** Endless horizontal strip. Content is rendered twice and shifted by half its width. */
export function Marquee({
  children,
  reverse = false,
  duration = 40,
  className = "",
}: {
  children: ReactNode;
  reverse?: boolean;
  /** Seconds for one full loop. */
  duration?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <div
      className={`relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] ${className}`}
    >
      <motion.div
        className="flex shrink-0"
        animate={reduce ? undefined : { x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration, ease: "linear", repeat: Infinity }}
      >
        <div className="flex shrink-0 items-center gap-10 pr-10">{children}</div>
        <div aria-hidden="true" className="flex shrink-0 items-center gap-10 pr-10">
          {children}
        </div>
      </motion.div>
    </div>
  );
}

/** Faint square grid that fades out toward the edges. */
export function GridBackdrop({
  color = "rgba(255, 255, 255, 0.06)",
  size = 56,
  className = "",
}: {
  color?: string;
  size?: number;
  className?: string;
}) {
  const mask = "radial-gradient(ellipse at center, black 25%, transparent 75%)";
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        backgroundImage: `linear-gradient(${color} 1px, transparent 1px), linear-gradient(90deg, ${color} 1px, transparent 1px)`,
        backgroundSize: `${size}px ${size}px`,
        maskImage: mask,
        WebkitMaskImage: mask,
      }}
    />
  );
}

/** Slow-drifting blurred colour fields for dark sections. */
export function Aurora({ tone = "default" }: { tone?: "default" | "warm" }) {
  const reduce = useReducedMotion();
  const drift = (x: number[], y: number[], duration: number) =>
    reduce
      ? {}
      : {
          animate: { x, y, scale: [1, 1.12, 1] },
          transition: { duration, repeat: Infinity, ease: "easeInOut" as const },
        };

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        {...drift([0, 80, 0], [0, 40, 0], 18)}
        className="absolute -left-[10%] top-[5%] h-[480px] w-[480px] rounded-full bg-triage-teal/25 blur-[140px]"
      />
      <motion.div
        {...drift([0, -60, 0], [0, 50, 0], 22)}
        className="absolute -right-[8%] top-[15%] h-[420px] w-[420px] rounded-full bg-triage-lime/[0.12] blur-[140px]"
      />
      <motion.div
        {...drift([0, 50, 0], [0, -40, 0], 26)}
        className={`absolute bottom-[-15%] left-[35%] h-[460px] w-[460px] rounded-full blur-[150px] ${
          tone === "warm" ? "bg-triage-orange/25" : "bg-triage-orange/[0.14]"
        }`}
      />
    </div>
  );
}
