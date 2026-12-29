import { useEffect, useRef, useState, type ReactNode } from 'react';

interface ScrollRevealProps {
  children: ReactNode;
  variant?: 'up' | 'fade' | 'image';
  delay?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  variant = 'up',
  delay = 0,
  className = '',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      {
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.08,
      }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const hiddenClass =
    variant === 'image'
      ? 'reveal-image-hidden'
      : variant === 'fade'
      ? 'reveal-fade-hidden'
      : 'reveal-up-hidden';

  return (
    <div
      ref={ref}
      className={`reveal-base ${visible ? 'reveal-visible' : hiddenClass} ${className}`}
      style={{ transitionDelay: visible && delay > 0 ? `${delay}ms` : '0ms' }}
    >
      {children}
    </div>
  );
}
