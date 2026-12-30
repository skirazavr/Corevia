import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Briefcase,
  MessageSquare,
  Bell,
  Palette,
  Search,
  Check,
  X,
  Paperclip,
  Send,
  Sparkles,
  Lock,
  Moon,
  CheckCheck,
  FileSpreadsheet,
  ArrowLeft,
  ArrowRight,
  Package,
} from 'lucide-react';
import { Lang, Translations } from '../i18n/translations';
import { SEASONS, SeasonId } from '../data/seasons';

type TabId = 'dashboard' | 'deals' | 'chats' | 'notifications' | 'appearance';

interface MacOSAppShowcaseProps {
  t: Translations;
  lang: Lang;
  theme: 'dark' | 'light';
  onThemeSet: (theme: 'dark' | 'light') => void;
  seasonId: SeasonId;
  onSeasonChange: (id: SeasonId) => void;
}

export function MacOSAppShowcase({
  t,
  lang,
  theme,
  onThemeSet,
  seasonId,
  onSeasonChange,
}: MacOSAppShowcaseProps) {
  const [activeTab, setActiveTab] = useState<TabId>('appearance');
  const [seasonMode, setSeasonMode] = useState<'auto' | 'manual' | 'off'>('manual');
  const [headingStyle, setHeadingStyle] = useState<number>(3);
  const [chatFilter, setChatFilter] = useState<number>(0);
  const [notifFilter, setNotifFilter] = useState<number>(0);
  const [hoveredNotif, setHoveredNotif] = useState<number | null>(null);

  const tabs: Array<{ id: TabId; label: string; icon: typeof LayoutDashboard; badge?: string }> = [
    { id: 'dashboard', label: t.macosShowcase.tabs.dashboard, icon: LayoutDashboard },
    { id: 'deals', label: t.macosShowcase.tabs.deals, icon: Briefcase, badge: '9+' },
    { id: 'chats', label: t.macosShowcase.tabs.chats, icon: MessageSquare, badge: '3' },
    { id: 'notifications', label: t.macosShowcase.tabs.notifications, icon: Bell, badge: '99+' },
    { id: 'appearance', label: t.macosShowcase.tabs.appearance, icon: Palette },
  ];

  const seasonModeLabels =
    lang === 'ru'
      ? ['Авто', 'Вручную', 'Выкл']
      : lang === 'be'
        ? ['Аўта', 'Уручную', 'Выкл']
        : ['Auto', 'Manual', 'Off'];

  const headingStyles =
    lang === 'ru'
      ? ['Сезонный', 'Верхний свет', 'Мягкая тень', 'Тиснение', 'Чистый', 'Металлик', 'Свечение']
      : ['Seasonal', 'Top Light', 'Soft Shadow', 'Emboss', 'Clean', 'Metallic', 'Glow'];

  return (
    <section id="preview" style={{ padding: '40px 0 110px', position: 'relative' }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: 740, margin: '0 auto 44px' }}>
          <span className="pill-badge" style={{ marginBottom: 16 }}>
            {t.macosShowcase.eyebrow}
          </span>
          <h2
            style={{
              fontSize: 'clamp(28px, 4vw, 44px)',
              fontWeight: 700,
              letterSpacing: '-0.025em',
              lineHeight: 1.18,
              marginBottom: 14,
            }}
          >
            {t.macosShowcase.title}
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 16 }}>
            {t.macosShowcase.subtitle}
          </p>
        </div>

        {/* Window Frame */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel"
          style={{
            borderRadius: 20,
            overflow: 'hidden',
            boxShadow: 'var(--shadow-window)',
            border: '1px solid var(--border-medium)',
            background: 'var(--bg-surface)',
          }}
        >
          {/* Titlebar */}
          <div
            style={{
              height: 44,
              padding: '0 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid var(--border-subtle)',
              background: 'var(--bg-glass-strong)',
              gap: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 96 }}>
              <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57' }} />
              <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#febc2e' }} />
              <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#28c840' }} />
            </div>

            <div
              style={{
                flex: '0 1 360px',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '5px 12px',
                borderRadius: 9,
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-muted)',
                fontSize: 12,
              }}
            >
              <Search size={13} />
              <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {t.macosShowcase.searchPlaceholder}
              </span>
              <kbd
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  padding: '2px 6px',
                  borderRadius: 6,
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                ⌘K
              </kbd>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                minWidth: 96,
                justifyContent: 'flex-end',
                fontSize: 11,
                color: 'var(--text-muted)',
              }}
            >
              <Lock size={12} color="var(--success)" />
              <span style={{ fontFamily: 'var(--font-mono)' }}>GPU · 120fps</span>
            </div>
          </div>

          {/* App Body */}
          <div className="macos-body-grid">
            {/* Sidebar */}
            <aside
              style={{
                borderRight: '1px solid var(--border-subtle)',
                background: 'var(--bg-glass)',
                padding: '14px 10px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 16,
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      style={{
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: '9px 11px',
                        borderRadius: 10,
                        border: 'none',
                        background: 'transparent',
                        color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                        fontSize: 13,
                        fontWeight: active ? 600 : 400,
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      {active && (
                        <motion.span
                          layoutId="macos-sidebar-active"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          style={{
                            position: 'absolute',
                            inset: 0,
                            borderRadius: 10,
                            background: 'var(--accent-soft)',
                            border: '1px solid color-mix(in srgb, var(--accent) 42%, transparent)',
                            zIndex: 0,
                          }}
                        />
                      )}
                      <Icon
                        size={16}
                        style={{
                          position: 'relative',
                          zIndex: 1,
                          color: active ? 'var(--accent)' : 'var(--text-secondary)',
                        }}
                      />
                      <span style={{ position: 'relative', zIndex: 1, flex: 1 }}>{tab.label}</span>
                      {tab.badge && (
                        <span
                          style={{
                            position: 'relative',
                            zIndex: 1,
                            fontSize: 10,
                            fontWeight: 700,
                            padding: '2px 6px',
                            borderRadius: 7,
                            background: active ? 'var(--accent)' : 'var(--bg-elevated)',
                            color: active ? 'var(--text-on-accent)' : 'var(--text-secondary)',
                            border: active ? 'none' : '1px solid var(--border-subtle)',
                          }}
                        >
                          {tab.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Bottom TeamSignalGlyph */}
              <div
                style={{
                  padding: '9px 11px',
                  borderRadius: 11,
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <div style={{ position: 'relative', width: 22, height: 22, display: 'grid', placeItems: 'center' }}>
                  <motion.span
                    animate={{ scale: [1, 1.85, 1], opacity: [0.55, 0, 0.55] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                    style={{
                      position: 'absolute',
                      width: 13,
                      height: 13,
                      borderRadius: '50%',
                      border: '1.5px solid var(--success)',
                    }}
                  />
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: '50%',
                      background: 'var(--success)',
                      boxShadow: '0 0 10px var(--success)',
                    }}
                  />
                </div>
                <div style={{ fontSize: 12, lineHeight: 1.25 }}>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>14 {t.macosShowcase.onlineLabel}</div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Live Sync · TLS</div>
                </div>
              </div>
            </aside>

            {/* Main Viewport */}
            <div style={{ padding: '20px 22px', minHeight: 520, position: 'relative', overflow: 'hidden' }}>
              <AnimatePresence mode="wait">
                {activeTab === 'appearance' && (
                  <motion.div
                    key="appearance"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24 }}
                    style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
                  >
                    {/* Theme Mode Card (Exact 3 cards: Dark / Light / Auto) */}
                    <div
                      style={{
                        padding: 16,
                        borderRadius: 14,
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>
                        {lang === 'ru' ? 'Тема оформления' : lang === 'be' ? 'Тэма афармлення' : 'Theme Mode'}
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                        {(['dark', 'light', 'auto'] as const).map((mode) => {
                          const selected = (mode === 'dark' && theme === 'dark') || (mode === 'light' && theme === 'light');
                          return (
                            <button
                              key={mode}
                              type="button"
                              onClick={() => onThemeSet(mode === 'light' ? 'light' : 'dark')}
                              style={{
                                position: 'relative',
                                padding: 11,
                                borderRadius: 11,
                                border: selected
                                  ? '1.5px solid var(--accent)'
                                  : '1px solid var(--border-subtle)',
                                background:
                                  mode === 'dark'
                                    ? '#151416'
                                    : mode === 'light'
                                      ? '#f5f2ed'
                                      : 'linear-gradient(115deg, #151416 50%, #f5f2ed 50%)',
                                color: mode === 'light' ? '#1a1715' : '#f2eee9',
                                cursor: 'pointer',
                                textAlign: 'center',
                              }}
                            >
                              {selected && (
                                <span
                                  style={{
                                    position: 'absolute',
                                    top: 6,
                                    right: 6,
                                    width: 16,
                                    height: 16,
                                    borderRadius: 5,
                                    background: 'var(--accent)',
                                    color: 'var(--text-on-accent)',
                                    display: 'grid',
                                    placeItems: 'center',
                                  }}
                                >
                                  <Check size={10} strokeWidth={3} />
                                </span>
                              )}
                              <div
                                style={{
                                  height: 36,
                                  borderRadius: 7,
                                  border: '1px solid rgba(128,128,128,0.2)',
                                  marginBottom: 8,
                                }}
                              />
                              <div
                                style={{
                                  fontSize: 11.5,
                                  fontWeight: 600,
                                  color: mode === 'auto' ? 'var(--text-primary)' : undefined,
                                }}
                              >
                                {mode === 'dark'
                                  ? lang === 'ru' ? 'Тёмная' : 'Dark'
                                  : mode === 'light'
                                    ? lang === 'ru' ? 'Светлая' : 'Light'
                                    : lang === 'ru' ? 'Авто' : 'Auto'}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Seasonal Themes Card */}
                    <div
                      style={{
                        padding: 16,
                        borderRadius: 14,
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginBottom: 12,
                          gap: 10,
                        }}
                      >
                        <div style={{ fontSize: 14, fontWeight: 600 }}>
                          {lang === 'ru' ? 'Сезонная тема' : 'Seasonal Theme'}
                        </div>

                        <div
                          style={{
                            display: 'inline-flex',
                            padding: 3,
                            borderRadius: 9,
                            background: 'var(--bg-surface)',
                            border: '1px solid var(--border-subtle)',
                          }}
                        >
                          {(['auto', 'manual', 'off'] as const).map((m, idx) => {
                            const active = seasonMode === m;
                            return (
                              <button
                                key={m}
                                type="button"
                                onClick={() => {
                                  setSeasonMode(m);
                                  if (m === 'off') onSeasonChange('default');
                                }}
                                style={{
                                  position: 'relative',
                                  zIndex: 1,
                                  border: 'none',
                                  background: 'transparent',
                                  color: active ? 'var(--text-on-accent)' : 'var(--text-secondary)',
                                  fontSize: 11,
                                  fontWeight: 600,
                                  padding: '4px 10px',
                                  borderRadius: 7,
                                  cursor: 'pointer',
                                }}
                              >
                                {active && (
                                  <motion.span
                                    layoutId="season-mode-pill"
                                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                    style={{
                                      position: 'absolute',
                                      inset: 0,
                                      borderRadius: 7,
                                      background: 'var(--accent)',
                                      zIndex: -1,
                                    }}
                                  />
                                )}
                                {seasonModeLabels[idx]}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="season-grid">
                        {SEASONS.slice(1).map((s) => {
                          const selected = seasonId === s.id;
                          const grad = theme === 'dark' ? s.gradientDark : s.gradientLight;
                          const accent = theme === 'dark' ? s.accentDark : s.accentLight;
                          return (
                            <button
                              key={s.id}
                              type="button"
                              onClick={() => {
                                setSeasonMode('manual');
                                onSeasonChange(s.id);
                              }}
                              style={{
                                position: 'relative',
                                padding: '10px 12px',
                                borderRadius: 10,
                                border: selected
                                  ? `1.5px solid ${accent}`
                                  : '1px solid var(--border-subtle)',
                                background: `linear-gradient(110deg, ${grad[0]}, ${grad[1]})`,
                                color: theme === 'dark' ? '#f5f2ee' : '#1b1816',
                                fontSize: 11.5,
                                fontWeight: selected ? 600 : 500,
                                textAlign: 'left',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                              }}
                            >
                              <span>{s.label[lang]}</span>
                              <span
                                style={{
                                  width: 9,
                                  height: 9,
                                  borderRadius: '50%',
                                  background: accent,
                                }}
                              />
                              {selected && (
                                <span
                                  style={{
                                    position: 'absolute',
                                    top: 4,
                                    right: 4,
                                    width: 13,
                                    height: 13,
                                    borderRadius: 4,
                                    background: accent,
                                    color: '#141210',
                                    display: 'grid',
                                    placeItems: 'center',
                                  }}
                                >
                                  <Check size={8} strokeWidth={3} />
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Heading Style Card (Exact match to Settings -> Appearance) */}
                    <div
                      style={{
                        padding: 16,
                        borderRadius: 14,
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 10 }}>
                        {lang === 'ru' ? 'Стиль заголовков' : 'Heading Style'}
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 8 }}>
                        {headingStyles.map((label, idx) => {
                          const active = headingStyle === idx;
                          return (
                            <button
                              key={label}
                              type="button"
                              onClick={() => setHeadingStyle(idx)}
                              style={{
                                padding: '9px 8px',
                                borderRadius: 10,
                                border: active
                                  ? '1.5px solid var(--accent)'
                                  : '1px solid var(--border-subtle)',
                                background: active ? 'var(--accent-soft)' : 'var(--bg-surface)',
                                color: 'var(--text-primary)',
                                cursor: 'pointer',
                                textAlign: 'center',
                              }}
                            >
                              <div style={{ fontSize: 13, fontWeight: 700 }}>Corevia</div>
                              <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>{label}</div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'dashboard' && (
                  <motion.div
                    key="dashboard"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24 }}
                    style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
                  >
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
                      {[
                        { label: lang === 'ru' ? 'Выручка (месяц)' : 'Monthly Revenue', val: '$148,420', delta: '+18.4%' },
                        { label: lang === 'ru' ? 'Активные сделки' : 'Active Deals', val: '42', delta: '+6' },
                        { label: lang === 'ru' ? 'Конверсия КП' : 'Quote Win Rate', val: '68.2%', delta: '+4.1%' },
                        { label: lang === 'ru' ? 'Задачи на сегодня' : 'Tasks Today', val: '11', delta: '3 urgent' },
                      ].map((kpi) => (
                        <div
                          key={kpi.label}
                          style={{
                            padding: 15,
                            borderRadius: 12,
                            background: 'var(--bg-elevated)',
                            border: '1px solid var(--border-subtle)',
                          }}
                        >
                          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>{kpi.label}</div>
                          <div style={{ fontSize: 21, fontWeight: 700, marginBottom: 4 }}>{kpi.val}</div>
                          <div style={{ fontSize: 11, color: 'var(--success)', fontWeight: 600 }}>{kpi.delta}</div>
                        </div>
                      ))}
                    </div>

                    <div
                      style={{
                        padding: 16,
                        borderRadius: 14,
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 14 }}>
                        {lang === 'ru' ? 'Динамика закрытых сделок' : 'Closed Deals Momentum'}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 160 }}>
                        {[42, 58, 49, 71, 66, 84, 79, 94, 88, 100].map((h, i) => (
                          <motion.div
                            key={i}
                            initial={{ height: 0 }}
                            animate={{ height: `${h}%` }}
                            transition={{ duration: 0.5, delay: i * 0.04 }}
                            style={{
                              flex: 1,
                              borderRadius: '6px 6px 3px 3px',
                              background:
                                i >= 8
                                  ? 'var(--accent)'
                                  : 'color-mix(in srgb, var(--accent) 34%, var(--bg-surface))',
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'deals' && (
                  <motion.div
                    key="deals"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24 }}
                    style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                      <div style={{ fontSize: 15, fontWeight: 700 }}>
                        {lang === 'ru' ? 'Воронка сделок' : 'Deals Pipeline'}
                      </div>
                      <button type="button" className="cv-chip active">
                        <FileSpreadsheet size={12} /> Export .xlsx
                      </button>
                    </div>
                    {[
                      { id: '#26.7247', client: 'Helios Packaging B.V.', stage: 'NEGOTIATION', amount: '$24,900', color: 'var(--warning)' },
                      { id: '#26.7246', client: 'Solstice Materials OÜ', stage: 'WON', amount: '$41,250', color: 'var(--success)' },
                      { id: '#26.7245', client: 'Cobalt Dynamics s.r.o.', stage: 'PROPOSAL', amount: '$18,440', color: 'var(--accent)' },
                      { id: '#26.7241', client: 'Nordic Timber Logistics', stage: 'QUALIFIED', amount: '$12,800', color: '#5bb8e8' },
                    ].map((deal) => (
                      <div
                        key={deal.id}
                        style={{
                          padding: '13px 15px',
                          borderRadius: 12,
                          background: 'var(--bg-elevated)',
                          border: '1px solid var(--border-subtle)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 12,
                        }}
                      >
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 600 }}>
                            {deal.client}{' '}
                            <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>{deal.id}</span>
                          </div>
                          <div style={{ fontSize: 11, color: deal.color, fontWeight: 600, marginTop: 2 }}>
                            {deal.stage}
                          </div>
                        </div>
                        <div style={{ fontSize: 15, fontWeight: 700 }}>{deal.amount}</div>
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeTab === 'chats' && (
                  <motion.div
                    key="chats"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24 }}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '190px 1fr 165px',
                      gap: 12,
                      height: 460,
                    }}
                  >
                    {/* Left: Search + Filters + Thread List */}
                    <div
                      style={{
                        borderRadius: 12,
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border-subtle)',
                        padding: 10,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                          {['Все', 'Новые', 'Группы'].map((f, idx) => (
                            <button
                              key={f}
                              type="button"
                              onClick={() => setChatFilter(idx)}
                              className={`cv-chip ${chatFilter === idx ? 'active' : ''}`}
                              style={{ padding: '3px 7px', fontSize: 10.5 }}
                            >
                              {f}
                            </button>
                          ))}
                        </div>
                        <div
                          style={{
                            padding: '9px',
                            borderRadius: 10,
                            background: 'var(--accent-soft)',
                            border: '1px solid color-mix(in srgb, var(--accent) 42%, transparent)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                          }}
                        >
                          <span
                            style={{
                              width: 28,
                              height: 28,
                              borderRadius: 8,
                              background: 'var(--bg-surface)',
                              display: 'grid',
                              placeItems: 'center',
                              fontSize: 11,
                              fontWeight: 700,
                            }}
                          >
                            D
                          </span>
                          <div style={{ minWidth: 0 }}>
                            <div style={{ fontSize: 12, fontWeight: 600 }}>daniil</div>
                            <div style={{ fontSize: 10, color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                              security-architecture.svg
                            </div>
                          </div>
                        </div>
                      </div>

                      <div
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: '50%',
                          background: 'var(--accent-soft)',
                          border: '1px solid var(--accent)',
                          display: 'grid',
                          placeItems: 'center',
                          color: 'var(--accent)',
                        }}
                      >
                        <Sparkles size={15} />
                      </div>
                    </div>

                    {/* Center: Conversation */}
                    <div
                      style={{
                        borderRadius: 12,
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border-subtle)',
                        padding: 12,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          paddingBottom: 10,
                          borderBottom: '1px solid var(--border-subtle)',
                        }}
                      >
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 600 }}>daniil</div>
                          <div style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>@daniil · Пользователь</div>
                        </div>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <span className="cv-chip" style={{ fontSize: 10.5, padding: '4px 8px' }}>Сводка ИИ</span>
                          <span className="cv-chip active" style={{ fontSize: 10.5, padding: '4px 8px' }}>Детали</span>
                        </div>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '12px 0' }}>
                        <div style={{ alignSelf: 'center', fontSize: 10, color: 'var(--text-muted)', padding: '2px 8px', borderRadius: 6, background: 'var(--bg-surface)' }}>
                          26 декабря
                        </div>
                        <div
                          style={{
                            alignSelf: 'flex-end',
                            padding: '8px 12px',
                            borderRadius: 11,
                            background: 'var(--accent-soft)',
                            border: '1px solid color-mix(in srgb, var(--accent) 35%, transparent)',
                            fontSize: 12,
                          }}
                        >
                          Привет!
                        </div>
                        <div
                          style={{
                            alignSelf: 'flex-end',
                            padding: '8px 12px',
                            borderRadius: 11,
                            background: 'var(--accent-soft)',
                            border: '1px solid color-mix(in srgb, var(--accent) 35%, transparent)',
                            fontSize: 11.5,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                          }}
                        >
                          <span className="cv-chip active" style={{ fontSize: 9.5, padding: '2px 6px' }}>SVG</span>
                          <span>security-architecture.svg</span>
                          <span style={{ color: 'var(--text-muted)', fontSize: 10 }}>5.9 КБ</span>
                        </div>
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          padding: '8px 11px',
                          borderRadius: 10,
                          background: 'var(--bg-surface)',
                          border: '1px solid var(--border-subtle)',
                          color: 'var(--text-muted)',
                          fontSize: 11.5,
                        }}
                      >
                        <Paperclip size={13} />
                        <span style={{ flex: 1 }}>Написать сообщение...</span>
                        <Send size={13} color="var(--accent)" />
                      </div>
                    </div>

                    {/* Right: Details Panel */}
                    <div
                      style={{
                        borderRadius: 12,
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border-subtle)',
                        padding: 12,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 12,
                      }}
                    >
                      <div style={{ textAlign: 'center' }}>
                        <div
                          style={{
                            width: 38,
                            height: 38,
                            borderRadius: 10,
                            background: 'var(--bg-surface)',
                            border: '1px solid var(--border-subtle)',
                            display: 'grid',
                            placeItems: 'center',
                            margin: '0 auto 6px',
                            fontWeight: 700,
                          }}
                        >
                          D
                        </div>
                        <div style={{ fontSize: 12.5, fontWeight: 600 }}>daniil</div>
                        <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>@daniil · Пользователь</div>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, borderTop: '1px solid var(--border-subtle)', paddingTop: 10 }}>
                        <span style={{ color: 'var(--text-muted)' }}>Сообщений</span>
                        <span style={{ color: 'var(--accent)', fontWeight: 700 }}>3</span>
                      </div>

                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Общие файлы</div>
                      <div
                        style={{
                          padding: 8,
                          borderRadius: 8,
                          background: 'var(--bg-surface)',
                          border: '1px solid var(--border-subtle)',
                          fontSize: 10.5,
                        }}
                      >
                        <div style={{ fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis' }}>security-architecture.svg</div>
                        <div style={{ color: 'var(--text-muted)', fontSize: 9.5 }}>5.9 КБ</div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'notifications' && (
                  <motion.div
                    key="notifications"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24 }}
                    style={{ display: 'flex', flexDirection: 'column', gap: 11 }}
                  >
                    {/* Header Row */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: 16, fontWeight: 700 }}>Уведомления</span>
                        <span className="cv-chip active" style={{ padding: '2px 8px', fontSize: 11 }}>99+</span>
                      </div>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button type="button" className="cv-chip"><Moon size={12} /> Тихий</button>
                        <button type="button" className="cv-chip"><CheckCheck size={12} /> Прочитать все</button>
                      </div>
                    </div>

                    {/* Filter Chips */}
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {['Все', 'Новые', 'Финансы', 'Чаты', 'Задачи'].map((f, idx) => (
                        <button
                          key={f}
                          type="button"
                          onClick={() => setNotifFilter(idx)}
                          className={`cv-chip ${notifFilter === idx ? 'active' : ''}`}
                        >
                          {f}
                        </button>
                      ))}
                    </div>

                    {/* Notification Cards */}
                    {[
                      {
                        icon: Bell,
                        title: 'Повторная продажа',
                        body: 'Клиент «Cobalt Dynamics s.r.o.» оформил повторный заказ #26.7245',
                        time: '26.12',
                      },
                      {
                        icon: Package,
                        title: 'Назначен новый заказ',
                        body: 'Вам назначен заказ #26.7247 (Helios Packaging B.V., Сумма: 209.30)',
                        time: '26.12',
                      },
                      {
                        icon: Bell,
                        title: 'Повторная продажа',
                        body: 'Клиент «Solstice Materials OÜ» оформил повторный заказ #26.7246',
                        time: '26.12',
                      },
                    ].map((n, idx) => {
                      const hovered = hoveredNotif === idx;
                      const Icon = n.icon;
                      return (
                        <div
                          key={idx}
                          onMouseEnter={() => setHoveredNotif(idx)}
                          onMouseLeave={() => setHoveredNotif(null)}
                          style={{
                            padding: '12px 14px',
                            borderRadius: 12,
                            background: 'var(--bg-elevated)',
                            border: '1px solid var(--border-subtle)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 12,
                            cursor: 'pointer',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <div
                              style={{
                                width: 34,
                                height: 34,
                                borderRadius: 9,
                                background: 'var(--accent-soft)',
                                border: '1px solid color-mix(in srgb, var(--accent) 35%, transparent)',
                                display: 'grid',
                                placeItems: 'center',
                                color: 'var(--accent)',
                                flexShrink: 0,
                              }}
                            >
                              <Icon size={15} />
                            </div>
                            <div>
                              <div style={{ fontSize: 13, fontWeight: 600 }}>{n.title}</div>
                              <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', marginTop: 2 }}>
                                {n.body}
                              </div>
                            </div>
                          </div>

                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{n.time}</span>
                            <motion.div
                              initial={false}
                              animate={{ width: hovered ? 42 : 0, opacity: hovered ? 1 : 0 }}
                              transition={{ duration: 0.2 }}
                              style={{ display: 'flex', alignItems: 'center', gap: 8, overflow: 'hidden' }}
                            >
                              <Check size={15} color="var(--success)" />
                              <X size={15} color="var(--danger)" />
                            </motion.div>
                          </div>
                        </div>
                      );
                    })}

                    {/* Pagination Footer */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingTop: 6,
                        fontSize: 12,
                        color: 'var(--text-muted)',
                      }}
                    >
                      <button type="button" className="cv-chip" style={{ padding: '5px 9px' }}>
                        <ArrowLeft size={13} />
                      </button>
                      <span>1 / 886</span>
                      <button type="button" className="cv-chip" style={{ padding: '5px 9px' }}>
                        <ArrowRight size={13} />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
