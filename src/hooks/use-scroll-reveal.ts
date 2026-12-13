import { useEffect, useRef } from 'react';

/** One-time entrance effects, leaving layout and hover transforms untouched. */
export function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || !('IntersectionObserver' in window)) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches) return;
    const groups = [
      { selector: '#produto .text-center, #diferenciais .text-center, #missao .text-center, #equipe .text-center', direction: 'up' },
      { selector: '#produto img', direction: 'down' },
      { selector: '#produto .grid > div:not(.relative)', direction: 'left' },
      { selector: '#diferenciais .grid > div', direction: 'up' },
      { selector: '#missao .grid > div', direction: 'side' },
      { selector: '#missao .mt-16, #duvidas .container', direction: 'up' },
      { selector: '#equipe .group', direction: 'up' },
      { selector: 'footer .grid > div', direction: 'up' },
    ];
    const elements: HTMLElement[] = [];
    groups.forEach(({ selector, direction }) => {
      root.querySelectorAll<HTMLElement>(selector).forEach((element, index) => {
        element.dataset.reveal = direction === 'side' ? (index % 2 ? 'right' : 'left') : direction;
        element.style.setProperty('--reveal-delay', `${(index % 3) * 70}ms`);
        // Above-the-fold content is immediately readable; only later content waits.
        if (element.getBoundingClientRect().top < window.innerHeight * 0.94) element.dataset.revealed = 'true';
        elements.push(element);
      });
    });
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).dataset.revealed = 'true';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px -6% 0px' });
    elements.forEach(element => {
      if (element.dataset.revealed !== 'true') observer.observe(element);
    });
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
