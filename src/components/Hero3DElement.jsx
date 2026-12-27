import { useEffect, useRef, useState } from 'react';
import { Code2, Cpu, Layers } from 'lucide-react';

export function Hero3DFallback() {
  return (
    <div className="w-full max-w-[320px] mx-auto rounded-2xl border border-[#4a1a26] bg-gradient-to-br from-[#190b10] via-[#100609] to-[#090405] p-4 shadow-[0_22px_50px_-16px_rgba(143,29,47,0.5)]">
      <div className="flex items-center justify-between pb-3 border-b border-[#281017]">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#b82940]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#e6c687]/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#5c202c]" />
        </div>
        <span className="font-mono text-[10px] text-[#e6c687]">dev.workspace</span>
      </div>
      <div className="mt-3 font-mono text-[11px] leading-relaxed text-[#c2b3ab] space-y-1">
        <p><span className="text-[#b54d60]">const</span> <span className="text-[#e6c687]">stack</span> = [<span className="text-[#f5efe6]">&apos;C&apos;</span>, <span className="text-[#f5efe6]">&apos;Python&apos;</span>, <span className="text-[#f5efe6]">&apos;SQL&apos;</span>];</p>
        <p><span className="text-[#b54d60]">const</span> <span className="text-[#e6c687]">focus</span> = <span className="text-[#f5efe6]">&apos;DSA &amp; Web Dev&apos;</span>;</p>
      </div>
    </div>
  );
}

export default function Hero3DElement() {
  const containerRef = useRef(null);
  const cardRef = useRef(null);
  const sheenRef = useRef(null);
  const [interactive3D, setInteractive3D] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    setInteractive3D(!reducedMotion && finePointer);
  }, []);

  useEffect(() => {
    if (!interactive3D) return;
    const container = containerRef.current;
    const card = cardRef.current;
    if (!container || !card) return;

    let targetRx = 0;
    let targetRy = 0;
    let currentRx = 0;
    let currentRy = 0;
    let rafId = null;

    const tick = () => {
      currentRx += (targetRx - currentRx) * 0.1;
      currentRy += (targetRy - currentRy) * 0.1;

      card.style.transform = `rotateX(${currentRx.toFixed(2)}deg) rotateY(${currentRy.toFixed(2)}deg)`;

      if (Math.abs(targetRx - currentRx) > 0.04 || Math.abs(targetRy - currentRy) > 0.04) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const onMove = (e) => {
      const rect = container.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      targetRy = (px - 0.5) * 18;
      targetRx = (0.5 - py) * 14;

      if (sheenRef.current) {
        sheenRef.current.style.background = `radial-gradient(240px circle at ${px * 100}% ${py * 100}%, rgba(230, 198, 135, 0.16), rgba(184, 41, 64, 0.08) 45%, transparent 72%)`;
      }

      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      targetRx = 0;
      targetRy = 0;
      if (sheenRef.current) {
        sheenRef.current.style.background =
          'radial-gradient(240px circle at 50% 25%, rgba(230, 198, 135, 0.1), transparent 70%)';
      }
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    container.addEventListener('pointermove', onMove);
    container.addEventListener('pointerleave', onLeave);
    return () => {
      container.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerleave', onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [interactive3D]);

  if (!interactive3D) {
    return <Hero3DFallback />;
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[330px] mx-auto pt-2 pb-1 select-none"
      style={{ perspective: '1050px' }}
      aria-label="Interactive 3D developer workspace card"
    >
      {/* Ambient oxblood shadow base */}
      <div
        className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-[78%] h-7 rounded-full blur-xl opacity-55 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, #8f1d2f 0%, transparent 72%)' }}
      />

      {/* 3D Rotatable Chassis */}
      <div
        ref={cardRef}
        className="relative rounded-2xl border border-[#5c202c] bg-gradient-to-br from-[#1b0c11]/95 via-[#11070a]/98 to-[#090405] p-4 shadow-[0_26px_60px_-18px_rgba(143,29,47,0.6)] will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Specular cursor sheen overlay */}
        <div
          ref={sheenRef}
          className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-300"
          style={{
            background:
              'radial-gradient(240px circle at 50% 25%, rgba(230, 198, 135, 0.1), transparent 70%)',
          }}
        />

        {/* Depth Layer 1: Metallic Top Bezel */}
        <div
          className="relative flex items-center justify-between pb-2.5 border-b border-[#2c1118]"
          style={{ transform: 'translateZ(14px)' }}
        >
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#b82940]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#e6c687]/85" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#5c202c]" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#e6c687]/90">
            3D · DEV MODULE
          </span>
        </div>

        {/* Depth Layer 2: Elevated Code Editor Plane */}
        <div
          className="relative mt-3 rounded-xl bg-[#090406]/90 border border-[#3d1822] p-3 font-mono text-[11px] leading-relaxed shadow-inner"
          style={{ transform: 'translateZ(26px)' }}
        >
          <div className="flex items-center justify-between text-[10px] text-[#86716f] mb-1.5">
            <span>portfolio.c / main.py</span>
            <span className="text-[#e6c687]">● compiled</span>
          </div>
          <p className="text-[#c2b3ab]">
            <span className="text-[#b54d60]">#include</span>{' '}
            <span className="text-[#e6c687]">&lt;stdio.h&gt;</span>
          </p>
          <p className="text-[#f5efe6]">
            <span className="text-[#b54d60]">def</span>{' '}
            <span className="text-[#e6c687]">build</span>():{' '}
            <span className="text-[#c2b3ab]">return</span>{' '}
            <span className="text-[#f5efe6]">&quot;clean code&quot;</span>
          </p>
        </div>

        {/* Depth Layer 3: Floating Champagne-Gold Tech Pills */}
        <div
          className="relative mt-3 flex items-center justify-between gap-2"
          style={{ transform: 'translateZ(36px)' }}
        >
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#1d0c11]/95 border border-[#5c202c] font-mono text-[10px] text-[#f5efe6] shadow-md">
            <Code2 className="w-3 h-3 text-[#e6c687]" />
            <span>C &amp; Python</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#1d0c11]/95 border border-[#5c202c] font-mono text-[10px] text-[#f5efe6] shadow-md">
            <Layers className="w-3 h-3 text-[#b82940]" />
            <span>SQL &amp; Web</span>
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#2a1f10]/85 border border-[#735e36]/70 font-mono text-[10px] text-[#e6c687] shadow-md">
            <Cpu className="w-3 h-3" />
            <span>DSA</span>
          </span>
        </div>
      </div>
    </div>
  );
}
