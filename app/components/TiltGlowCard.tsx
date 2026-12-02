'use client';

import React, { useRef, useState, useEffect } from 'react';

interface TiltGlowCardProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  target?: string;
  rel?: string;
  featured?: boolean;
}

export function TiltGlowCard({
  children,
  className = '',
  href,
  target,
  rel,
  featured = false,
}: TiltGlowCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('');
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, opacity: 0 });
  const [canTilt, setCanTilt] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const isDesktop = window.innerWidth >= 768;
    setCanTilt(!reduced && finePointer && isDesktop);

    const onResize = () => {
      setCanTilt(!reduced && finePointer && window.innerWidth >= 768);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;

    setSpotlight({ x: px, y: py, opacity: 1 });

    if (canTilt) {
      const rotateY = ((x / rect.width) - 0.5) * 8; // capped at ±4deg
      const rotateX = -((y / rect.height) - 0.5) * 8; // capped at ±4deg
      setTransform(`perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`);
    }
  };

  const handleMouseLeave = () => {
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
    setTransform('');
  };

  const innerContent = (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: transform || undefined,
        willChange: canTilt ? 'transform' : undefined,
      }}
      className={`seismic-card-3d ${
        featured
          ? 'border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_36px_-8px_rgba(254,80,0,0.28)]'
          : ''
      } ${className}`}
    >
      {/* Dynamic white radial cursor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.opacity,
          background: `radial-gradient(320px circle at ${spotlight.x}% ${spotlight.y}%, var(--spotlight-color), transparent 70%)`,
        }}
      />
      {featured && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -left-20 w-56 h-56 rounded-full bg-[#FE5000]/20 blur-3xl"
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className="block group focus:outline-none">
        {innerContent}
      </a>
    );
  }

  return innerContent;
}
