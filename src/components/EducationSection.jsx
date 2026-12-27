import { GraduationCap, BookOpen } from 'lucide-react';
import { profile } from '../config/profile';
import SectionHeader from './SectionHeader';

export default function EducationSection() {
  return (
    <section id="education" className="py-24 sm:py-28 border-b border-[#281017] bg-[#0c0608]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <SectionHeader
          eyebrow="EDUCATION"
          title="Academic Background"
          subtitle={profile.education.subtitle}
        />

        <div className="space-y-6">
          {profile.education.entries.map((entry, idx) => (
            <div
              key={entry.degree + idx}
              className="reveal card-surface rounded-2xl p-6 sm:p-8"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-[#281017]">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8f1d2f]/30 to-[#1a0b10] border border-[#5c202c] flex items-center justify-center text-[#e6c687] shrink-0">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-medium text-[#f5efe6]">
                      {entry.degree}
                    </h3>
                    <p className="mt-1 font-body text-sm sm:text-base text-[#b54d60] font-medium">
                      {entry.institution}
                    </p>
                    <p className="mt-0.5 font-body text-xs text-[#86716f]">
                      {entry.location}
                    </p>
                  </div>
                </div>

                <span className="self-start px-3.5 py-1.5 rounded-full bg-[#1a0b10] border border-[#3d1822] font-body text-xs font-medium text-[#e6c687]">
                  {entry.period}
                </span>
              </div>

              <p className="mt-5 font-body text-[15px] sm:text-base leading-[1.7] text-[#c2b3ab]">
                {entry.summary}
              </p>

              <div className="mt-6">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#86716f] mb-3">
                  <BookOpen className="w-3.5 h-3.5 text-[#e6c687]" />
                  <span>Key Coursework &amp; Focus</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {entry.coursework.map((course) => (
                    <span
                      key={course}
                      className="px-3 py-1.5 rounded-lg bg-[#12070a] border border-[#281017] font-body text-xs font-medium text-[#f5efe6]/90"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
