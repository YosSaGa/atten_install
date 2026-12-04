import {
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionProps,
} from 'framer-motion';
import type { PointerEvent } from 'react';

export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

type RevealOptions = {
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  rotateX?: number;
  blur?: number;
  amount?: number;
  once?: boolean;
};

/**
 * Scroll-reveal props. Motion is skipped entirely when the user asks for
 * reduced motion, so content stays legible instead of fading.
 */
export function useReveal({
  delay = 0,
  y = 26,
  x = 0,
  scale = 1,
  rotateX = 0,
  blur = 0,
  amount = 0.3,
  once = true,
}: RevealOptions = {}): MotionProps {
  const reduce = useReducedMotion();

  if (reduce) {
    return { initial: false };
  }

  return {
    initial: {
      opacity: 0,
      y,
      x,
      scale,
      rotateX,
      ...(blur ? { filter: `blur(${blur}px)` } : {}),
    },
    whileInView: {
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      rotateX: 0,
      ...(blur ? { filter: 'blur(0px)' } : {}),
    },
    viewport: { once, amount, margin: '0px 0px -8% 0px' },
    transition: { duration: 0.85, delay, ease: EASE },
  };
}

/**
 * Pointer tilt with a cursor spotlight. Mouse only, and skipped for reduced
 * motion, so touch scrolling never tilts a card.
 */
export function useTilt(max = 5) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), {
    stiffness: 210,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), {
    stiffness: 210,
    damping: 26,
  });

  if (reduce) return {};

  return {
    style: { rotateX, rotateY, transformPerspective: 1000 },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType !== 'mouse') return;
      const rect = event.currentTarget.getBoundingClientRect();
      const localX = event.clientX - rect.left;
      const localY = event.clientY - rect.top;
      px.set(localX / rect.width);
      py.set(localY / rect.height);
      event.currentTarget.style.setProperty('--mx', `${localX}px`);
      event.currentTarget.style.setProperty('--my', `${localY}px`);
    },
    onPointerLeave: () => {
      px.set(0.5);
      py.set(0.5);
    },
  };
}

/**
 * Pulls a control a few pixels toward the cursor. Used on the hero CTA only:
 * enough to feel alive, small enough that the hit area never moves away.
 */
export function useMagnetic(strength = 7) {
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 300, damping: 24, mass: 0.4 });
  const y = useSpring(0, { stiffness: 300, damping: 24, mass: 0.4 });

  if (reduce) return {};

  return {
    style: { x, y },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType !== 'mouse') return;
      const rect = event.currentTarget.getBoundingClientRect();
      x.set(((event.clientX - rect.left) / rect.width - 0.5) * strength * 2);
      y.set(((event.clientY - rect.top) / rect.height - 0.5) * strength);
    },
    onPointerLeave: () => {
      x.set(0);
      y.set(0);
    },
  };
}
