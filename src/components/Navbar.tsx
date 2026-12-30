import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { Lang, Translations } from '../i18n/translations';

interface NavbarProps {
  t: Translations;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  theme: 'dark' | 'light';
  onThemeToggle: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

const LANGS: Lang[] = ['ru', 'en', 'be'];

export function Navbar({ t, lang, onLangChange, theme, onThemeToggle }: NavbarProps) {
  return (
    <header
      style={{
        position: 'sticky',
        top: 16,
        zIndex: 50,
        padding: '0 20px',
      }}
    >
      <div
        className="glass-panel"
        style={{
          maxWidth: 1180,
          margin: '0 auto',
          borderRadius: 20,
          padding: '10px 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          boxShadow: 'var(--shadow-card)',
        }}
      >
        {/* Brand */}
        <a
          href="#"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 11,
            textDecoration: 'none',
            color: 'var(--text-primary)',
            fontWeight: 700,
            fontSize: 17,
            letterSpacing: '-0.02em',
          }}
        >
          <img
            src={theme === 'dark' ? './icons/app_dark.png' : './icons/app_light.png'}
            alt="Corevia"
            style={{ width: 28, height: 28, borderRadius: 8 }}
          />
          <span>Corevia</span>
        </a>

        {/* Nav links */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 26,
            fontSize: 13,
            fontWeight: 500,
          }}
          className="nav-links-desktop"
        >
          {[
            { href: '#macos-preview', label: t.nav.preview },
            { href: '#capabilities', label: t.nav.architecture },
            { href: '#security', label: t.nav.security },
            { href: '#pricing', label: t.nav.pricing },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              style={{
                color: 'var(--text-secondary)',
                textDecoration: 'none',
                transition: 'color 200ms ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {/* Sliding Segment Tray for Languages */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: 3,
              borderRadius: 12,
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
              position: 'relative',
            }}
          >
            {LANGS.map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLangChange(code)}
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    border: 'none',
                    background: 'transparent',
                    color: active ? 'var(--text-on-accent)' : 'var(--text-secondary)',
                    fontSize: 11,
                    fontWeight: 600,
                    padding: '5px 9px',
                    borderRadius: 9,
                    cursor: 'pointer',
                    textTransform: 'uppercase',
                    transition: 'color 220ms ease',
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-lang-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: 9,
                        background: 'var(--accent)',
                        zIndex: -1,
                      }}
                    />
                  )}
                  {code}
                </button>
              );
            })}
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onThemeToggle}
            aria-label="Toggle theme"
            style={{
              width: 36,
              height: 36,
              borderRadius: 12,
              border: '1px solid var(--border-subtle)',
              background: 'var(--bg-elevated)',
              color: 'var(--text-primary)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'border-color 200ms ease, transform 200ms ease',
            }}
          >
            <motion.div
              key={theme}
              initial={{ rotate: -45, scale: 0.7, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              style={{ display: 'flex' }}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </motion.div>
          </button>

          <a
            href="#pricing"
            className="btn-primary nav-cta-desktop"
            style={{ padding: '8px 16px', fontSize: 13, borderRadius: 12 }}
          >
            {t.nav.cta}
          </a>
        </div>
      </div>
    </header>
  );
}
