import { useEffect, useRef, useState } from 'react';
import { Terminal, Minus, X, RotateCcw, Maximize2 } from 'lucide-react';
import { profile } from '../config/profile';
import SectionHeader from './SectionHeader';

const AVAILABLE_COMMANDS = [
  'help',
  'about',
  'projects',
  'skills',
  'education',
  'github',
  'contact',
  'resume',
  'clear',
];

const INITIAL_HISTORY = [
  {
    id: 1,
    type: 'system',
    lines: [
      {
        text: `Welcome to ${profile.name}'s interactive shell — Graphic Era (Deemed to be University).`,
        tone: 'gold',
      },
      {
        text: "Type 'help' or tap a command below to explore.",
        tone: 'muted',
      },
    ],
  },
];

function buildCommandResponse(rawCommand) {
  const cmd = rawCommand.trim().toLowerCase();

  if (cmd === 'help') {
    return {
      status: 'success',
      lines: [
        { text: 'Available commands:', tone: 'gold' },
        { text: '  help       — List all interactive commands', tone: 'ivory' },
        { text: '  about      — Introduction & biography', tone: 'ivory' },
        { text: '  projects   — Featured builds & coding tracks', tone: 'ivory' },
        { text: '  skills     — Technical stack & honest levels', tone: 'ivory' },
        { text: '  education  — Academic background & coursework', tone: 'ivory' },
        { text: '  github     — View & open @manxmohan GitHub profile', tone: 'ivory' },
        { text: '  contact    — Email, GitHub, LinkedIn & Instagram', tone: 'ivory' },
        { text: '  resume     — Open or download resume (when attached)', tone: 'ivory' },
        { text: '  clear      — Clear terminal output', tone: 'ivory' },
      ],
    };
  }

  if (cmd === 'about') {
    return {
      status: 'success',
      lines: [
        { text: `${profile.name} — ${profile.role}`, tone: 'gold' },
        { text: profile.statusPill, tone: 'accent' },
        { text: profile.bio, tone: 'ivory' },
        {
          text: `Focus: ${profile.tagline}`,
          tone: 'muted',
        },
      ],
    };
  }

  if (cmd === 'projects') {
    const lines = [{ text: 'Featured Projects & Coding Tracks:', tone: 'gold' }];
    profile.projects.items.forEach((p, i) => {
      lines.push({
        text: `  [${i + 1}] ${p.title} (${p.status}) — ${p.tagline}`,
        tone: 'ivory',
      });
      lines.push({
        text: `      Stack: ${p.stack.join(', ')}`,
        tone: 'muted',
      });
    });
    return { status: 'success', lines };
  }

  if (cmd === 'skills') {
    const lines = [{ text: 'Skills & Honest Proficiency:', tone: 'gold' }];
    profile.skills.groups.forEach((g) => {
      const formatted = g.items
        .map((item) => `${item.name} [${item.level}]`)
        .join(' · ');
      lines.push({ text: `  ${g.category}: ${formatted}`, tone: 'ivory' });
    });
    return { status: 'success', lines };
  }

  if (cmd === 'education') {
    const lines = [{ text: 'Education:', tone: 'gold' }];
    profile.education.entries.forEach((ed) => {
      lines.push({ text: `  ${ed.degree}`, tone: 'ivory' });
      lines.push({ text: `  ${ed.institution} (${ed.period})`, tone: 'accent' });
      lines.push({ text: `  Location: ${ed.location}`, tone: 'muted' });
      lines.push({ text: `  Coursework: ${ed.coursework.join(', ')}`, tone: 'ivory' });
    });
    return { status: 'success', lines };
  }

  if (cmd === 'github') {
    const url = `https://github.com/${profile.githubUsername}`;
    return {
      status: 'success',
      lines: [
        { text: `GitHub Profile: @${profile.githubUsername}`, tone: 'gold' },
        { text: 'Live stats, heatmap & repos are active in the GitHub section below.', tone: 'ivory' },
      ],
      links: [
        { label: `Open ${url}`, href: url, external: true },
        { label: 'Jump to #github section', href: '#github', external: false },
      ],
    };
  }

  if (cmd === 'contact') {
    return {
      status: 'success',
      lines: [
        { text: 'Contact & Social Links:', tone: 'gold' },
        { text: `  Email     : ${profile.links.email}`, tone: 'ivory' },
        { text: `  GitHub    : github.com/${profile.githubUsername}`, tone: 'ivory' },
        { text: `  Instagram : ${profile.links.instagramHandle}`, tone: 'ivory' },
        { text: '  LinkedIn  : Manmohan Singh · Graphic Era', tone: 'ivory' },
      ],
      links: [
        { label: 'Send Email', href: `mailto:${profile.links.email}`, external: false },
        { label: 'GitHub', href: `https://github.com/${profile.githubUsername}`, external: true },
        { label: 'LinkedIn', href: profile.links.linkedin, external: true },
        { label: 'Instagram', href: profile.links.instagram, external: true },
      ],
    };
  }

  if (cmd === 'resume') {
    const resumeUrl = (profile.links.resume || '').trim();
    if (resumeUrl) {
      window.open(resumeUrl, '_blank', 'noopener,noreferrer');
      return {
        status: 'success',
        lines: [{ text: 'Opening resume in a new tab...', tone: 'gold' }],
        links: [{ label: 'Download / View Resume', href: resumeUrl, external: true }],
      };
    }
    return {
      status: 'info',
      lines: [
        {
          text: 'Resume PDF is not attached yet (currently in 2nd Semester).',
          tone: 'gold',
        },
        {
          text: 'To enable this command, add your PDF at public/resume.pdf and set links.resume in src/config/profile.js.',
          tone: 'muted',
        },
      ],
      links: [
        { label: 'Run education', actionCmd: 'education' },
        { label: 'Email Manmohan', href: `mailto:${profile.links.email}`, external: false },
      ],
    };
  }

  return {
    status: 'error',
    lines: [
      {
        text: `bash: ${rawCommand.trim()}: command not found. Type 'help' to list available commands.`,
        tone: 'error',
      },
    ],
  };
}

