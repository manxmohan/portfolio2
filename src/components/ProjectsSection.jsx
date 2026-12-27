import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Terminal,
  Sparkles,
  CheckCircle2,
  BookOpen,
  HeartPulse,
  Code2,
} from 'lucide-react';
import { profile } from '../config/profile';
import SectionHeader from './SectionHeader';

function resolveGithubUrl(project) {
  if (project.githubUrl) return project.githubUrl;
  if (!profile.githubUsername) return '';
  if (project.repoSlug) {
    return `https://github.com/${profile.githubUsername}/${project.repoSlug}`;
  }
  return `https://github.com/${profile.githubUsername}`;
}

function CardThumbnail({ project }) {
  if (project.thumbnail) {
    return (
      <div className="relative h-48 sm:h-52 rounded-xl overflow-hidden border border-[#3d1822] bg-[#080305] mb-5 group/img">
        <img
          src={project.thumbnail}
          alt={`${project.title} preview`}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/img:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090506]/70 via-transparent to-transparent pointer-events-none" />
      </div>
    );
  }

  if (project.id === 'c-programming') {
    return (
      <div className="relative h-44 rounded-xl overflow-hidden border border-[#3d1822] bg-gradient-to-br from-[#160a0e] to-[#080305] p-4 mb-5 flex flex-col justify-between font-mono text-xs">
        <div className="flex items-center justify-between text-[11px] text-[#86716f] pb-2 border-b border-[#281017]">
          <span className="text-[#e6c687]">c-practice / exercises.c</span>
          <span>GCC · Ongoing</span>
        </div>
        <div className="space-y-1 text-[#c2b3ab]">
          <p><span className="text-[#b54d60]">int</span> <span className="text-[#e6c687]">gcd</span>(int a, int b) &#123;</p>
          <p className="pl-3">return b == 0 ? a : gcd(b, a % b);</p>
          <p>&#125;</p>
        </div>
        <div className="flex items-center gap-2 font-body text-[11px] font-medium text-[#86716f]">
          <span className="px-2 py-0.5 rounded bg-[#1e0e13] border border-[#3d1822] text-[#e6c687]">Numbers</span>
          <span className="px-2 py-0.5 rounded bg-[#1e0e13] border border-[#3d1822] text-[#f5efe6]">Loops</span>
          <span className="px-2 py-0.5 rounded bg-[#1e0e13] border border-[#3d1822] text-[#c2b3ab]">Recursion</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-44 rounded-xl overflow-hidden border border-[#3d1822] bg-gradient-to-br from-[#160a0e] to-[#080305] p-4 mb-5 flex flex-col justify-between">
      <div className="flex items-center justify-between font-mono text-[11px] text-[#86716f] pb-2 border-b border-[#281017]">
        <span className="text-[#e6c687]">{project.id}.workspace</span>
        <span>{project.status}</span>
      </div>
      <div className="flex items-center gap-3 my-auto">
        <span className="w-11 h-11 rounded-xl bg-[#1f0e13] border border-[#52111c] flex items-center justify-center text-[#e6c687]">
          <Code2 className="w-5 h-5" />
        </span>
        <div>
          <p className="font-display text-sm font-medium text-[#f5efe6]">{project.title}</p>
          <p className="font-body text-xs text-[#c2b3ab]">{project.tagline}</p>
        </div>
      </div>
      <div className="font-body text-xs text-[#86716f]">
        Click View Case Study for details
      </div>
    </div>
  );
}

export default function ProjectsSection({ onSelectProject }) {
  const featuredProject = profile.projects.items.find((p) => p.featured);
  const secondaryProjects = profile.projects.items.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-28 border-b border-[#281017] overflow-hidden"
    >
      {/* Prominent oxblood ambient glow behind Projects */}
      <div
        className="animate-orb absolute top-12 left-1/2 -translate-x-1/2 w-[840px] h-[400px] rounded-full blur-[135px] opacity-25 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, #a32237 0%, transparent 72%)' }}
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-6">
        <SectionHeader
          eyebrow="MY PROJECTS"
          title="Featured Work & Case Studies"
          subtitle={profile.projects.subtitle}
        />

        {/* Flagship Featured Card — LifeLink SOS */}
        {featuredProject && (() => {
          const githubUrl = resolveGithubUrl(featuredProject);
          return (
            <article className="reveal card-surface relative rounded-2xl p-6 sm:p-8 lg:p-10 mb-8 border-[#5c202c] shadow-[0_24px_70px_-24px_rgba(163,34,55,0.5)] hover:-translate-y-1">
              <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#e6c687]/70 to-transparent" />

              <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="w-9 h-9 rounded-xl bg-[#8f1d2f]/25 border border-[#b82940]/50 flex items-center justify-center text-[#b82940]">
                      <HeartPulse className="w-5 h-5" />
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8f1d2f]/25 border border-[#b82940]/50 font-body text-xs font-medium text-[#e6c687]">
                      <Sparkles className="w-3 h-3" />
                      {featuredProject.status}
                    </span>
                    <span className="font-body text-xs font-medium text-[#c2b3ab]">
                      {featuredProject.tagline}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-[2rem] font-medium text-[#f5efe6] tracking-[-0.02em]">
                    {featuredProject.title}
                  </h3>

                  <p className="mt-4 font-body text-[15px] sm:text-base leading-[1.7] text-[#c2b3ab]">
                    {featuredProject.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {featuredProject.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 font-body text-sm text-[#f5efe6]/90 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#e6c687] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Stack Pills */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {featuredProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-[#12070a] border border-[#3d1822] font-body text-xs font-medium text-[#e6c687]/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-7 pt-6 border-t border-[#281017] flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProject?.(featuredProject)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-body text-xs sm:text-sm font-medium btn-oxblood cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>View Case Study</span>
                    </button>

                    {featuredProject.liveUrl && (
                      <a
                        href={featuredProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-body text-xs sm:text-sm font-medium btn-secondary"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#e6c687]" />
                      </a>
                    )}

                    {githubUrl && (
                      <a
                        href={githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-body text-xs sm:text-sm font-medium btn-secondary"
                      >
                        <Github className="w-4 h-4 text-[#e6c687]" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Right Column — Large Actual Screenshot */}
                <button
                  type="button"
                  onClick={() => onSelectProject?.(featuredProject)}
                  className="group/shot relative rounded-xl overflow-hidden border border-[#4a1a26] bg-[#090406] text-left cursor-pointer shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)]"
                  aria-label={`Open ${featuredProject.title} Case Study`}
                >
                  {featuredProject.thumbnail ? (
                    <img
                      src={featuredProject.thumbnail}
                      alt={`${featuredProject.title} live website screenshot`}
                      className="w-full h-64 sm:h-72 object-cover object-top transition-transform duration-500 group-hover/shot:scale-[1.03]"
                    />
                  ) : null}
                  <div className="px-4 py-3 bg-[#14090c] border-t border-[#281017] flex items-center justify-between font-body text-xs font-medium">
                    <span className="text-[#c2b3ab]">Live Deployment Screenshot</span>
                    <span className="inline-flex items-center gap-1 text-[#e6c687] group-hover/shot:translate-x-0.5 transition-transform">
                      Case Study <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              </div>
            </article>
          );
        })()}

        {/* Secondary Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {secondaryProjects.map((project, index) => {
            const githubUrl = resolveGithubUrl(project);
            return (
              <article
                key={project.id}
                style={{ transitionDelay: `${(index + 1) * 85}ms` }}
                className="reveal card-surface rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-1.5"
              >
                <div>
                  <CardThumbnail project={project} />

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <span className="inline-flex items-center gap-1.5 font-body text-xs font-medium text-[#b54d60]">
                      <Terminal className="w-3.5 h-3.5 text-[#e6c687]" />
                      <span>{project.tagline}</span>
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#1d0d12] border border-[#5c202c] font-body text-[11px] font-medium text-[#e6c687] shrink-0">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-medium text-[#f5efe6]">
                    {project.title}
                  </h3>

                  <p className="mt-3 font-body text-[14px] sm:text-[15px] leading-[1.68] text-[#c2b3ab]">
                    {project.description}
                  </p>

                  {project.highlights && (
                    <ul className="mt-4 space-y-1.5">
                      {project.highlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-2 font-body text-xs sm:text-[13px] text-[#c2b3ab] leading-relaxed">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#b82940] shrink-0" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-[#0e0608] border border-[#281017] font-body text-xs font-medium text-[#c2b3ab]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#281017] flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectProject?.(project)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-body text-xs font-medium btn-oxblood cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>View Case Study</span>
                    </button>

                    {githubUrl && (
                      <a
                        href={githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl font-body text-xs font-medium btn-secondary"
                      >
                        <Github className="w-3.5 h-3.5 text-[#e6c687]" />
                        <span>GitHub</span>
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl font-body text-xs font-medium btn-secondary"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3 h-3 text-[#e6c687]" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
