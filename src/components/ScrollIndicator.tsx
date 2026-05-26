'use client';

import { useState, useEffect } from 'react';

interface ScrollIndicatorProps {
  sections: number;
}

export default function ScrollIndicator({ sections }: ScrollIndicatorProps) {
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const section = Math.round(scrollY / windowHeight);
      setActiveSection(Math.min(section, sections - 1));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-3">
      {Array.from({ length: sections }).map((_, i) => (
        <button
          key={i}
          onClick={() => {
            window.scrollTo({
              top: i * window.innerHeight,
              behavior: 'smooth',
            });
          }}
          className={`w-2 h-2 rounded-full transition-all duration-500 cursor-pointer ${
            i === activeSection
              ? 'bg-gold scale-125 shadow-[0_0_8px_rgba(201,168,76,0.5)]'
              : 'bg-foreground/20 hover:bg-foreground/40'
          }`}
          aria-label={`Go to section ${i + 1}`}
        />
      ))}
    </div>
  );
}
