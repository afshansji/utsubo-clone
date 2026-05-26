'use client';

import { useState, useCallback } from 'react';

export default function InteractButton() {
  const [holding, setHolding] = useState(false);
  const [ripple, setRipple] = useState(false);

  const handleDown = useCallback(() => {
    setHolding(true);
    setRipple(true);
    setTimeout(() => setRipple(false), 600);
  }, []);

  const handleUp = useCallback(() => {
    setHolding(false);
  }, []);

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative">
        <svg
          className={`transition-transform duration-700 ${holding ? 'scale-110' : 'scale-100'}`}
          width="120"
          height="120"
          viewBox="0 0 120 120"
        >
          <circle
            cx="60"
            cy="60"
            r="56"
            fill="none"
            stroke="rgba(200, 200, 210, 0.15)"
            strokeWidth="0.5"
          />
          <circle
            cx="60"
            cy="60"
            r="56"
            fill="none"
            stroke="rgba(200, 200, 210, 0.3)"
            strokeWidth="1"
            strokeDasharray="8 8"
            className="animate-spin-slow"
          />
        </svg>

        {ripple && (
          <div className="absolute inset-0 rounded-full border border-gold/30 animate-ping" />
        )}

        <button
          onMouseDown={handleDown}
          onMouseUp={handleUp}
          onMouseLeave={handleUp}
          onTouchStart={handleDown}
          onTouchEnd={handleUp}
          className={`absolute inset-0 flex items-center justify-center rounded-full cursor-pointer transition-all duration-500 ${
            holding
              ? 'bg-gold/10 shadow-[0_0_40px_rgba(201,168,76,0.2)]'
              : 'bg-transparent'
          }`}
        >
          <span className="flex flex-col items-center gap-0.5">
            <span className="text-[10px] tracking-[0.2em] font-light text-foreground/70">
              HOLD TO
            </span>
            <span className="text-[10px] tracking-[0.2em] font-light text-foreground/70">
              INTERACT
            </span>
          </span>
        </button>
      </div>
    </div>
  );
}
