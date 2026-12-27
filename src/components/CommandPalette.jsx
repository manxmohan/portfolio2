import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  Home,
  User,
  Cpu,
  FolderGit2,
  GraduationCap,
  Compass,
  Terminal,
  Github,
  Mail,
  Linkedin,
  Instagram,
  Copy,
  Check,
  FileText,
  X,
  ArrowUpRight,
} from 'lucide-react';
import { profile } from '../config/profile';

export default function CommandPalette({ isOpen, onClose, onOpenProject }) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef(null);

  const resumeUrl = (profile.links.resume || '').trim();
  const githubUrl = profile.githubUsername
    ? `https://github.com/${profile.githubUsername}`
    : '';
  const linkedinUrl = (profile.links.linkedin || '').trim();
  const instagramUrl = (profile.links.instagram || '').trim();
  const email = (profile.links.email || '').trim();

  const items = useMemo(() => {
    const navActions = [
      { id: 'nav-home', group: 'Navigation', label: 'Home', hint: 'Hero & 3D developer workspace', icon: Home, href: '#home' },
      { id: 'nav-about', group: 'Navigation', label: 'About Me', hint: 'About Manmohan Singh', icon: User, href: '#about' },
      { id: 'nav-skills', group: 'Navigation', label: 'Skills', hint: 'Python, C, SQL, Web Dev & DSA', icon: Cpu, href: '#skills' },
      { id: 'nav-projects', group: 'Navigation', label: 'Projects', hint: 'Featured builds & case studies', icon: FolderGit2, href: '#projects' },
      { id: 'nav-education', group: 'Navigation', label: 'Education', hint: 'Graphic Era (Deemed to be University)', icon: GraduationCap, href: '#education' },
      { id: 'nav-journey', group: 'Navigation', label: 'Learning Journey', hint: 'Semester 1 to Next Horizon', icon: Compass, href: '#journey' },
      { id: 'nav-terminal', group: 'Navigation', label: 'Interactive Terminal', hint: 'Explore via command line', icon: Terminal, href: '#terminal' },
      { id: 'nav-github', group: 'Navigation', label: 'GitHub', hint: 'Live repos, languages & contribution graph', icon: Github, href: '#github' },
      { id: 'nav-contact', group: 'Navigation', label: 'Contact', hint: 'Email & social links', icon: Mail, href: '#contact' },
    ];

    const projectItems = profile.projects.items.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects · Case Study',
      label: p.title,
      hint: `${p.status} · ${p.stack.join(', ')}`,
      icon: FolderGit2,
      project: p,
    }));

    const quickActions = [
      ...(githubUrl
        ? [
            {
              id: 'act-github',
              group: 'Quick Actions',
              label: `Open GitHub (@${profile.githubUsername})`,
              hint: githubUrl,
              icon: Github,
              externalHref: githubUrl,
            },
          ]
        : []),
      ...(linkedinUrl
        ? [
            {
              id: 'act-linkedin',
              group: 'Quick Actions',
              label: 'Open LinkedIn Profile',
              hint: 'Manmohan Singh · Graphic Era',
              icon: Linkedin,
              externalHref: linkedinUrl,
            },
          ]
        : []),
      ...(instagramUrl
        ? [
            {
              id: 'act-instagram',
              group: 'Quick Actions',
              label: `Open Instagram (${profile.links.instagramHandle || '@manxmohan'})`,
              hint: instagramUrl,
              icon: Instagram,
              externalHref: instagramUrl,
            },
          ]
        : []),
      ...(email
        ? [
            {
              id: 'act-email-copy',
              group: 'Quick Actions',
              label: copiedEmail ? 'Email Copied!' : `Copy Email (${email})`,
              hint: 'Copy email address to clipboard',
              icon: copiedEmail ? Check : Copy,
              onSelect: async () => {
                try {
                  await navigator.clipboard.writeText(email);
                  setCopiedEmail(true);
                  setTimeout(() => setCopiedEmail(false), 1800);
                } catch {
                  window.location.href = `mailto:${email}`;
                }
              },
              keepOpen: true,
            },
          ]
        : []),
      {
        id: 'act-resume',
        group: 'Quick Actions',
        label: resumeUrl ? 'Download Resume' : 'Resume (Not Attached Yet)',
        hint: resumeUrl
          ? 'Open / download resume PDF'
          : 'Configure links.resume in profile.js to enable',
        icon: FileText,
        externalHref: resumeUrl || undefined,
        disabled: !resumeUrl,
      },
    ];

    return [...navActions, ...projectItems, ...quickActions];
  }, [githubUrl, linkedinUrl, instagramUrl, email, resumeUrl, copiedEmail]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  const triggerItem = (item) => {
    if (!item || item.disabled) return;
    if (item.project) {
      onClose();
      const target = document.querySelector('#projects');
      target?.scrollIntoView({ behavior: 'smooth' });
      onOpenProject?.(item.project);
      return;
    }
    if (item.onSelect) {
      item.onSelect();
      if (!item.keepOpen) onClose();
      return;
    }
    if (item.externalHref) {
      window.open(item.externalHref, '_blank', 'noopener,noreferrer');
      onClose();
      return;
    }
    if (item.href) {
      onClose();
      const target = document.querySelector(item.href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.location.hash = item.href;
      }
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIdx((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIdx((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIdx]) {
        e.preventDefault();
        triggerItem(filtered[selectedIdx]);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, filtered, selectedIdx, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="animate-palette-backdrop fixed inset-0 z-[80] flex items-start justify-center pt-20 sm:pt-28 px-4 bg-[#050203]/75 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
    >
      <div
        className="animate-palette-panel w-full max-w-xl rounded-2xl overflow-hidden border border-[#5c202c] bg-[#0e0508]/98 shadow-[0_28px_80px_-15px_rgba(143,29,47,0.6)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header */}
        <div className="px-4 py-3.5 border-b border-[#281017] flex items-center gap-3 bg-[#150a0d]">
          <Search className="w-4 h-4 text-[#e6c687] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Home, About Me, Skills, Projects, GitHub..."
            aria-label="Search command palette"
            className="w-full bg-transparent text-sm font-body text-[#f5efe6] placeholder:text-[#86716f] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="p-1 rounded-lg text-[#86716f] hover:text-[#f5efe6] hover:bg-[#1e0e13] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-80 sm:max-h-96 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <p className="py-10 text-center font-mono text-xs text-[#86716f]">
              No matching sections or commands for &quot;{query}&quot;.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={item.disabled}
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onClick={() => triggerItem(item)}
                  className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors ${
                    item.disabled
                      ? 'opacity-50 cursor-not-allowed'
                      : isSelected
                        ? 'bg-[#281017] border border-[#6e2432]'
                        : 'border border-transparent hover:bg-[#1a0b10]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                        isSelected
                          ? 'bg-[#8f1d2f]/35 border-[#b82940] text-[#e6c687]'
                          : 'bg-[#150a0d] border-[#281017] text-[#c2b3ab]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-medium text-[#f5efe6] truncate">
                        {item.label}
                      </p>
                      <p className="font-body text-xs text-[#86716f] truncate">
                        {item.hint}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="hidden sm:inline font-body text-[11px] font-medium text-[#86716f]">
                      {item.group}
                    </span>
                    {item.externalHref && (
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#e6c687]" />
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div className="px-4 py-2.5 border-t border-[#281017] bg-[#11070a] flex items-center justify-between font-mono text-[10px] text-[#86716f]">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>Esc Close</span>
          </div>
          <span className="text-[#e6c687]">Ctrl / Cmd + K</span>
        </div>
      </div>
    </div>
  );
}
