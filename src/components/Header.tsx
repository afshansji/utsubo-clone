'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-10 py-6">
        <Link href="/" aria-label="Utsubo Homepage" className="flex items-center">
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            className="text-foreground/90"
          >
            <path
              d="M6 4L14 10L22 4V16L14 22L6 16V4Z"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
            />
            <path
              d="M6 10L14 16L22 10V22L14 28L6 22V10Z"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.5"
              fill="none"
            />
          </svg>
        </Link>

        <Link
          href="/"
          className="absolute left-1/2 -translate-x-1/2 text-sm tracking-[0.3em] font-light text-foreground/90 uppercase hover:text-foreground transition-colors"
        >
          UTSUBO
        </Link>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setSoundOn(!soundOn)}
            className="p-2 text-foreground/60 hover:text-foreground/90 transition-colors cursor-pointer"
            aria-label={soundOn ? 'Mute Sound' : 'Unmute Sound'}
          >
            <svg width="20" height="16" viewBox="0 0 20 16" fill="none">
              {soundOn ? (
                <>
                  <path d="M2 5H6L11 1V15L6 11H2V5Z" stroke="currentColor" strokeWidth="1.2" />
                  <path d="M14 4C15.3 5.3 16 7 16 8.5S15.3 10.8 14 12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                  <path d="M16.5 2C18.5 4 19.5 6.5 19.5 8.5S18.5 13 16.5 15" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <path d="M2 5H6L11 1V15L6 11H2V5Z" stroke="currentColor" strokeWidth="1.2" />
                  <path d="M15 5L19 11M19 5L15 11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>

          <Link
            href="/contact"
            className="hidden md:inline-block text-xs tracking-[0.2em] font-light text-foreground/70 hover:text-foreground transition-colors uppercase"
          >
            Contact
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex flex-col gap-1.5 p-2 cursor-pointer"
            aria-label="Menu"
            aria-expanded={menuOpen}
          >
            <span className={`block w-5 h-[1.5px] bg-foreground/70 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[4.5px]' : ''}`} />
            <span className={`block w-5 h-[1.5px] bg-foreground/70 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-[1.5px] bg-foreground/70 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[4.5px]' : ''}`} />
          </button>
        </div>
      </header>

      {/* Menu Overlay */}
      <div
        className={`fixed inset-0 z-30 bg-[#000203]/95 backdrop-blur-md flex items-center justify-center transition-all duration-500 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col items-center gap-8">
          {[
            { label: 'Home', href: '/' },
            { label: 'About', href: '/about' },
            { label: 'Contact', href: '/contact' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-3xl md:text-5xl font-light tracking-wider text-foreground/80 hover:text-gold transition-colors duration-300"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
