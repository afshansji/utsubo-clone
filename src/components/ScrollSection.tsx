'use client';

import { useRef, useEffect, useState, type ReactNode } from 'react';

interface ScrollSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function ScrollSection({
  children,
  className = '',
  delay = 0,
}: ScrollSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <section
      ref={ref}
      className={`section-reveal ${isVisible ? 'visible' : ''} ${className}`}
    >
      {children}
    </section>
  );
}