const TONE_CLASS = {
  gold: 'text-[#e6c687]',
  ivory: 'text-[#f5efe6]',
  muted: 'text-[#c2b3ab]',
  accent: 'text-[#b54d60]',
  error: 'text-[#ff7b8e]',
};

export default function TerminalSection() {
  const [entries, setEntries] = useState(INITIAL_HISTORY);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [windowState, setWindowState] = useState('open'); // 'open' | 'minimized' | 'closed'

  const outputRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [entries, windowState]);

  const executeCommand = (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const normalized = trimmed.toLowerCase();
    setCmdHistory((prev) => [...prev, trimmed]);
    setHistoryIdx(-1);
    setInput('');

    if (normalized === 'clear') {
      setEntries([]);
      return;
    }

    const result = buildCommandResponse(trimmed);
    setEntries((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        type: 'command',
        command: trimmed,
        ...result,
      },
    ]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeCommand(input);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = historyIdx === -1 ? cmdHistory.length - 1 : Math.max(0, historyIdx - 1);
      setHistoryIdx(nextIdx);
      setInput(cmdHistory[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cmdHistory.length === 0 || historyIdx === -1) return;
      if (historyIdx >= cmdHistory.length - 1) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const nextIdx = historyIdx + 1;
        setHistoryIdx(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const partial = input.trim().toLowerCase();
      if (!partial) return;
      const match = AVAILABLE_COMMANDS.find((c) => c.startsWith(partial));
      if (match) setInput(match);
    }
  };

  return (
    <section id="terminal" className="relative py-24 sm:py-28 border-b border-[#281017]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <SectionHeader
          eyebrow="INTERACTIVE TERMINAL"
          title="Explore via Command Line"
          subtitle="Type a command below (or tap a quick shortcut) to inspect my bio, projects, skills, education, GitHub, and contact details."
        />

        {windowState === 'closed' ? (
          <div className="card-surface rounded-2xl p-8 text-center animate-terminal-line">
            <p className="font-mono text-sm text-[#c2b3ab] mb-4">
              Terminal session closed.
            </p>
            <button
              type="button"
              onClick={() => {
                setEntries(INITIAL_HISTORY);
                setWindowState('open');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-medium btn-oxblood"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reopen Terminal</span>
            </button>
          </div>
        ) : (
          <div className="reveal is-visible rounded-2xl overflow-hidden border border-[#4a1a26] bg-[#0a0406]/95 shadow-[0_24px_70px_-20px_rgba(143,29,47,0.45)]">
            {/* Terminal Window Header */}
            <div className="px-4 sm:px-5 py-3 bg-[#150a0d] border-b border-[#3d1822] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-3 h-3 rounded-full bg-[#b82940]" />
                  <span className="w-3 h-3 rounded-full bg-[#e6c687]/80" />
                  <span className="w-3 h-3 rounded-full bg-[#6e2432]" />
                </div>
                <div className="ml-2 flex items-center gap-2 font-mono text-xs text-[#c2b3ab]">
                  <Terminal className="w-3.5 h-3.5 text-[#e6c687]" />
                  <span>{profile.shortHandle}@geu: ~/portfolio</span>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setWindowState((prev) => (prev === 'minimized' ? 'open' : 'minimized'))
                  }
                  className="p-1.5 rounded-lg text-[#c2b3ab] hover:text-[#e6c687] hover:bg-[#1e0e13] transition-colors"
                  aria-label={windowState === 'minimized' ? 'Restore terminal' : 'Minimize terminal'}
                  title={windowState === 'minimized' ? 'Restore' : 'Minimize'}
                >
                  {windowState === 'minimized' ? (
                    <Maximize2 className="w-3.5 h-3.5" />
                  ) : (
                    <Minus className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setWindowState('closed')}
                  className="p-1.5 rounded-lg text-[#c2b3ab] hover:text-[#ff7b8e] hover:bg-[#1e0e13] transition-colors"
                  aria-label="Close terminal"
                  title="Close"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {windowState === 'open' && (
              <>
                {/* Quick Command Shortcuts */}
                <div className="px-4 sm:px-5 py-2.5 bg-[#0f0609] border-b border-[#281017] flex items-center gap-2 overflow-x-auto">
                  <span className="font-mono text-[11px] text-[#86716f] shrink-0">
                    Commands:
                  </span>
                  {AVAILABLE_COMMANDS.map((cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      onClick={() => {
                        executeCommand(cmd);
                        inputRef.current?.focus();
                      }}
                      className="px-2.5 py-1 rounded-md bg-[#180b0f] hover:bg-[#2a1017] border border-[#3d1822] hover:border-[#b54d60] font-mono text-[11px] text-[#c2b3ab] hover:text-[#e6c687] transition-colors shrink-0"
                    >
                      {cmd}
                    </button>
                  ))}
                </div>

                {/* Output Console */}
                <div
                  ref={outputRef}
                  onClick={() => inputRef.current?.focus()}
                  role="log"
                  aria-live="polite"
                  className="p-4 sm:p-6 h-80 sm:h-96 overflow-y-auto font-mono text-xs sm:text-sm space-y-4 cursor-text"
                >
                  {entries.length === 0 && (
                    <p className="text-[#86716f]">
                      Console cleared. Type &apos;help&apos; to see available commands.
                    </p>
                  )}

                  {entries.map((entry) => (
                    <div key={entry.id} className="space-y-1.5 animate-terminal-line">
                      {entry.type === 'command' && (
                        <div className="flex items-center gap-2 text-[#f5efe6]">
                          <span className="text-[#e6c687] shrink-0">
                            {profile.shortHandle}@geu:~$
                          </span>
                          <span>{entry.command}</span>
                        </div>
                      )}

                      <div className="space-y-1 pl-0 sm:pl-2">
                        {entry.lines?.map((line, i) => (
                          <p
                            key={i}
                            className={`whitespace-pre-wrap leading-relaxed ${
                              TONE_CLASS[line.tone] || TONE_CLASS.ivory
                            }`}
                          >
                            {line.text}
                          </p>
                        ))}
                      </div>

                      {entry.links && entry.links.length > 0 && (
                        <div className="pt-1.5 pl-0 sm:pl-2 flex flex-wrap gap-2">
                          {entry.links.map((lnk) =>
                            lnk.actionCmd ? (
                              <button
                                key={lnk.label}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  executeCommand(lnk.actionCmd);
                                }}
                                className="px-2.5 py-1 rounded-md bg-[#1a0b10] border border-[#5c202c] text-xs text-[#e6c687] hover:border-[#e6c687] transition-colors"
                              >
                                {lnk.label}
                              </button>
                            ) : (
                              <a
                                key={lnk.label}
                                href={lnk.href}
                                target={lnk.external ? '_blank' : undefined}
                                rel={lnk.external ? 'noreferrer' : undefined}
                                onClick={(e) => e.stopPropagation()}
                                className="px-2.5 py-1 rounded-md bg-[#1a0b10] border border-[#5c202c] text-xs text-[#e6c687] hover:border-[#e6c687] transition-colors"
                              >
                                {lnk.label} ↗
                              </a>
                            )
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Live Command Prompt Input */}
                <form
                  onSubmit={handleSubmit}
                  className="px-4 sm:px-6 py-3.5 bg-[#12070a] border-t border-[#281017] flex items-center gap-2.5 font-mono text-xs sm:text-sm"
                >
                  <label
                    htmlFor="portfolio-terminal-input"
                    className="text-[#e6c687] shrink-0 select-none"
                  >
                    {profile.shortHandle}@geu:~$
                  </label>
                  <div className="relative flex-1 flex items-center">
                    <input
                      ref={inputRef}
                      id="portfolio-terminal-input"
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Type 'help', 'about', 'projects', 'skills'..."
                      autoComplete="off"
                      spellCheck={false}
                      aria-label="Terminal command input"
                      className="w-full bg-transparent text-[#f5efe6] placeholder:text-[#86716f]/80 focus:outline-none pr-4"
                    />
                    {!input && (
                      <span
                        className="pointer-events-none w-2 h-4 bg-[#e6c687] animate-caret shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <button
                    type="submit"
                    className="px-3 py-1 rounded-lg text-xs btn-oxblood shrink-0"
                  >
                    Run
                  </button>
                </form>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
