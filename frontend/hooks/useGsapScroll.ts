'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Shared ScrollTrigger options — prevents elements staying at opacity:0 */
const revealScrollTrigger = {
  toggleActions: 'play none none none' as const,
  once: true,
};

export function useSectionReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        opacity: 0,
        y: 60,
        duration: 0.9,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          ...revealScrollTrigger,
        },
      });
    }, el);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => ctx.revert();
  }, []);

  return ref;
}

export function useStaggerReveal(containerRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const cards = container.querySelectorAll('[data-stagger-item]');
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      gsap.from(cards, {
        opacity: 0,
        y: 40,
        stagger: 0.1,
        duration: 0.7,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: container,
          start: 'top 75%',
          ...revealScrollTrigger,
        },
      });
    }, container);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => ctx.revert();
  }, [containerRef]);
}

export function useScrollAnimation(
  selector: string,
  animation: gsap.TweenVars,
  scrollOptions?: { trigger?: string; start?: string }
) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const elements = container.querySelectorAll(selector);
    if (!elements.length) return;

    const ctx = gsap.context(() => {
      gsap.from(elements, {
        ...animation,
        immediateRender: false,
        scrollTrigger: {
          trigger: scrollOptions?.trigger
            ? container.querySelector(scrollOptions.trigger) || container
            : container,
          start: scrollOptions?.start || 'top 75%',
          ...revealScrollTrigger,
        },
      });
    }, container);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => ctx.revert();
  }, [selector, scrollOptions?.start, scrollOptions?.trigger]);

  return ref;
}

export function useGsapCountUp(
  ref: React.RefObject<HTMLElement | null>,
  target: number,
  suffix: string = ''
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obj = { value: 0 };

    const ctx = gsap.context(() => {
      gsap.to(obj, {
        value: target,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          ...revealScrollTrigger,
        },
        onUpdate: () => {
          if (el) {
            el.textContent = `${Math.floor(obj.value).toLocaleString()}${suffix}`;
          }
        },
      });
    }, el);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => ctx.revert();
  }, [ref, target, suffix]);
}
