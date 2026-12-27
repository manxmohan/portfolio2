import { Cpu, Layers, Compass } from 'lucide-react';
import { profile } from '../config/profile';
import SectionHeader from './SectionHeader';

const ICONS = {
  cpu: Cpu,
  layers: Layers,
  compass: Compass,
};

export default function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-28 border-b border-[#281017]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <SectionHeader
          eyebrow="ABOUT ME"
          title={profile.about.heading}
          subtitle={profile.about.lead}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {profile.about.pillars.map((pillar, index) => {
            const Icon = ICONS[pillar.icon] || Cpu;
            return (
              <div
                key={pillar.title}
                style={{ transitionDelay: `${index * 80}ms` }}
                className="reveal card-surface rounded-2xl p-6 sm:p-7 hover:-translate-y-1"
              >
                <div className="w-11 h-11 rounded-xl bg-[#1f0e13] border border-[#52111c] flex items-center justify-center text-[#e6c687] mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-medium text-[#f5efe6]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 font-body text-[15px] leading-[1.7] text-[#c2b3ab]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
