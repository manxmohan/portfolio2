import { useEffect, useRef, useState } from 'react';

const EMBERS = [
  { left: '8%', bottom: '18%', size: 4, dur: '9s', delay: '0s', gold: true },
  { left: '22%', bottom: '32%', size: 3, dur: '11s', delay: '1.8s', gold: false },
  { left: '38%', bottom: '14%', size: 4, dur: '10s', delay: '3.2s', gold: true },
  { left: '56%', bottom: '24%', size: 3, dur: '12s', delay: '0.8s', gold: false },
  { left: '74%', bottom: '16%', size: 5, dur: '9.5s', delay: '2.4s', gold: true },
  { left: '88%', bottom: '28%', size: 3, dur: '11.5s', delay: '4.1s', gold: false },
];

export default function AmbientBackdrop() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [pointerGlowEnabled, setPointerGlowEnabled] = useState(false);
  const glowRef = useRef(null);

  useEffect(() => {
    const updateProgress = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      if (total > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
      } else {
        setScrollProgress(0);
      }
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });

    let resizeObs;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObs = new ResizeObserver(updateProgress);
      resizeObs.observe(document.documentElement);
    }

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
      resizeObs?.disconnect();
    };
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (reducedMotion || !finePointer) {
      setPointerGlowEnabled(false);
      return;
    }

    setPointerGlowEnabled(true);

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = null;

    const animate = () => {
      currentX += (targetX - currentX) * 0.1;
      currentY += (targetY - currentY) * 0.1;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${currentX - 260}px, ${currentY - 260}px, 0)`;
      }

      if (Math.abs(targetX - currentX) > 0.4 || Math.abs(targetY - currentY) > 0.4) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = null;
      }
    };

    const onPointerMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (!rafId) {
        rafId = requestAnimationFrame(animate);
      }

      const card = e.target.closest?.('.card-surface');
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Fixed Top Scroll Progress Indicator (does not alter navbar height/layout) */}
      <div
        className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-[#16090c]/60 pointer-events-none"
        role="progressbar"
        aria-label="Page scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollProgress)}
      >
        <div
          className="h-full bg-gradient-to-r from-[#6f1221] via-[#b82940] to-[#e6c687] shadow-[0_0_12px_rgba(230,198,135,0.6)] transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Subtle Interactive & Ambient Background Layer */}
      <div
        className="fixed inset-0 overflow-hidden pointer-events-none z-0"
        aria-hidden="true"
      >
        {/* Cursor-following soft oxblood/burgundy glow (desktop fine pointer only) */}
        {pointerGlowEnabled && (
          <div
            ref={glowRef}
            className="hidden md:block absolute top-0 left-0 w-[520px] h-[520px] rounded-full will-change-transform"
            style={{
              transform: 'translate3d(25vw, 15vh, 0)',
              background:
                'radial-gradient(circle, rgba(163, 34, 55, 0.14) 0%, rgba(120, 22, 40, 0.06) 42%, transparent 72%)',
            }}
          />
        )}

        {/* Ambient slow-drifting radial orbs */}
        <div
          className="animate-orb absolute top-[12%] -left-24 w-[420px] h-[420px] rounded-full blur-[140px] opacity-[0.14]"
          style={{ background: 'radial-gradient(circle, #9d2034 0%, transparent 70%)' }}
        />
        <div
          className="animate-orb-reverse hidden sm:block absolute top-[55%] -right-24 w-[380px] h-[380px] rounded-full blur-[140px] opacity-[0.11]"
          style={{ background: 'radial-gradient(circle, #e6c687 0%, transparent 70%)' }}
        />

        {/* Subtle Floating Particles (hidden on small mobile viewports for battery/perf) */}
        <div className="hidden sm:block">
          {EMBERS.map((e, idx) => (
            <span
              key={idx}
              className="animate-ember absolute rounded-full"
              style={{
                left: e.left,
                bottom: e.bottom,
                width: `${e.size}px`,
                height: `${e.size}px`,
                '--dur': e.dur,
                '--delay': e.delay,
                backgroundColor: e.gold
                  ? 'rgba(230, 198, 135, 0.48)'
                  : 'rgba(184, 41, 64, 0.52)',
                boxShadow: e.gold
                  ? '0 0 10px rgba(230, 198, 135, 0.35)'
                  : '0 0 10px rgba(184, 41, 64, 0.35)',
              }}
            />
          ))}
        </div>
      </div>
    </>
  );
}
