import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Play, RotateCcw } from 'lucide-react';
import { Lang } from '../i18n/translations';

type CliThemeMode = 'default' | 'winter';
type FoxMood = 'idle' | 'typing' | 'busy';

const BASE_HEAD_AND_TORSO = [
  '..........................',
  '...DD............DD.......',
  '...DID..........DID.......',
  '...DIID........DIID.......',
  '...DIIDOOOOOOOODIID.......',
  '...DOOOOOOOOOOOOOOD.......',
  '..OOOOOOOOOOOOOOOOOO......',
  '..OOOOOOOOOOOOOOOOOO......',
  '..OOKKOOOOOOOOOOKKOO......',
  '..OOKWOOOOOOOOOOKWOO......',
  '..OOOOOOOOOOOOOOOOOO......',
  '..OCCOOOOOOOOOOOOCCO......',
  '..OCCCCCCOKKOCCCCCCO......',
  '...OCCCCCCCCCCCCCCO.......',
  '....DOCCCCCCCCCCOD........',
  '.....LLLLLLLLLLLL.........',
  '....OOOOLLTTLLOOOO........',
  '....OOOOCCCCCCOOOO........',
  '....OOOOCCCCCCOOOO........',
  '....DOOOCCCCCCOOOD........',
  '....DDDD......DDDD........',
  '....EEEE......EEEE........',
];

const TAIL_POSES: Array<Array<[number, number, string]>> = [
  [
    [12, 22, 'C'],
    [13, 21, 'D'], [13, 22, 'C'],
    [14, 21, 'D'], [14, 22, 'D'],
    [15, 20, 'D'], [15, 21, 'D'], [15, 22, 'D'],
    [16, 18, 'D'], [16, 19, 'D'], [16, 20, 'D'], [16, 21, 'D'],
    [17, 18, 'D'], [17, 19, 'D'],
  ],
  [
    [11, 23, 'C'],
    [12, 22, 'D'], [12, 23, 'C'],
    [13, 22, 'D'], [13, 23, 'D'],
    [14, 21, 'D'], [14, 22, 'D'], [14, 23, 'D'],
    [15, 19, 'D'], [15, 20, 'D'], [15, 21, 'D'], [15, 22, 'D'],
    [16, 18, 'D'], [16, 19, 'D'], [16, 20, 'D'],
  ],
  [
    [10, 24, 'C'],
    [11, 23, 'C'], [11, 24, 'C'],
    [12, 23, 'D'], [12, 24, 'D'],
    [13, 22, 'D'], [13, 23, 'D'], [13, 24, 'D'],
    [14, 20, 'D'], [14, 21, 'D'], [14, 22, 'D'], [14, 23, 'D'],
    [15, 18, 'D'], [15, 19, 'D'], [15, 20, 'D'], [15, 21, 'D'],
    [16, 18, 'D'], [16, 19, 'D'],
  ],
];

const SNOW_ANCHORS: Array<[number, number]> = [
  [1, 8], [0, 14], [2, 21], [3, 0], [5, 24], [7, 1], [9, 24], [11, 0],
  [14, 1], [16, 24], [18, 0], [19, 23],
];

function pixelColor(ch: string, cliTheme: CliThemeMode): string | null {
  switch (ch) {
    case 'O': return '#D97757';
    case 'D': return '#B85A3D';
    case 'E': return '#8D412B';
    case 'C': return '#F6EEE6';
    case 'I': return '#F2D3C4';
    case 'K': return '#26201E';
    case 'W': return '#FFFFFF';
    case 'L': return cliTheme === 'winter' ? '#C0392B' : '#3A3230';
    case 'T': return cliTheme === 'winter' ? '#FFFFFF' : '#EAB676';
    case 'S': return '#BFE3FF';
    case 'G': return '#F6DC94';
    default: return null;
  }
}

