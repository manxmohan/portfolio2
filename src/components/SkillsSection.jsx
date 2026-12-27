import { ExternalLink, Code2 } from 'lucide-react';
import { profile } from '../config/profile';
import SectionHeader from './SectionHeader';

const LEVEL_STYLES = {
  comfortable: {
    label: 'Comfortable',
    dot: 'bg-[#e6c687] shadow-[0_0_8px_rgba(230,198,135,0.65)]',
    badge: 'bg-[#2a1f10]/70 border-[#735e36]/60 text-[#e6c687]',
  },
  working: {
    label: 'Working On',
    dot: 'bg-[#b82940] shadow-[0_0_8px_rgba(184,41,64,0.65)]',
    badge: 'bg-[#2b0d14]/85 border-[#6e2432] text-[#f5efe6]',
  },
  starting: {
    label: 'Just Starting',
    dot: 'bg-[#b54d60]',
    badge: 'bg-[#1a0b10] border-[#3d1822] text-[#c2b3ab]',
  },
};

export default function SkillsSection() {
  const codingPlatforms = profile.codingPlatforms || [];

  return (
    <section id="skills" className="relative py-24 sm:py-28 border-b border-[#281017] bg-[#0c0608]/90">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <SectionHeader
              eyebrow="SKILLS & TECHNOLOGIES"
              title="Current Toolkit & Active Focus"
              subtitle={profile.skills.subtitle}
            />
          </div>

          {/* Honest Proficiency Legend */}
          <div className="flex flex-wrap items-center gap-4 px-4 py-2.5 rounded-xl bg-[#150a0d] border border-[#3d1822] font-body text-xs font-medium shrink-0 self-start md:self-auto">
            {Object.entries(LEVEL_STYLES).map(([key, style]) => (
              <span key={key} className="inline-flex items-center gap-2 text-[#c2b3ab]">
                <span className={`w-2 h-2 rounded-full ${style.dot}`} />
                <span>{style.label}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {profile.skills.groups.map((group, groupIndex) => (
            <div
              key={group.category}
              style={{ transitionDelay: `${groupIndex * 75}ms` }}
              className="reveal card-surface rounded-2xl p-6 flex flex-col hover:-translate-y-1"
            >
              <h3 className="font-display text-sm font-medium tracking-[-0.01em] text-[#e6c687] pb-3.5 mb-4 border-b border-[#281017]">
                {group.category}
              </h3>

              <div className="space-y-3.5 flex-1">
                {group.items.map((skill) => {
                  const style = LEVEL_STYLES[skill.level] || LEVEL_STYLES.starting;
                  return (
                    <div
                      key={skill.name}
                      className="p-3 rounded-xl bg-[#0e0608]/85 border border-[#281017] hover:border-[#6e2432] transition-all duration-300 hover:translate-x-0.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-medium text-[#f5efe6]">
                          {skill.name}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border font-body text-[11px] font-medium shrink-0 ${style.badge}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                          {style.label}
                        </span>
                      </div>
                      <p className="mt-1.5 font-body text-xs text-[#86716f] leading-relaxed">
                        {skill.note}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* DSA & Competitive Coding Platforms Strip */}
        {codingPlatforms.length > 0 && (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {codingPlatforms.map((plat) => {
              const hasProfile = Boolean(plat.url);
              const CardTag = hasProfile ? 'a' : 'div';
              const linkProps = hasProfile
                ? { href: plat.url, target: '_blank', rel: 'noreferrer' }
                : {};
              return (
                <CardTag
                  key={plat.name}
                  {...linkProps}
                  className={`reveal card-surface rounded-2xl p-5 flex items-center justify-between gap-4 ${
                    hasProfile ? 'hover:-translate-y-1 cursor-pointer group' : ''
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-10 h-10 rounded-xl bg-[#1f0e13] border border-[#52111c] flex items-center justify-center text-[#e6c687] shrink-0">
                      <Code2 className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="font-display text-base font-medium text-[#f5efe6] group-hover:text-[#e6c687] transition-colors">
                          {plat.name}
                        </h4>
                        <span className="px-2 py-0.5 rounded-full bg-[#1a0b10] border border-[#3d1822] font-body text-[11px] font-medium text-[#e6c687]">
                          {plat.stage}
                        </span>
                      </div>
                      <p className="mt-1 font-body text-xs sm:text-[13px] text-[#c2b3ab]">
                        {plat.note}
                      </p>
                    </div>
                  </div>
                  {hasProfile && (
                    <ExternalLink className="w-4 h-4 text-[#86716f] group-hover:text-[#e6c687] shrink-0" />
                  )}
                </CardTag>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
