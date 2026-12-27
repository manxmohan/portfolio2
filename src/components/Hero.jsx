import { lazy, Suspense, useEffect, useState } from 'react';
import {
  ArrowRight,
  Github,
  Linkedin,
  Download,
  Code2,
  Sparkles,
  ChevronDown,
  FileText,
  User,
  Box,
} from 'lucide-react';
import { profile } from '../config/profile';

const Hero3DElement = lazy(() => import('./Hero3DElement'));

function Hero3DFallback() {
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
        <p><span className="text-[#b54d60]">const</span> <span className="text-[#e6c687]">stack</span> = [&apos;C&apos;, &apos;Python&apos;, &apos;SQL&apos;];</p>
        <p><span className="text-[#b54d60]">const</span> <span className="text-[#e6c687]">focus</span> = &apos;DSA &amp; Web Dev&apos;;</p>
      </div>
    </div>
  );
}

function TechnicalAvatar({ photoUrl, name, initials, shortHandle }) {
  return (
    <div className="relative flex items-center justify-center w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 mx-auto select-none">
      {/* Ambient oxblood & champagne glow */}
      <div
        className="absolute inset-3 rounded-full blur-2xl opacity-45 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(184, 41, 64, 0.6) 0%, rgba(230, 198, 135, 0.22) 60%, transparent 75%)',
        }}
      />

      {/* Outer rotating technical HUD SVG ring */}
      <svg
        viewBox="0 0 240 240"
        className="animate-spin-slow absolute inset-0 w-full h-full pointer-events-none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="120"
          cy="120"
          r="114"
          stroke="#5c202c"
          strokeOpacity="0.65"
          strokeWidth="1"
          strokeDasharray="3 6"
        />
        <path
          d="M 120 6 A 114 114 0 0 1 208 48"
          stroke="#e6c687"
          strokeOpacity="0.85"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M 120 234 A 114 114 0 0 1 32 192"
          stroke="#b82940"
          strokeOpacity="0.95"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <line x1="120" y1="2" x2="120" y2="12" stroke="#e6c687" strokeWidth="1.5" />
        <line x1="120" y1="228" x2="120" y2="238" stroke="#e6c687" strokeWidth="1.5" />
        <line x1="2" y1="120" x2="12" y2="120" stroke="#b82940" strokeWidth="1.5" />
        <line x1="228" y1="120" x2="238" y2="120" stroke="#b82940" strokeWidth="1.5" />
      </svg>

      {/* Inner counter-rotating reticle ring */}
      <svg
        viewBox="0 0 240 240"
        className="animate-spin-reverse absolute inset-2.5 w-[calc(100%-1.25rem)] h-[calc(100%-1.25rem)] pointer-events-none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="120"
          cy="120"
          r="102"
          stroke="#b54d60"
          strokeOpacity="0.48"
          strokeWidth="1"
          strokeDasharray="10 8 2 8"
        />
      </svg>

      {/* Circular Portrait Frame */}
      <div className="relative w-44 h-44 sm:w-52 sm:h-52 lg:w-56 lg:h-56 rounded-full overflow-hidden border-2 border-[#b54d60]/85 bg-[#13090c] shadow-[0_0_40px_-6px_rgba(184,41,64,0.65)] group">
        {photoUrl ? (
          <img
            src={photoUrl}
            alt={name}
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-[#180b0f] font-display text-2xl font-medium text-[#e6c687]">
            {initials}
          </div>
        )}
        <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-[#e6c687]/25 bg-gradient-to-t from-[#090506]/45 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Top-right live node indicator */}
      <div className="absolute top-4 right-4 sm:top-5 sm:right-5 px-2.5 py-0.5 rounded-full bg-[#090506]/90 border border-[#5c202c] font-mono text-[10px] text-[#e6c687] flex items-center gap-1.5 shadow-lg">
        <span className="w-1.5 h-1.5 rounded-full bg-[#e6c687] animate-pulse" />
        <span>DEV</span>
      </div>

      {/* Bottom terminal badge */}
      <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-[#0c0507]/95 backdrop-blur-md border border-[#5c202c] shadow-[0_8px_20px_rgba(0,0,0,0.75)] flex items-center gap-1.5 whitespace-nowrap">
        <span className="font-mono text-xs text-[#e6c687]">~/{shortHandle}</span>
        <span className="text-[#5c202c] font-mono text-xs">|</span>
        <span className="font-mono text-xs text-[#f5efe6] flex items-center gap-1">
          <span>online</span>
          <span className="inline-block w-1.5 h-3 bg-[#e6c687] animate-caret" />
        </span>
      </div>
    </div>
  );
}

export default function Hero() {
  const phrases = profile.identityPhrases || [
    'Aspiring Software Developer',
    'C Programming Enthusiast',
    'Web Development Learner',
    'Technology Explorer',
  ];
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [rightMode, setRightMode] = useState('portrait'); // 'portrait' | 'workspace'

  useEffect(() => {
    const id = setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % phrases.length);
    }, 3200);
    return () => clearInterval(id);
  }, [phrases.length]);

  const githubUrl = profile.githubUsername
    ? `https://github.com/${profile.githubUsername}`
    : '';
  const linkedinUrl = (profile.links.linkedin || '').trim();
  const resumeUrl = (profile.links.resume || '').trim();

  return (
    <section
      id="home"
      className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 overflow-hidden border-b border-[#281017]"
    >
      {/* Architectural grid + subtle ambient burgundy lighting */}
      <div className="absolute inset-0 grid-field opacity-80 pointer-events-none" />
      <div
        className="animate-orb absolute -top-36 left-1/2 -translate-x-1/2 w-[860px] h-[500px] rounded-full blur-[130px] opacity-38 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, #a82439 0%, #4b0d17 48%, transparent 75%)',
        }}
      />
      <div
        className="animate-orb-reverse absolute top-24 right-[8%] w-72 h-72 rounded-full blur-[110px] opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #e6c687 0%, transparent 70%)' }}
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-6 grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-8 sm:gap-10 lg:gap-14 items-center">
        {/* Left Column — Balanced Editorial Typography & Actions */}
        <div className="min-w-0">
          <div
            style={{ animationDelay: '40ms' }}
            className="animate-hero inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#150a0d]/90 border border-[#3d1822] mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-[#e6c687] animate-pulse-ring" />
            <span className="font-body text-xs font-medium tracking-wide text-[#c2b3ab]">
              {profile.statusPill}
            </span>
          </div>

          <h1
            style={{ animationDelay: '120ms' }}
            className="animate-hero font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.028em] text-[#f5efe6] leading-[1.08]"
          >
            {profile.name}
          </h1>

          <p
            style={{ animationDelay: '180ms' }}
            className="animate-hero mt-2.5 font-display text-lg sm:text-xl lg:text-[1.35rem] font-medium tracking-[-0.015em]"
          >
            <span className="animate-shimmer-text bg-gradient-to-r from-[#e6c687] via-[#f5efe6] to-[#b54d60] bg-clip-text text-transparent">
              {profile.role}
            </span>
          </p>

          {/* Smooth Text-Reveal Rotating Identity */}
          <div
            style={{ animationDelay: '230ms' }}
            className="animate-hero mt-3 flex items-center gap-2.5 min-h-[1.85rem]"
          >
            <Sparkles className="w-4 h-4 text-[#e6c687] shrink-0" />
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#86716f]">
              Identity
            </span>
            <span className="text-[#5c202c]">·</span>
            <span
              key={phraseIdx}
              className="animate-identity-reveal font-display text-[15px] sm:text-[17px] font-medium text-[#e6c687]"
            >
              {phrases[phraseIdx]}
            </span>
          </div>

          {/* Cinematic Intro Quote + Comfortable Body Copy */}
          <p
            style={{ animationDelay: '280ms' }}
            className="animate-hero mt-3.5 font-body text-base sm:text-[17px] font-medium text-[#f5efe6]/95 max-w-xl leading-[1.55]"
          >
            {profile.heroIntro}
          </p>

          <p
            style={{ animationDelay: '330ms' }}
            className="animate-hero mt-2.5 font-body text-[15px] sm:text-base leading-[1.72] text-[#c2b3ab] max-w-xl"
          >
            {profile.bio}
          </p>

          {/* Prominent CTA Buttons + Social Links */}
          <div
            style={{ animationDelay: '400ms' }}
            className="animate-hero mt-6 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-body text-sm font-medium btn-oxblood"
            >
              <span>Explore My Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            {resumeUrl ? (
              <a
                href={resumeUrl}
                download
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-body text-sm font-medium btn-secondary"
              >
                <Download className="w-4 h-4 text-[#e6c687]" />
                <span>Download Resume</span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                title="Resume PDF not yet attached — add links.resume in src/config/profile.js"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-body text-sm font-medium bg-[#14090c]/70 border border-[#2e121a] text-[#86716f] cursor-not-allowed"
              >
                <FileText className="w-4 h-4 text-[#86716f]" />
                <span>Resume (Coming Soon)</span>
              </button>
            )}

            {/* Configured GitHub & LinkedIn links */}
            <div className="flex items-center gap-2">
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  title={`GitHub (@${profile.githubUsername})`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl btn-secondary font-body text-sm font-medium"
                >
                  <Github className="w-4 h-4 text-[#e6c687]" />
                  <span className="hidden md:inline">GitHub</span>
                </a>
              )}
              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn Profile"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl btn-secondary font-body text-sm font-medium"
                >
                  <Linkedin className="w-4 h-4 text-[#e6c687]" />
                  <span className="hidden md:inline">LinkedIn</span>
                </a>
              )}
            </div>
          </div>

          {/* Focus Strip */}
          <div
            style={{ animationDelay: '480ms' }}
            className="animate-hero mt-7 pt-5 border-t border-[#281017] flex flex-wrap items-center gap-x-4 gap-y-2 font-body text-xs sm:text-[13px] text-[#86716f]"
          >
            <span className="inline-flex items-center gap-2">
              <Code2 className="w-3.5 h-3.5 text-[#b54d60]" />
              <span>
                Working on <strong className="text-[#f5efe6] font-medium">Python &amp; C</strong>
              </span>
            </span>
            <span>·</span>
            <span>
              Knows <strong className="text-[#e6c687] font-medium">SQL &amp; Web Dev</strong>
            </span>
            <span>·</span>
            <span>
              Starting <strong className="text-[#f5efe6] font-medium">LeetCode · Codeforces · DSA</strong>
            </span>
          </div>
        </div>

        {/* Right Column — Unified Toggle (Portrait HUD ↔ 3D Workspace) */}
        <div
          style={{ animationDelay: '220ms' }}
          className="animate-hero order-first sm:order-last self-center flex flex-col items-center gap-4 sm:w-[310px] lg:w-[336px]"
        >
          {/* Compact View Switcher */}
          <div
            className="inline-flex items-center p-1 rounded-full bg-[#14090c]/90 border border-[#3d1822] shadow-lg"
            role="tablist"
            aria-label="Hero showcase view"
          >
            <button
              type="button"
              role="tab"
              aria-selected={rightMode === 'portrait'}
              onClick={() => setRightMode('portrait')}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-body text-xs font-medium transition-all cursor-pointer ${
                rightMode === 'portrait'
                  ? 'bg-gradient-to-r from-[#8f1d2f] to-[#681220] text-[#f5efe6] shadow-sm'
                  : 'text-[#c2b3ab] hover:text-[#e6c687]'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Portrait</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={rightMode === 'workspace'}
              onClick={() => setRightMode('workspace')}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-body text-xs font-medium transition-all cursor-pointer ${
                rightMode === 'workspace'
                  ? 'bg-gradient-to-r from-[#8f1d2f] to-[#681220] text-[#f5efe6] shadow-sm'
                  : 'text-[#c2b3ab] hover:text-[#e6c687]'
              }`}
            >
              <Box className="w-3.5 h-3.5" />
              <span>3D Workspace</span>
            </button>
          </div>

          <div className="w-full min-h-[260px] sm:min-h-[296px] flex items-center justify-center">
            {rightMode === 'portrait' ? (
              <div className="animate-float w-full">
                <TechnicalAvatar
                  photoUrl={profile.photoUrl}
                  name={`${profile.name} — ${profile.role}`}
                  initials={profile.initials}
                  shortHandle={profile.shortHandle}
                />
              </div>
            ) : (
              <div className="w-full animate-terminal-line">
                <Suspense fallback={<Hero3DFallback />}>
                  <Hero3DElement />
                </Suspense>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Subtle Scroll-Down Indicator */}
      <div className="relative mt-8 sm:mt-10 flex justify-center">
        <a
          href="#about"
          className="animate-scroll-cue inline-flex flex-col items-center gap-1 font-body text-xs font-medium tracking-wider uppercase text-[#86716f] hover:text-[#e6c687] transition-colors"
          aria-label="Scroll to About section"
        >
          <span>Scroll</span>
          <ChevronDown className="w-4 h-4 text-[#e6c687]" />
        </a>
      </div>
    </section>
  );
}
