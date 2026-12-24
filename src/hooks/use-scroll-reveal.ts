import { useEffect, useRef } from 'react';

/** Repeat entrance effects on every viewport entry without changing layout. */
export function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || !('IntersectionObserver' in window)) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches) return;
    const elements = Array.from(root.querySelectorAll<HTMLElement>(
      '[data-scroll-entry], #duvidas .container, footer .grid > div'
    ));
    elements.forEach((element, index) => {
      element.dataset.reveal = element.dataset.scrollEntry || 'up';
      element.style.setProperty('--reveal-delay', `${(index % 3) * 70}ms`);
      if (element.getBoundingClientRect().top < window.innerHeight * 0.94) {
        element.dataset.revealed = 'true';
      }
    });
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        (entry.target as HTMLElement).dataset.revealed = String(entry.isIntersecting);
      });
    }, { threshold: 0, rootMargin: '0px 0px -6% 0px' });
    elements.forEach(element => observer.observe(element));
    const showAll = () => {
      if (preference.matches) {
        elements.forEach(element => { element.dataset.revealed = 'true'; });
        observer.disconnect();
      }
    };
    preference.addEventListener('change', showAll);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', showAll);
      elements.forEach(element => {
        delete element.dataset.reveal;
        delete element.dataset.revealed;
        element.style.removeProperty('--reveal-delay');
      });
    };
  }, []);
  return ref;
}