function buildFoxCells(frame: number, mood: FoxMood, cliTheme: CliThemeMode) {
  const grid = BASE_HEAD_AND_TORSO.map((row) => row.split(''));

  // Tail sway speed depends on mood
  const speed = mood === 'typing' || mood === 'busy' ? 1 : 3;
  const poseIdx = [0, 1, 2, 1][Math.floor(frame / speed) % 4];
  for (const [r, c, ch] of TAIL_POSES[poseIdx]) {
    if (grid[r] && grid[r][c] === '.') {
      grid[r][c] = ch;
    }
  }

  // Periodic natural blink
  const blink = frame % 28 === 0;
  if (blink) {
    grid[8][4] = 'O'; grid[8][5] = 'O'; grid[8][14] = 'O'; grid[8][15] = 'O';
    grid[9][4] = 'D'; grid[9][5] = 'D'; grid[9][14] = 'D'; grid[9][15] = 'D';
  }

  // Winter snow or warm sparkles
  if (cliTheme === 'winter') {
    for (let i = 0; i < SNOW_ANCHORS.length; i++) {
      const [baseR, c] = SNOW_ANCHORS[i];
      const r = (baseR + Math.floor(frame / 2) + i) % 22;
      if (grid[r][c] === '.') grid[r][c] = 'S';
    }
  } else {
    const sparkles: Array<[number, number]> = [[2, 22], [6, 24], [1, 12]];
    const activeSparkle = sparkles[Math.floor(frame / 5) % sparkles.length];
    if (grid[activeSparkle[0]][activeSparkle[1]] === '.') {
      grid[activeSparkle[0]][activeSparkle[1]] = 'G';
    }
  }

  const lines: Array<Array<{ char: string; fg?: string; bg?: string }>> = [];
  for (let y = 0; y < 22; y += 2) {
    const row: Array<{ char: string; fg?: string; bg?: string }> = [];
    for (let x = 0; x < 26; x++) {
      const top = pixelColor(grid[y][x], cliTheme);
      const bottom = pixelColor(grid[y + 1][x], cliTheme);
      if (!top && !bottom) {
        row.push({ char: ' ' });
      } else if (top && !bottom) {
        row.push({ char: '▀', fg: top });
      } else if (!top && bottom) {
        row.push({ char: '▄', fg: bottom });
      } else {
        row.push({ char: '▀', fg: top!, bg: bottom! });
      }
    }
    lines.push(row);
  }
  return lines;
}

interface CliScenario {
  id: string;
  label: string;
  command: string;
  targetTheme?: CliThemeMode;
  lines: Array<{ prefix?: string; text: string; tone?: 'muted' | 'success' | 'accent' | 'info' }>;
}

const SCENARIOS: CliScenario[] = [
  {
    id: 'status',
    label: '/status',
    command: '/status',
    targetTheme: 'default',
    lines: [
      { prefix: '◆ ', text: 'Corevia Server  ·  Cluster Healthy', tone: 'accent' },
      { prefix: '✓ ', text: 'Active sessions: 14 desktop · 0.4ms avg latency', tone: 'success' },
      { prefix: '• ', text: 'Encrypted chat rooms: 38 active (E2EE)', tone: 'muted' },
      { prefix: '• ', text: 'AI Oversight: 0 security flags · all providers ready', tone: 'muted' },
    ],
  },
  {
    id: 'ai',
    label: '/ai summary',
    command: '/ai summary --today',
    targetTheme: 'default',
    lines: [
      { prefix: '◆ ', text: 'Corevia CLI Assistant  ·  Daily Digest', tone: 'accent' },
      { prefix: '• ', text: 'Closed deals today: 6 ($48,200 total)', tone: 'info' },
      { prefix: '• ', text: 'Pending quotes awaiting signature: 4', tone: 'muted' },
      { prefix: '✓ ', text: 'No overdue receivables requiring escalation', tone: 'success' },
    ],
  },
  {
    id: 'winter',
    label: '/theme winter',
    command: '/theme winter',
    targetTheme: 'winter',
    lines: [
      { prefix: '◆ ', text: 'CLI Theme  ·  winter', tone: 'accent' },
      { prefix: '✓ ', text: 'Switched interactive TUI palette to winter', tone: 'success' },
      { prefix: '• ', text: 'Mascot scarf & ambient snow enabled', tone: 'info' },
    ],
  },
];

