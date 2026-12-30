import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Play, RotateCcw } from 'lucide-react';
import { Lang } from '../i18n/translations';

interface CliScenario {
  id: string;
  label: string;
  command: string;
  lines: Array<{ text: string; tone?: 'muted' | 'success' | 'accent' | 'info' }>;
}

const SCENARIOS: CliScenario[] = [
  {
    id: 'dist',
    label: 'cargo dist',
    command: 'cargo dist --target aarch64-apple-darwin',
    lines: [
      { text: '   Compiling corevia-core v2.4.0 (Rust 2024)', tone: 'muted' },
      { text: '   Compiling corevia-gui v2.4.0 (Iced 0.14 / wgpu)', tone: 'muted' },
      { text: '   Packing i18n.cdf   [EN, RU, BE]        -> sha256:9f4c...e81a', tone: 'info' },
      { text: '   Packing assets.cdf [Merriweather, SVG] -> sha256:4b12...09d2', tone: 'info' },
      { text: '   Packing theme.cdf  [11 WGSL Shaders]   -> sha256:7c88...a31f', tone: 'info' },
      { text: '   Verified constant-time provenance hash (ct_eq: OK)', tone: 'success' },
      { text: '✓  Built dist/Corevia.app (14.8 MB, zero Electron)', tone: 'accent' },
    ],
  },
  {
    id: 'server',
    label: 'corevia-server',
    command: 'corevia-server status --cluster',
    lines: [
      { text: '●  Corevia Server 2.4.0 — PostgreSQL 17 + STOMP WebSocket', tone: 'accent' },
      { text: '   TLS 1.3 Pinning : active (SHA-256 verified)', tone: 'info' },
      { text: '   Active Sessions : 14 macOS · 9 Windows (0.4ms avg RTT)', tone: 'muted' },
      { text: '   E2EE Chat Rooms : 38 rooms (AES-256-GCM)', tone: 'muted' },
      { text: '   AI Oversight    : 0 security flags · Ollama + Gemini ready', tone: 'success' },
      { text: '✓  All health checks passed (uptime 48d 12h)', tone: 'success' },
    ],
  },
  {
    id: 'passkey',
    label: 'passkey verify',
    command: 'corevia security verify --hardware-passkey',
    lines: [
      { text: '→  Probing platform authenticator (Touch ID / Secure Enclave)...', tone: 'muted' },
      { text: '   Keychain Vault  : locked to com.corevia.desktop', tone: 'info' },
      { text: '   WebAuthn UV     : platform-only (roaming disabled)', tone: 'info' },
      { text: '   Memory Zeroize  : active on Drop', tone: 'muted' },
      { text: '✓  Hardware Passkey verified in 19ms', tone: 'success' },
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
  const [runKey, setRunKey] = useState(0);

  const scenario = SCENARIOS[scenarioIdx];

  useEffect(() => {
    setTypedChars(0);
    setVisibleLines(0);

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
        }, 210);
      }
    }, 32);

    return () => {
      window.clearInterval(charTimer);
      window.clearInterval(lineTimer);
    };
  }, [scenarioIdx, runKey, scenario.command.length, scenario.lines.length]);

  const title =
    lang === 'ru'
      ? 'Анимированный CLI и проверенная сборка .cdf'
      : lang === 'be'
        ? 'Аніміраваны CLI і правераная зборка .cdf'
        : 'Animated CLI & Verified .cdf Packaging';

  const subtitle =
    lang === 'ru'
      ? 'Мгновенная сборка нативных бинарников для macOS, диагностика Corevia Server и проверка аппаратного Passkey прямо из терминала.'
      : lang === 'be'
        ? 'Імгненная зборка натыўных бінарнікаў для macOS, дыягностыка Corevia Server і праверка апаратнага Passkey прама з тэрмінала.'
        : 'Instant native macOS bundling, Corevia Server diagnostics, and hardware Passkey verification straight from the terminal.';

  return (
    <section style={{ padding: '20px 0 110px', position: 'relative' }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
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

            {/* Scenario Switcher */}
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

          {/* Right Animated macOS Terminal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            style={{
              borderRadius: 18,
              overflow: 'hidden',
              background: '#131110',
              color: '#f2eee9',
              border: '1px solid var(--border-medium)',
              boxShadow: 'var(--shadow-window)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            {/* Terminal Titlebar */}
            <div
              style={{
                height: 38,
                padding: '0 14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: '#1c1917',
                borderBottom: '1px solid rgba(255,255,255,0.07)',
                fontSize: 11,
                color: '#9c9289',
              }}
            >
              <div style={{ display: 'flex', gap: 7 }}>
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff5f57' }} />
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#febc2e' }} />
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#28c840' }} />
              </div>
              <span>zsh — corevia@macbook-pro</span>
              <span style={{ width: 42 }} />
            </div>

            {/* Terminal Body */}
            <div style={{ padding: '18px 20px', minHeight: 250, fontSize: 12.5, lineHeight: 1.75 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <span style={{ color: 'var(--accent)', fontWeight: 700 }}>❯</span>
                <span>{scenario.command.slice(0, typedChars)}</span>
                {typedChars < scenario.command.length && (
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.7, repeat: Infinity }}
                    style={{
                      display: 'inline-block',
                      width: 7,
                      height: 15,
                      background: 'var(--accent)',
                    }}
                  />
                )}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {scenario.lines.slice(0, visibleLines).map((line, i) => {
                  const color =
                    line.tone === 'success'
                      ? '#46a88e'
                      : line.tone === 'accent'
                        ? 'var(--accent)'
                        : line.tone === 'info'
                          ? '#7dd3fc'
                          : '#a89f96';
                  return (
                    <motion.div
                      key={`${scenario.id}-${i}`}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.22 }}
                      style={{ color, whiteSpace: 'pre-wrap' }}
                    >
                      {line.text}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
