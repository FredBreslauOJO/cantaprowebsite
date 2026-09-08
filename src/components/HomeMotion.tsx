"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function HomeMotion({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let cleanup = () => {};

    const setup = () => {
      cleanup();
      if (preference.matches) return;
      const sections = Array.from(root.querySelectorAll<HTMLElement>(':scope > section'));
      const hero = sections[0];
      const headings = sections.flatMap(section => Array.from(section.querySelectorAll<HTMLElement>('h2')));
      const cards = Array.from(root.querySelectorAll<HTMLElement>('.grid > div'));
      let frame = 0;
      const update = () => {
        frame = 0;
        const height = window.innerHeight;
        const heroRect = hero?.getBoundingClientRect();
        if (heroRect && heroRect.bottom > 0) {
          hero.style.setProperty('--hero-shift', `${Math.min(100, Math.max(0, -heroRect.top) * 0.18)}px`);
        }
        headings.forEach(heading => {
          const rect = heading.getBoundingClientRect();
          if (rect.bottom < -100 || rect.top > height + 100) return;
          const distance = Math.max(-1, Math.min(1, (rect.top - height / 2) / height));
          heading.style.setProperty('--heading-shift', `${distance * (window.innerWidth < 768 ? 12 : 32)}px`);
        });
      };
      const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const index = cards.indexOf(entry.target as HTMLElement);
          entry.target.animate([
            { translate: '0 28px', rotate: `${index % 2 === 0 ? -1.2 : 1.2}deg` },
            { translate: '0 0', rotate: '0deg' },
          ], { duration: 600, delay: (index % 3) * 60, easing: 'cubic-bezier(.2,.7,.2,1)' });
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.12 });
      cards.forEach(card => observer.observe(card));
      root.classList.add('motion-enabled');
      headings.forEach(heading => heading.classList.add('parallax-heading'));
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      update();
      cleanup = () => {
        cancelAnimationFrame(frame);
        observer.disconnect();
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        root.classList.remove('motion-enabled');
        root.getAnimations({ subtree: true }).forEach(animation => animation.cancel());
        headings.forEach(heading => {
          heading.classList.remove('parallax-heading');
          heading.style.removeProperty('--heading-shift');
        });
        hero?.style.removeProperty('--hero-shift');
      };
    };
    setup();
    preference.addEventListener('change', setup);
    return () => { cleanup(); preference.removeEventListener('change', setup); };
  }, []);

  return <div ref={rootRef} className="home-experience flex flex-col w-full">{children}</div>;
}
