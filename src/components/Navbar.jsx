import { useState, useEffect } from 'react';
import { Menu, X, Terminal, Search } from 'lucide-react';
import { profile } from '../config/profile';

export default function Navbar({ onOpenPalette }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 140) {
        setActiveSection('#home');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = profile.navItems.map((item) => item.href.replace('#', ''));
    const targets = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (targets.length === 0 || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: [0.08, 0.25, 0.5] }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href) => {
    setActiveSection(href);
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'glass'
          : 'bg-[#090506]/65 backdrop-blur-md border-b border-[#281017]/60'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#home"
          onClick={() => handleNavClick('#home')}
          className="flex items-center gap-2.5 group shrink-0"
          aria-label="Manmohan Singh Home"
        >
          <span className="w-8 h-8 rounded-lg bg-[#180b0f] border border-[#3d1822] flex items-center justify-center text-[#e6c687] group-hover:border-[#b54d60] transition-colors">
            <Terminal className="w-4 h-4" />
          </span>
          <span className="font-display font-medium text-sm sm:text-[15px] tracking-[-0.015em] text-[#f5efe6] whitespace-nowrap">
            {profile.name}
          </span>
        </a>

        {/* Desktop navigation with Active Section Highlight */}
        <nav className="hidden lg:flex items-center gap-5" aria-label="Primary Navigation">
          {profile.navItems.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative font-body text-[13px] font-medium tracking-[-0.005em] transition-colors py-1.5 group whitespace-nowrap ${
                  isActive
                    ? 'text-[#f5efe6]'
                    : 'text-[#c2b3ab] hover:text-[#f5efe6]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 -bottom-0.5 h-[1.5px] bg-gradient-to-r from-[#b82940] to-[#e6c687] transition-all duration-300 ${
                    isActive ? 'w-full opacity-100' : 'w-0 opacity-80 group-hover:w-full'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Command Palette Trigger + Desktop CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette (Ctrl+K)"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#150a0d] border border-[#3d1822] hover:border-[#b54d60] font-mono text-[11px] text-[#c2b3ab] hover:text-[#e6c687] transition-colors whitespace-nowrap"
          >
            <Search className="w-3.5 h-3.5 text-[#e6c687]" />
            <span className="hidden sm:inline">Ctrl+K</span>
          </button>

          <a
            href="#contact"
            onClick={() => handleNavClick('#contact')}
            className="hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-lg font-body text-[13px] font-medium btn-oxblood whitespace-nowrap"
          >
            Get in touch
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg bg-[#150a0d] border border-[#3d1822] text-[#f5efe6] hover:border-[#b54d60] transition-colors"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="lg:hidden border-t border-[#3d1822] bg-[#0e0608]/95 backdrop-blur-xl px-6 py-5">
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {profile.navItems.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`font-body text-sm font-medium py-1.5 border-b border-[#281017]/80 last:border-b-0 transition-colors ${
                    isActive ? 'text-[#e6c687]' : 'text-[#c2b3ab] hover:text-[#e6c687]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => handleNavClick('#contact')}
              className="mt-2 inline-flex justify-center items-center px-4 py-2.5 rounded-lg font-body text-xs font-medium btn-oxblood"
            >
              Get in touch
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
