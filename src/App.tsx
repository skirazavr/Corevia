import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Shield, Sparkles, Cpu } from 'lucide-react';
import { Lang, TRANSLATIONS } from './i18n/translations';
import { SEASONS, SeasonId } from './data/seasons';
import { AmbientCanvas } from './components/AmbientCanvas';
import { Navbar } from './components/Navbar';
import { ProceduralScrollText } from './components/ProceduralScrollText';
import { MacOSAppShowcase } from './components/MacOSAppShowcase';
import { CliTerminalShowcase } from './components/CliTerminalShowcase';

function hexToRgb(hex: string): string {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
}

export function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('corevia-lang');
    return saved === 'en' || saved === 'be' || saved === 'ru' ? saved : 'ru';
  });

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const attr = document.documentElement.getAttribute('data-theme');
    return attr === 'light' ? 'light' : 'dark';
  });

  const [seasonId, setSeasonId] = useState<SeasonId>('new_year');
  const season = SEASONS.find((s) => s.id === seasonId) ?? SEASONS[0];
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    localStorage.setItem('corevia-lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('corevia-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#11100f' : '#f7f4f0');
  }, [theme]);

  useEffect(() => {
    const accent = theme === 'dark' ? season.accentDark : season.accentLight;
    const rgb = hexToRgb(accent);
    const root = document.documentElement.style;
    root.setProperty('--accent', accent);
    root.setProperty('--accent-soft', `rgba(${rgb}, ${theme === 'dark' ? 0.16 : 0.13})`);
    root.setProperty('--accent-glow', `rgba(${rgb}, ${theme === 'dark' ? 0.34 : 0.28})`);
  }, [season, theme]);

  const applyThemeWithTransition = (
    nextTheme: 'dark' | 'light',
    origin?: { x: number; y: number }
  ) => {
    if (nextTheme === theme) return;

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (!doc.startViewTransition) {
      setTheme(nextTheme);
      return;
    }

    const x = origin?.x ?? window.innerWidth / 2;
    const y = origin?.y ?? window.innerHeight / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = doc.startViewTransition(() => {
      document.documentElement.setAttribute('data-theme', nextTheme);
      setTheme(nextTheme);
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 560,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    });
  };

  const handleThemeToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    applyThemeWithTransition(theme === 'dark' ? 'light' : 'dark', {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <AmbientCanvas season={season} theme={theme} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <Navbar
          t={t}
          lang={lang}
          onLangChange={setLang}
          theme={theme}
          onThemeToggle={handleThemeToggle}
        />

        {/* Hero Section */}
        <section style={{ padding: '92px 0 40px', textAlign: 'center' }}>
          <div className="container" style={{ maxWidth: 920 }}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{ marginBottom: 24 }}
            >
              <span className="pill-badge">
                <Sparkles size={13} />
                {t.hero.badge}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              style={{
                fontSize: 'clamp(36px, 6vw, 66px)',
                fontWeight: 700,
                lineHeight: 1.12,
                letterSpacing: '-0.03em',
                marginBottom: 24,
              }}
            >
              <span>{t.hero.titleLine1}</span>
              <br />
              <span style={{ color: 'var(--accent)' }}>{t.hero.titleLine2}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              style={{
                fontSize: 'clamp(16px, 1.8vw, 19px)',
                color: 'var(--text-secondary)',
                maxWidth: 720,
                margin: '0 auto 36px',
                fontWeight: 300,
              }}
            >
              {t.hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 14,
                flexWrap: 'wrap',
                marginBottom: 26,
              }}
            >
              <a href="#macos-preview" className="btn-primary">
                {t.hero.primaryCta} <ArrowRight size={16} />
              </a>
              <a href="#capabilities" className="btn-secondary">
                {t.hero.secondaryCta}
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.34 }}
              style={{ fontSize: 12, color: 'var(--text-muted)', letterSpacing: '0.03em' }}
            >
              {t.hero.platforms}
            </motion.div>
          </div>
        </section>

        {/* Procedural Scroll Text Generation */}
        <ProceduralScrollText
          eyebrow={t.scrollManifesto.eyebrow}
          lines={t.scrollManifesto.lines}
        />

        {/* Interactive macOS Desktop Reference */}
        <MacOSAppShowcase
          t={t}
          lang={lang}
          theme={theme}
          onThemeSet={(next) => applyThemeWithTransition(next)}
          seasonId={seasonId}
          onSeasonChange={setSeasonId}
        />

        {/* Animated CLI Reference */}
        <CliTerminalShowcase lang={lang} />

        {/* Capabilities Grid */}
        <section id="capabilities" style={{ padding: '40px 0 110px' }}>
          <div className="container">
            <div style={{ maxWidth: 680, marginBottom: 44 }}>
              <span className="pill-badge" style={{ marginBottom: 14 }}>
                <Cpu size={13} /> {t.features.eyebrow}
              </span>
              <h2
                style={{
                  fontSize: 'clamp(28px, 3.8vw, 42px)',
                  fontWeight: 700,
                  letterSpacing: '-0.025em',
                  lineHeight: 1.18,
                  marginBottom: 12,
                }}
              >
                {t.features.title}
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: 16 }}>{t.features.subtitle}</p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: 18,
              }}
            >
              {t.features.items.map((item, idx) => (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="glass-panel"
                  style={{
                    borderRadius: 20,
                    padding: 26,
                    boxShadow: 'var(--shadow-card)',
                  }}
                >
                  <span
                    className="pill-badge"
                    style={{ fontSize: 11, padding: '4px 10px', marginBottom: 16 }}
                  >
                    {item.tag}
                  </span>
                  <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>{item.title}</h3>
                  <p style={{ fontSize: 14, color: 'var(--text-secondary)', fontWeight: 300 }}>
                    {item.desc}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Security Section */}
        <section id="security" style={{ padding: '20px 0 110px' }}>
          <div className="container">
            <div style={{ maxWidth: 680, marginBottom: 40 }}>
              <span className="pill-badge" style={{ marginBottom: 14 }}>
                <Shield size={13} /> {t.security.eyebrow}
              </span>
              <h2
                style={{
                  fontSize: 'clamp(28px, 3.8vw, 42px)',
                  fontWeight: 700,
                  letterSpacing: '-0.025em',
                  lineHeight: 1.18,
                  marginBottom: 12,
                }}
              >
                {t.security.title}
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: 16 }}>{t.security.subtitle}</p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                gap: 18,
              }}
            >
              {t.security.cards.map((card, idx) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  className="glass-panel"
                  style={{
                    borderRadius: 20,
                    padding: 26,
                    borderTop: '2px solid var(--accent)',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 12,
                      color: 'var(--accent)',
                      marginBottom: 12,
                      fontWeight: 600,
                    }}
                  >
                    {card.metric}
                  </div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>{card.title}</h3>
                  <p style={{ fontSize: 14, color: 'var(--text-secondary)', fontWeight: 300 }}>
                    {card.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing / Licensing */}
        <section id="pricing" style={{ padding: '20px 0 120px' }}>
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 48px' }}>
              <span className="pill-badge" style={{ marginBottom: 14 }}>
                {t.pricing.eyebrow}
              </span>
              <h2
                style={{
                  fontSize: 'clamp(28px, 3.8vw, 42px)',
                  fontWeight: 700,
                  letterSpacing: '-0.025em',
                  lineHeight: 1.18,
                  marginBottom: 12,
                }}
              >
                {t.pricing.title}
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: 16 }}>{t.pricing.subtitle}</p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                gap: 20,
                alignItems: 'stretch',
              }}
            >
              {t.pricing.plans.map((plan) => (
                <div
                  key={plan.name}
                  className="glass-panel"
                  style={{
                    borderRadius: 24,
                    padding: 30,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    border: plan.featured
                      ? '1.5px solid var(--accent)'
                      : '1px solid var(--border-subtle)',
                    boxShadow: plan.featured ? '0 20px 60px var(--accent-glow)' : 'var(--shadow-card)',
                  }}
                >
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>{plan.name}</div>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 12 }}>
                      <span style={{ fontSize: 38, fontWeight: 700, letterSpacing: '-0.03em' }}>
                        {plan.price}
                      </span>
                      <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{plan.period}</span>
                    </div>
                    <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 22 }}>
                      {plan.desc}
                    </p>

                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 11, marginBottom: 28 }}>
                      {plan.features.map((f) => (
                        <li
                          key={f}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 10,
                            fontSize: 13.5,
                            color: 'var(--text-primary)',
                          }}
                        >
                          <Check size={15} color="var(--accent)" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="mailto:sales@corevia.app?subject=Corevia%20License%20Inquiry"
                    className={plan.featured ? 'btn-primary' : 'btn-secondary'}
                    style={{ width: '100%' }}
                  >
                    {plan.cta}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer
          style={{
            borderTop: '1px solid var(--border-subtle)',
            padding: '40px 0',
            background: 'var(--bg-glass)',
          }}
        >
          <div
            className="container"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 16,
              fontSize: 13,
              color: 'var(--text-muted)',
            }}
          >
            <div>
              <div style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>
                Corevia
              </div>
              <div>{t.footer.tagline}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div>{t.footer.platforms}</div>
              <div>{t.footer.copyright}</div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
