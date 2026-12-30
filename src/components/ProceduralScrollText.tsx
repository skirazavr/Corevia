import { useRef, useState } from 'react';
import { useScroll, useMotionValueEvent, motion } from 'framer-motion';

const GLYPHS = '◈◇⬡⟁░▒▓·:+*#';

function scrambleLine(text: string, progress: number, seedOffset: number): string {
  if (progress <= 0) {
    return text
      .split('')
      .map((ch, i) => (ch === ' ' ? ' ' : GLYPHS[(i * 7 + seedOffset) % GLYPHS.length]))
      .join('');
  }
  if (progress >= 1) return text;

  const len = text.length;
  const resolvedCount = Math.floor(progress * len);
  const waveWidth = 6;

  let out = '';
  for (let i = 0; i < len; i++) {
    const ch = text[i];
    if (ch === ' ') {
      out += ' ';
    } else if (i < resolvedCount) {
      out += ch;
    } else if (i < resolvedCount + waveWidth) {
      const idx = Math.floor((progress * 40 + i * 13 + seedOffset) % GLYPHS.length);
      out += GLYPHS[idx];
    } else {
      out += '·';
    }
  }
  return out;
}

interface ProceduralScrollTextProps {
  eyebrow: string;
  lines: string[];
}

export function ProceduralScrollText({ eyebrow, lines }: ProceduralScrollTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.45'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setProgress(latest);
  });

  return (
    <section
      ref={containerRef}
      style={{
        padding: '110px 0',
        position: 'relative',
      }}
    >
      <div className="container">
        <div
          className="glass-panel"
          style={{
            borderRadius: 28,
            padding: '56px clamp(24px, 5vw, 64px)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Subtle top accent line */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              height: 2,
              width: `${Math.min(100, Math.max(8, progress * 100))}%`,
              background: 'linear-gradient(90deg, transparent, var(--accent))',
              transition: 'width 80ms linear',
            }}
          />

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 32,
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <span className="pill-badge">{eyebrow}</span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 12,
                color: 'var(--text-muted)',
              }}
            >
              SYNC // {Math.round(progress * 100)}%
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            {lines.map((line, index) => {
              const sliceStart = index / lines.length;
              const sliceEnd = (index + 1) / lines.length;
              const localProgress = Math.max(
                0,
                Math.min(1, (progress - sliceStart * 0.78) / ((sliceEnd - sliceStart) * 1.15))
              );
              const rendered = scrambleLine(line, localProgress, index * 19 + 3);
              const isResolved = localProgress > 0.85;

              return (
                <motion.p
                  key={index}
                  style={{
                    fontSize: 'clamp(20px, 2.7vw, 34px)',
                    fontWeight: isResolved ? 600 : 400,
                    lineHeight: 1.38,
                    letterSpacing: '-0.015em',
                    color:
                      localProgress > 0.15
                        ? 'var(--text-primary)'
                        : 'var(--text-muted)',
                    opacity: 0.35 + localProgress * 0.65,
                    transition: 'color 260ms ease, opacity 140ms ease',
                  }}
                >
                  {rendered}
                </motion.p>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
