import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ExternalLink,
  Github,
  CheckCircle2,
  Lightbulb,
  Wrench,
  AlertTriangle,
  BookOpen,
  Code2,
  X,
  HeartPulse,
  Terminal,
} from 'lucide-react';

function LifeLinkLogo() {
  return (
    <div className="w-11 h-11 rounded-xl bg-[#8f1d2f]/30 border border-[#b82940]/60 flex items-center justify-center text-[#e6c687] shrink-0">
      <HeartPulse className="w-6 h-6 text-[#b82940]" />
    </div>
  );
}

export default function ProjectCaseStudyModal({ project, onClose }) {
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [activeSnippetIdx, setActiveSnippetIdx] = useState(0);

  useEffect(() => {
    setActiveImgIdx(0);
    setActiveSnippetIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const cs = project.caseStudy || {};
  const screenshots = project.screenshots || [];
  const activeShot = screenshots[activeImgIdx];
  const snippets = cs.practiceTopics || [];
  const activeSnippet = snippets[activeSnippetIdx];

  return (
    <div
      className="animate-palette-backdrop fixed inset-0 z-[85] overflow-y-auto bg-[#060203]/88 backdrop-blur-lg p-3 sm:p-6 lg:p-10"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} Case Study`}
      onClick={onClose}
    >
      <div
        className="animate-palette-panel relative max-w-4xl mx-auto rounded-2xl border border-[#5c202c] bg-[#0e0608] shadow-[0_32px_90px_-15px_rgba(143,29,47,0.65)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Navigation Bar */}
        <div className="sticky top-0 z-20 px-4 sm:px-7 py-4 bg-[#14090c]/95 backdrop-blur-md border-b border-[#3d1822] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 font-body text-xs sm:text-sm font-medium text-[#e6c687] hover:text-[#f5efe6] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Projects</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="p-1.5 rounded-lg bg-[#1d0d12] border border-[#3d1822] text-[#c2b3ab] hover:text-[#f5efe6] hover:border-[#b54d60] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-8 lg:p-10 space-y-8">
          {/* Header with Logo, Title & Links */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 pb-6 border-b border-[#281017]">
            <div className="flex items-start gap-4">
              {project.id === 'lifelink-sos' ? (
                <LifeLinkLogo />
              ) : (
                <div className="w-11 h-11 rounded-xl bg-[#1f0e13] border border-[#52111c] flex items-center justify-center text-[#e6c687] shrink-0">
                  <Terminal className="w-5 h-5" />
                </div>
              )}
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#8f1d2f]/25 border border-[#b82940]/50 font-body text-xs font-medium text-[#e6c687]">
                    {project.status}
                  </span>
                  <span className="font-body text-xs text-[#86716f]">
                    {project.tagline}
                  </span>
                </div>
                <h2 className="mt-2 font-display text-2xl sm:text-[2rem] font-medium text-[#f5efe6] tracking-[-0.02em]">
                  {project.title}
                </h2>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-body text-xs sm:text-sm font-medium btn-oxblood"
                >
                  <span>Live Website</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-body text-xs sm:text-sm font-medium btn-secondary"
                >
                  <Github className="w-4 h-4 text-[#e6c687]" />
                  <span>GitHub Repo</span>
                </a>
              )}
            </div>
          </div>

          {/* Screenshot Gallery */}
          {screenshots.length > 0 && activeShot && (
            <div className="space-y-3">
              <div className="rounded-xl overflow-hidden border border-[#3d1822] bg-[#080305]">
                <img
                  src={activeShot.src}
                  alt={activeShot.caption}
                  className="w-full max-h-[420px] object-cover object-top"
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="font-body text-xs sm:text-[13px] text-[#c2b3ab] min-w-0">
                  {activeShot.caption}
                </p>
                {screenshots.length > 1 && (
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {screenshots.map((shot, idx) => (
                      <button
                        key={shot.src}
                        type="button"
                        onClick={() => setActiveImgIdx(idx)}
                        className={`px-3 py-1.5 rounded-lg font-body text-xs font-medium border transition-colors shrink-0 cursor-pointer ${
                          idx === activeImgIdx
                            ? 'bg-[#8f1d2f]/35 border-[#e6c687]/70 text-[#e6c687]'
                            : 'bg-[#150a0d] border-[#281017] text-[#c2b3ab] hover:border-[#5c202c]'
                        }`}
                      >
                        {shot.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Overview */}
          <div className="space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#e6c687]">
              Project Overview
            </h3>
            <p className="font-body text-[15px] sm:text-base leading-[1.72] text-[#f5efe6]/90">
              {cs.overview || project.description}
            </p>
            {cs.disclaimer && (
              <div className="rounded-xl px-4 py-3 bg-[#190b10] border border-[#5c202c] font-body text-xs sm:text-[13px] text-[#e6c687]/95">
                {cs.disclaimer}
              </div>
            )}
          </div>

          {/* Problem & Solution Grid */}
          {(cs.problem || cs.solution) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {cs.problem && (
                <div className="rounded-xl p-5 bg-[#150a0d]/85 border border-[#3d1822]">
                  <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#e6c687] mb-2.5">
                    <AlertTriangle className="w-4 h-4 text-[#b82940]" />
                    <span>PROBLEM STATEMENT</span>
                  </div>
                  <p className="font-body text-sm leading-[1.7] text-[#c2b3ab]">
                    {cs.problem}
                  </p>
                </div>
              )}
              {cs.solution && (
                <div className="rounded-xl p-5 bg-[#150a0d]/85 border border-[#3d1822]">
                  <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#e6c687] mb-2.5">
                    <Lightbulb className="w-4 h-4 text-[#e6c687]" />
                    <span>PROPOSED SOLUTION</span>
                  </div>
                  <p className="font-body text-sm leading-[1.7] text-[#c2b3ab]">
                    {cs.solution}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* C Programming Practice Topics & Logic Examples */}
          {snippets.length > 0 && activeSnippet && (
            <div className="rounded-xl border border-[#3d1822] bg-[#0a0406] overflow-hidden">
              <div className="px-4 py-3 bg-[#150a0d] border-b border-[#281017] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-xs text-[#e6c687]">
                  <Code2 className="w-4 h-4" />
                  <span>C Practice Topics &amp; Examples</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {snippets.map((topic, idx) => (
                    <button
                      key={topic.title}
                      type="button"
                      onClick={() => setActiveSnippetIdx(idx)}
                      className={`px-2.5 py-1 rounded-md font-body text-xs font-medium border transition-colors cursor-pointer ${
                        idx === activeSnippetIdx
                          ? 'bg-[#8f1d2f]/40 border-[#e6c687]/70 text-[#e6c687]'
                          : 'bg-[#12070a] border-[#281017] text-[#c2b3ab] hover:border-[#5c202c]'
                      }`}
                    >
                      {topic.category}
                    </button>
                  ))}
                </div>
              </div>
              <div className="p-4 sm:p-5 space-y-3">
                <div>
                  <h4 className="font-display text-base font-medium text-[#f5efe6]">
                    {activeSnippet.title}
                  </h4>
                  <p className="mt-1 font-body text-xs sm:text-sm text-[#c2b3ab]">
                    {activeSnippet.summary}
                  </p>
                </div>
                <pre className="p-4 rounded-lg bg-[#070304] border border-[#281017] overflow-x-auto font-mono text-xs text-[#f5efe6] leading-relaxed">
                  <code>{activeSnippet.code}</code>
                </pre>
              </div>
            </div>
          )}

          {/* Main Features & Technologies */}
          <div className="grid grid-cols-1 md:grid-cols-[1.3fr_0.7fr] gap-6">
            {cs.features && cs.features.length > 0 && (
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#e6c687] mb-3">
                  Main Features
                </h3>
                <ul className="space-y-2.5">
                  {cs.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 font-body text-sm leading-relaxed text-[#c2b3ab]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#e6c687] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#e6c687] mb-3">
                Technologies Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg bg-[#150a0d] border border-[#3d1822] font-body text-xs font-medium text-[#f5efe6]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Contribution, Challenges & Learnings */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
            {cs.contribution && (
              <div className="rounded-xl p-5 bg-[#12070a] border border-[#281017]">
                <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[#e6c687] mb-2">
                  <Wrench className="w-3.5 h-3.5" />
                  <span>MY CONTRIBUTION</span>
                </div>
                <p className="font-body text-xs sm:text-[13px] leading-[1.7] text-[#c2b3ab]">
                  {cs.contribution}
                </p>
              </div>
            )}
            {cs.challenges && (
              <div className="rounded-xl p-5 bg-[#12070a] border border-[#281017]">
                <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[#e6c687] mb-2">
                  <AlertTriangle className="w-3.5 h-3.5 text-[#b82940]" />
                  <span>CHALLENGES</span>
                </div>
                <p className="font-body text-xs sm:text-[13px] leading-[1.7] text-[#c2b3ab]">
                  {cs.challenges}
                </p>
              </div>
            )}
            {cs.learned && (
              <div className="rounded-xl p-5 bg-[#12070a] border border-[#281017]">
                <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[#e6c687] mb-2">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>WHAT I LEARNED</span>
                </div>
                <p className="font-body text-xs sm:text-[13px] leading-[1.7] text-[#c2b3ab]">
                  {cs.learned}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
