import React, { useEffect, useRef, useState } from 'react';

export const Cursor3DBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const mousePos = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const currentPos = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const secondaryPos = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    let animationFrameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };

      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const rx = ((e.clientY - centerY) / centerY) * -3;
      const ry = ((e.clientX - centerX) / centerX) * 3;
      setTilt({ rx, ry });
    };

    const animate = () => {
      currentPos.current.x += (mousePos.current.x - currentPos.current.x) * 0.07;
      currentPos.current.y += (mousePos.current.y - currentPos.current.y) * 0.07;

      secondaryPos.current.x += (mousePos.current.x - secondaryPos.current.x) * 0.035;
      secondaryPos.current.y += (mousePos.current.y - secondaryPos.current.y) * 0.035;

      if (containerRef.current) {
        const primaryOrb = containerRef.current.querySelector('.orb-primary') as HTMLElement | null;
        const secondaryOrb = containerRef.current.querySelector('.orb-secondary') as HTMLElement | null;

        if (primaryOrb) {
          primaryOrb.style.transform = `translate3d(${currentPos.current.x - 250}px, ${currentPos.current.y - 250}px, 0)`;
        }

        if (secondaryOrb) {
          const invX = window.innerWidth - secondaryPos.current.x;
          const invY = window.innerHeight - secondaryPos.current.y;
          secondaryOrb.style.transform = `translate3d(${invX - 220}px, ${invY - 220}px, 0)`;
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    animationFrameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      style={{ perspective: '1200px' }}
    >
      {/* 3D Perspective Grid */}
      <div 
        className="absolute inset-[-15%] opacity-[0.14] transition-transform duration-300 ease-out"
        style={{
          backgroundImage: `
            radial-gradient(circle at 1px 1px, rgba(255, 107, 0, 0.4) 1px, transparent 0),
            radial-gradient(circle at 32px 32px, rgba(255, 255, 255, 0.15) 1px, transparent 0)
          `,
          backgroundSize: '40px 40px',
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(-60px)`,
          transformStyle: 'preserve-3d',
        }}
      />

      {/* Primary Luminous Amber 3D Orb */}
      <div 
        className="orb-primary absolute top-0 left-0 w-[500px] h-[500px] rounded-full blur-[110px] will-change-transform opacity-75"
        style={{
          background: 'radial-gradient(circle, rgba(255, 107, 0, 0.22) 0%, rgba(245, 158, 11, 0.12) 40%, transparent 75%)',
        }}
      />

      {/* Secondary Indigo/Deep Amber Counter-Orb */}
      <div 
        className="orb-secondary absolute top-0 left-0 w-[440px] h-[440px] rounded-full blur-[120px] will-change-transform opacity-60"
        style={{
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.12) 0%, rgba(255, 107, 0, 0.08) 50%, transparent 80%)',
        }}
      />

      {/* Subtle vignette border gradient */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-[#080B11]/80" />
    </div>
  );
};
