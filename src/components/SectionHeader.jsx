export default function SectionHeader({ eyebrow, title, subtitle, align = 'left' }) {
  const isCentered = align === 'center';

  return (
    <div className={`mb-12 ${isCentered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}`}>
      <div
        className={`flex items-center gap-3 mb-3.5 ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span className="h-px w-6 bg-gradient-to-r from-[#b82940] to-[#e6c687]" />
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#e6c687]/90">
          {eyebrow}
        </span>
        {isCentered && (
          <span className="h-px w-6 bg-gradient-to-l from-[#b82940] to-[#e6c687]" />
        )}
      </div>
      <h2 className="font-display text-2xl sm:text-[2.15rem] font-medium tracking-[-0.02em] leading-[1.2] text-[#f5efe6]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3.5 font-body text-[15px] sm:text-[17px] leading-[1.7] text-[#c2b3ab]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
