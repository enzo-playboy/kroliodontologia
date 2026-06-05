import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealOptions {
  y?: number;
  x?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
  ease?: string;
  start?: string;
  scale?: number;
}

export function useScrollReveal<T extends HTMLElement>(
  options: ScrollRevealOptions = {}
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!ref.current) return;

    const {
      y = 40,
      x = 0,
      duration = 0.8,
      delay = 0,
      stagger = 0.1,
      ease = 'power3.out',
      start = 'top 80%',
      scale,
    } = options;

    const children = ref.current.children;
    const targets = children.length > 0 ? Array.from(children) : ref.current;

    const fromVars: gsap.TweenVars = {
      opacity: 0,
      y,
      x,
      duration,
      delay,
      stagger,
      ease,
    };

    if (scale !== undefined) {
      fromVars.scale = scale;
    }

    gsap.set(targets, { opacity: 0, y, x, ...(scale !== undefined ? { scale } : {}) });

    const trigger = ScrollTrigger.create({
      trigger: ref.current,
      start,
      onEnter: () => {
        gsap.to(targets, {
          opacity: 1,
          y: 0,
          x: 0,
          duration,
          delay,
          stagger,
          ease,
          ...(scale !== undefined ? { scale: 1 } : {}),
        });
      },
      once: true,
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return ref;
}