interface CliTerminalShowcaseProps {
  lang: Lang;
}

export function CliTerminalShowcase({ lang }: CliTerminalShowcaseProps) {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [typedChars, setTypedChars] = useState(0);
  const [visibleLines, setVisibleLines] = useState(0);
  const [frame, setFrame] = useState(0);
  const [cliTheme, setCliTheme] = useState<CliThemeMode>('default');
  const [runKey, setRunKey] = useState(0);

  const scenario = SCENARIOS[scenarioIdx];
  const mood: FoxMood =
    typedChars < scenario.command.length
      ? 'typing'
      : visibleLines < scenario.lines.length
        ? 'busy'
        : 'idle';

  useEffect(() => {
    const id = window.setInterval(() => setFrame((f) => f + 1), 160);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    setTypedChars(0);
    setVisibleLines(0);
    if (scenario.targetTheme) {
      setCliTheme(scenario.targetTheme);
    }

    let charTimer: number | undefined;
    let lineTimer: number | undefined;
    let currentChar = 0;

    charTimer = window.setInterval(() => {
      currentChar += 1;
      setTypedChars(currentChar);
      if (currentChar >= scenario.command.length) {
        window.clearInterval(charTimer);
        let currentLine = 0;
        lineTimer = window.setInterval(() => {
          currentLine += 1;
          setVisibleLines(currentLine);
          if (currentLine >= scenario.lines.length) {
            window.clearInterval(lineTimer);
          }
        }, 220);
      }
    }, 45);

    return () => {
      window.clearInterval(charTimer);
      window.clearInterval(lineTimer);
    };
  }, [scenarioIdx, runKey, scenario.command.length, scenario.lines.length, scenario.targetTheme]);

  const foxLines = useMemo(() => buildFoxCells(frame, mood, cliTheme), [frame, mood, cliTheme]);

  const ruleGradient =
    cliTheme === 'winter'
      ? 'linear-gradient(90deg, #F0F8FF, #BFE3FF, #7CC4FF, #5B9BF0, #A7B7FF)'
      : 'linear-gradient(90deg, #7CA11E, #3FA34D, #1FA2A2, #3B82D6, #8B5CC8)';

  const accentHex = cliTheme === 'winter' ? '#7CC4FF' : '#FF875F';

  const title =
    lang === 'ru'
      ? 'Интерактивный Corevia CLI'
      : lang === 'be'
        ? 'Інтэрактыўны Corevia CLI'
        : 'Interactive Corevia CLI';

  const subtitle =
    lang === 'ru'
      ? 'Полноэкранный терминальный интерфейс сервера с анимированным лисом, мгновенными slash-командами, встроенным ИИ-ассистентом и темами.'
      : lang === 'be'
        ? 'Поўнаэкранны тэрмінальны інтэрфейс сервера з аніміраваным лісам, імгненнымі slash-камандамі, убудаваным ІІ-асістэнтам і тэмамі.'
        : 'Full-screen server terminal interface featuring the animated fox mascot, instant slash commands, built-in AI assistant, and themes.';

  return (
    <section style={{ padding: '20px 0 110px', position: 'relative' }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: 36,
            alignItems: 'center',
          }}
        >
          {/* Left Copy */}
          <div>
            <span className="pill-badge" style={{ marginBottom: 16 }}>
              <Terminal size={13} /> COREVIA CLI
            </span>
            <h2
              style={{
                fontSize: 'clamp(26px, 3.4vw, 38px)',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 1.2,
                marginBottom: 14,
              }}
            >
              {title}
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 15, marginBottom: 24 }}>
              {subtitle}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {SCENARIOS.map((sc, idx) => {
                const active = idx === scenarioIdx;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setScenarioIdx(idx)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 7,
                      padding: '9px 14px',
                      borderRadius: 12,
                      border: active
                        ? '1px solid var(--accent)'
                        : '1px solid var(--border-medium)',
                      background: active ? 'var(--accent-soft)' : 'var(--bg-glass)',
                      color: active ? 'var(--accent)' : 'var(--text-secondary)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: 'pointer',
                      transition: 'all 200ms ease',
                    }}
                  >
                    <Play size={11} />
                    {sc.label}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setRunKey((k) => k + 1)}
                aria-label="Replay CLI animation"
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 12,
                  border: '1px solid var(--border-medium)',
                  background: 'var(--bg-glass)',
                  color: 'var(--text-secondary)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <RotateCcw size={14} />
              </button>
            </div>
          </div>

          {/* Right Exact Corevia CLI TUI Window */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            style={{
              borderRadius: 16,
              overflow: 'hidden',
              background: '#111010',
              color: '#ece8e4',
              border: '1px solid var(--border-medium)',
              boxShadow: 'var(--shadow-window)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            {/* Titlebar */}
            <div
              style={{
                height: 34,
                padding: '0 14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: '#1c1a19',
                borderBottom: '1px solid rgba(255,255,255,0.07)',
                fontSize: 11.5,
                color: '#8f8882',
              }}
            >
              <div style={{ display: 'flex', gap: 7 }}>
                <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#ff5f57' }} />
                <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#febc2e' }} />
                <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#28c840' }} />
              </div>
              <span>Corevia CLI — zsh</span>
              <span style={{ width: 42 }} />
            </div>

            {/* TUI Body */}
            <div style={{ padding: '16px 18px 14px', fontSize: 12, lineHeight: 1.25 }}>
              {/* Welcome Header: Animated Half-Block Fox + "Corevia CLI" */}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, marginBottom: 14 }}>
                <pre
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-mono)',
                    fontSize: 9.5,
                    lineHeight: 1.05,
                    letterSpacing: 0,
                    userSelect: 'none',
                  }}
                >
                  {foxLines.map((row, rIdx) => (
                    <div key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <span
                          key={cIdx}
                          style={{
                            color: cell.fg,
                            backgroundColor: cell.bg,
                          }}
                        >
                          {cell.char}
                        </span>
                      ))}
                    </div>
                  ))}
                </pre>

                <div style={{ paddingTop: 10 }}>
                  <div style={{ color: accentHex, fontWeight: 700, fontSize: 14 }}>
                    Corevia CLI
                  </div>
                  <div style={{ color: '#808080', fontSize: 11, marginTop: 4 }}>
                    interactive server console
                  </div>
                </div>
              </div>

              {/* Command Output Area */}
              <div style={{ minHeight: 96, display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 14 }}>
                {scenario.lines.slice(0, visibleLines).map((line, i) => {
                  const prefixColor =
                    line.tone === 'success'
                      ? '#87d787'
                      : line.tone === 'accent'
                        ? accentHex
                        : line.tone === 'info'
                          ? '#87d7ff'
                          : '#808080';
                  return (
                    <motion.div
                      key={`${scenario.id}-${i}`}
                      initial={{ opacity: 0, x: -4 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.18 }}
                      style={{ lineHeight: 1.45, color: line.tone === 'muted' ? '#a09a94' : '#ece8e4' }}
                    >
                      {line.prefix && (
                        <span style={{ color: prefixColor, fontWeight: 700 }}>{line.prefix}</span>
                      )}
                      <span>{line.text}</span>
                    </motion.div>
                  );
                })}
              </div>

              {/* Top Gradient Rule with Hint */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <div style={{ flex: 1, height: 2, borderRadius: 2, background: ruleGradient }} />
                <span style={{ fontSize: 10.5, color: '#808080', whiteSpace: 'nowrap' }}>
                  /help · /theme · Tab to complete
                </span>
              </div>

              {/* Input Prompt */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '2px 0' }}>
                <span style={{ color: accentHex, fontWeight: 700 }}>❯</span>
                <span>{scenario.command.slice(0, typedChars)}</span>
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.75, repeat: Infinity }}
                  style={{
                    display: 'inline-block',
                    width: 7,
                    height: 14,
                    background: accentHex,
                  }}
                />
              </div>

              {/* Bottom Gradient Rule */}
              <div style={{ height: 2, borderRadius: 2, background: ruleGradient, marginTop: 6 }} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
