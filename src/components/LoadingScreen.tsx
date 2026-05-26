'use client';

import { useState, useEffect, useCallback } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [showButton, setShowButton] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setShowButton(true), 400);
          return 100;
        }
        return prev + 2;
      });
    }, 40);
    return () => clearInterval(interval);
  }, []);

  const handleBegin = useCallback(() => {
    setFadeOut(true);
    setTimeout(onComplete, 800);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#000203] transition-opacity duration-700 ${
        fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="absolute top-8 left-1/2 -translate-x-1/2">
        <span className="text-sm tracking-[0.3em] font-light text-foreground/90 uppercase">
          UTSUBO
        </span>
      </div>

      <div className="relative flex items-center justify-center">
        <svg
          className="animate-pulse-ring"
          width="120"
          height="120"
          viewBox="0 0 120 120"
        >
          <circle
            cx="60"
            cy="60"
            r="56"
            fill="none"
            stroke="rgba(201, 168, 76, 0.3)"
            strokeWidth="0.5"
          />
          <circle
            cx="60"
            cy="60"
            r="56"
            fill="none"
            stroke="rgba(201, 168, 76, 0.6)"
            strokeWidth="1"
            strokeDasharray={`${(progress / 100) * 352} 352`}
            strokeLinecap="round"
            transform="rotate(-90 60 60)"
            style={{ transition: 'stroke-dasharray 0.3s ease' }}
          />
        </svg>

        {!showButton && (
          <div className="absolute inset-0 flex items-center justify-center">
            <svg
              width="24"
              height="32"
              viewBox="0 0 24 32"
              fill="none"
              className="animate-float"
            >
              <path
                d="M4 2L12 8L20 2V18L12 24L4 18V2Z"
                stroke="rgba(200,200,210,0.8)"
                strokeWidth="1.5"
                fill="none"
              />
              <path
                d="M4 10L12 16L20 10V26L12 32L4 26V10Z"
                stroke="rgba(200,200,210,0.5)"
                strokeWidth="1"
                fill="none"
              />
            </svg>
          </div>
        )}

        {showButton && (
          <button
            onClick={handleBegin}
            className="absolute inset-0 flex items-center justify-center glass-button rounded-full cursor-pointer animate-fade-in"
          >
            <span className="flex flex-col items-center gap-0.5">
              <span className="text-[10px] tracking-[0.2em] font-light text-foreground/90">
                BEGIN
              </span>
              <span className="text-[10px] tracking-[0.2em] font-light text-foreground/90">
                EXPERIENCE
              </span>
            </span>
          </button>
        )}
      </div>

      <div className="mt-12 text-center">
        {!showButton && (
          <span className="text-xs tracking-widest text-foreground/50 font-light">
            {progress}%
          </span>
        )}
      </div>

      <div className="absolute bottom-8 text-center">
        <span className="text-[10px] tracking-[0.2em] text-foreground/30 font-light uppercase">
          Better with speakers on
        </span>
      </div>
    </div>
  );
}
