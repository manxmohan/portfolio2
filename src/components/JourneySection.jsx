import { profile } from '../config/profile';
import SectionHeader from './SectionHeader';

const STATUS_STYLE = {
  Completed: 'bg-[#2a1f10]/70 border-[#735e36]/70 text-[#e6c687]',
  Active: 'bg-[#8f1d2f]/30 border-[#b82940]/65 text-[#f5efe6]',
  Starting: 'bg-[#361119]/80 border-[#b54d60]/55 text-[#f5efe6]',
  Upcoming: 'bg-[#1a0b10] border-[#3d1822] text-[#c2b3ab]',
};

export default function JourneySection() {
  return (
    <section id="journey" className="relative py-24 sm:py-28 border-b border-[#281017]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <SectionHeader
          eyebrow="MY LEARNING JOURNEY"
          title="Step-by-Step Progression"
          subtitle={profile.journey.subtitle}
        />

        <div className="relative pl-6 sm:pl-8 space-y-6 before:content-[''] before:absolute before:left-[9px] sm:before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-[#e6c687] before:via-[#b82940] before:to-[#281017]">
          {profile.journey.milestones.map((step, index) => {
            const isHighlighted = step.status === 'Active' || step.status === 'Starting';
            return (
              <div
                key={step.phase}
                style={{ transitionDelay: `${index * 85}ms` }}
                className="reveal relative"
              >
                {/* Timeline dot */}
                <span
                  className={`absolute -left-6 sm:-left-8 top-6 w-5 h-5 rounded-full border-2 flex items-center justify-center bg-[#090506] ${
                    isHighlighted
                      ? 'border-[#e6c687] animate-pulse-ring'
                      : step.status === 'Completed'
                        ? 'border-[#e6c687]/70'
                        : 'border-[#5c202c]'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      step.status === 'Active'
                        ? 'bg-[#b82940]'
                        : step.status === 'Starting' || step.status === 'Completed'
                          ? 'bg-[#e6c687]'
                          : 'bg-[#5c202c]'
                    }`}
                  />
                </span>

                <div className="card-surface rounded-2xl p-6 sm:p-7 hover:-translate-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                    <span className="font-mono text-xs text-[#e6c687]">
                      {step.phase}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full border font-body text-[11px] font-medium ${
                        STATUS_STYLE[step.status] || STATUS_STYLE.Upcoming
                      }`}
                    >
                      {step.status}
                    </span>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-medium text-[#f5efe6]">
                    {step.title}
                  </h3>
                  <p className="mt-2 font-body text-[15px] sm:text-base leading-[1.7] text-[#c2b3ab]">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
