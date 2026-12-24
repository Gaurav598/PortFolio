import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CornerDownLeft, Terminal, X } from 'lucide-react';
import {
  achievements,
  contributions,
  experience,
  profile,
  projects,
  techEcosystem,
} from '../data/portfolio';

type TerminalEntry = {
  id: number;
  command?: string;
  tone?: 'default' | 'lime' | 'cyan' | 'error';
  lines: string[];
};

const QUICK_COMMANDS = [
  'help',
  'about',
  'projects',
  'skills',
  'opensource',
  'experience',
  'contact',
];

const SECTION_MAP: Record<string, string> = {
  top: '#top',
  hero: '#top',
  about: '#identity',
  identity: '#identity',
  projects: '#projects',
  work: '#projects',
  skills: '#stack',
  stack: '#stack',
  opensource: '#open-source',
  oss: '#open-source',
  experience: '#experience',
  contact: '#contact',
};

function buildInitialEntries(): TerminalEntry[] {
  return [
    {
      id: 1,
      tone: 'cyan',
      lines: [
        'GAURAV_SYS // INTERACTIVE PORTFOLIO CONSOLE',
        'Type "help" to list commands, or click a quick command chip below.',
      ],
    },
  ];
}

type CommandTerminalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function CommandTerminal({ isOpen, onClose }: CommandTerminalProps) {
  const reduced = useReducedMotion();
  const [entries, setEntries] = useState<TerminalEntry[]>(buildInitialEntries);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(2);

  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const appendEntry = (entry: Omit<TerminalEntry, 'id'>) => {
    const id = nextId.current++;
    setEntries((prev) => [...prev, { ...entry, id }]);
  };

  const executeCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const [cmdRaw, ...args] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();
    const arg = args.join(' ').toLowerCase();

    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIndex(-1);

    if (cmd === 'clear') {
      setEntries(buildInitialEntries());
      return;
    }

    if (cmd === 'help') {
      appendEntry({
        command: trimmed,
        tone: 'cyan',
        lines: [
          'AVAILABLE COMMANDS:',
          '  about                 Engineering profile, focus & education',
          '  projects [name]       List all 4 systems, or inspect e.g. "projects neuraswe"',
          '  skills                Technical ecosystem grouped by domain',
          '  opensource            7 merged upstream PRs (Kubernetes & Apache Beam)',
          '  experience            FamilyShell LLP internship highlights',
          '  credentials           LeetCode Knight & cloud/AI certifications',
          '  contact               Direct verified links (Email, GitHub, LinkedIn)',
          '  goto <section>        Jump to: identity, projects, stack, oss, experience, contact',
          '  clear                 Reset console buffer',
        ],
      });
      return;
    }

    if (cmd === 'about' || cmd === 'whoami') {
      appendEntry({
        command: trimmed,
        tone: 'lime',
        lines: [
          `${profile.name} (@${profile.handle}) · ${profile.location}`,
          `Role       : ${profile.role}`,
          `Education  : ${profile.education.degree}, ${profile.education.institution}`,
          `Timeline   : ${profile.education.period} · CGPA ${profile.education.cgpa}`,
          'Focus      : Backend engineering, distributed systems, AI agents, open-source infrastructure.',
          'Upstream   : 7 merged PRs across Kubernetes (Go) & Apache Beam (Python).',
        ],
      });
      return;
    }

    if (cmd === 'projects' || cmd === 'work') {
      if (arg) {
        const match = projects.find(
          (p) => p.id.toLowerCase() === arg || p.name.toLowerCase().includes(arg),
        );
        if (!match) {
          appendEntry({
            command: trimmed,
            tone: 'error',
            lines: [
              `Project "${arg}" not found. Try: projects neuraswe | codecollab | flashflow | flux`,
            ],
          });
          return;
        }
        appendEntry({
          command: trimmed,
          tone: 'lime',
          lines: [
            `[${match.number}] ${match.name.toUpperCase()} — ${match.eyebrow}`,
            `Category : ${match.category}`,
            `Problem  : ${match.problem}`,
            `Stack    : ${match.stack.join(', ')}`,
            `Repo     : ${match.repository}`,
            'Architecture:',
            ...match.architecture.map((step, i) => `  0${i + 1}. ${step}`),
            `Trade-off: ${match.tradeoff}`,
          ],
        });
        return;
      }

      appendEntry({
        command: trimmed,
        tone: 'default',
        lines: [
          'VERIFIED CASE STUDIES (run "projects <name>" for deep inspection):',
          ...projects.map(
            (p) =>
              `  [${p.number}] ${p.name.padEnd(11, ' ')} · ${p.eyebrow} (${p.stack.slice(0, 4).join(', ')})`,
          ),
        ],
      });
      return;
    }

    if (cmd === 'skills' || cmd === 'stack') {
      appendEntry({
        command: trimmed,
        tone: 'default',
        lines: [
          'TECHNICAL ECOSYSTEM (mapped to verified projects & upstream work):',
          ...techEcosystem.map(
            (domain) =>
              `  [${domain.code}] ${domain.title.padEnd(22, ' ')}: ${domain.items.join(', ')}`,
          ),
        ],
      });
      return;
    }

    if (cmd === 'opensource' || cmd === 'oss') {
      appendEntry({
        command: trimmed,
        tone: 'lime',
        lines: [
          `UPSTREAM CONTRIBUTIONS (${contributions.length} VERIFIED PRs · CHECKED NOV 2026):`,
          ...contributions.map(
            (c) => `  [${c.status.toUpperCase()}] ${c.repo}#${c.number} (${c.lang}) — ${c.title}`,
          ),
        ],
      });
      return;
    }

    if (cmd === 'experience' || cmd === 'exp') {
      const exp = experience[0];
      appendEntry({
        command: trimmed,
        tone: 'default',
        lines: [
          `${exp.role} @ ${exp.company} (${exp.period} · ${exp.location})`,
          ...exp.highlights.map((h) => `  • [${h.area}] ${h.detail}`),
          `Stack: ${exp.stack.join(', ')}`,
        ],
      });
      return;
    }

    if (cmd === 'credentials' || cmd === 'achievements') {
      appendEntry({
        command: trimmed,
        tone: 'cyan',
        lines: [
          'VERIFIED CREDENTIALS & ACHIEVEMENTS:',
          ...achievements.map((a) => `  • [${a.category}] ${a.title} — ${a.detail}`),
        ],
      });
      return;
    }

    if (cmd === 'contact') {
      appendEntry({
        command: trimmed,
        tone: 'cyan',
        lines: [
          'DIRECT VERIFIED CHANNELS:',
          `  Email    : ${profile.email}`,
          `  GitHub   : ${profile.github}`,
          `  LinkedIn : ${profile.linkedin}`,
          `  LeetCode : ${profile.leetcode}`,
        ],
      });
      return;
    }

    if (cmd === 'goto' || cmd === 'cd') {
      const target = SECTION_MAP[arg];
      if (!target) {
        appendEntry({
          command: trimmed,
          tone: 'error',
          lines: [
            `Unknown target "${arg || '(empty)'}". Available: identity, projects, stack, oss, experience, contact`,
          ],
        });
        return;
      }
      const element = document.querySelector(target);
      if (element) {
        element.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      }
      onClose();
      return;
    }

    appendEntry({
      command: trimmed,
      tone: 'error',
      lines: [`Unknown command "${cmd}". Type "help" to see available commands.`],
    });
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    executeCommand(input);
    setInput('');
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIdx);
      setInput(history[nextIdx]);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (event.key === 'Tab') {
      event.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = [...QUICK_COMMANDS, 'credentials', 'goto', 'clear'].find((c) =>
        c.startsWith(val),
      );
      if (match) setInput(match);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="terminal-backdrop"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Interactive portfolio command terminal"
        >
          <motion.div
            className="terminal-window"
            initial={reduced ? false : { opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="terminal-topbar">
              <div className="terminal-title">
                <Terminal size={15} aria-hidden="true" />
                <span>gaurav@systems:~</span>
                <span className="terminal-badge">READ-ONLY LOCAL DATA</span>
              </div>
              <button
                type="button"
                className="terminal-close"
                onClick={onClose}
                aria-label="Close terminal"
              >
                <X size={16} />
              </button>
            </div>

            <div className="terminal-chips" aria-label="Quick commands">
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  className="terminal-chip"
                  onClick={() => {
                    executeCommand(cmd);
                    inputRef.current?.focus();
                  }}
                >
                  {cmd}
                </button>
              ))}
            </div>

            <div className="terminal-output" ref={scrollRef} aria-live="polite">
              {entries.map((entry) => (
                <div key={entry.id} className={`terminal-block tone-${entry.tone ?? 'default'}`}>
                  {entry.command && (
                    <div className="terminal-cmd-echo">
                      <span>$</span> {entry.command}
                    </div>
                  )}
                  <pre className="terminal-pre">{entry.lines.join('\n')}</pre>
                </div>
              ))}
            </div>

            <form className="terminal-input-row" onSubmit={handleSubmit}>
              <label htmlFor="portfolio-cli-input" className="terminal-prompt">
                gaurav@portfolio $
              </label>
              <input
                id="portfolio-cli-input"
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder='Type a command (e.g. "help", "projects neuraswe", "opensource")'
                autoComplete="off"
                spellCheck={false}
              />
              <button type="submit" className="terminal-enter" aria-label="Run command">
                <CornerDownLeft size={15} aria-hidden="true" />
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
