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
  ShieldCheck,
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

  return (
    <section id="macos-preview" style={{ padding: '40px 0 110px', position: 'relative' }}>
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

        {/* macOS Window Frame */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel"
          style={{
            borderRadius: 22,
            overflow: 'hidden',
            boxShadow: 'var(--shadow-window)',
            border: '1px solid var(--border-medium)',
            background: 'var(--bg-surface)',
          }}
        >
          {/* macOS Titlebar */}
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
            {/* Traffic Lights */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 96 }}>
              <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57' }} />
              <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#febc2e' }} />
              <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#28c840' }} />
            </div>

            {/* Global Search Bar (⌘K) */}
            <div
              style={{
                flex: '0 1 360px',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '5px 12px',
                borderRadius: 10,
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

            {/* Right Status */}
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
              <span style={{ fontFamily: 'var(--font-mono)' }}>wgpu · 120fps</span>
            </div>
          </div>

          {/* App Body: Sidebar + Content */}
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
                        padding: '10px 12px',
                        borderRadius: 12,
                        border: 'none',
                        background: 'transparent',
                        color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                        fontSize: 13,
                        fontWeight: active ? 600 : 400,
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'color 200ms ease',
                      }}
                    >
                      {active && (
                        <motion.span
                          layoutId="macos-sidebar-active"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          style={{
                            position: 'absolute',
                            inset: 0,
                            borderRadius: 12,
                            background: 'var(--accent-soft)',
                            border: '1px solid color-mix(in srgb, var(--accent) 30%, transparent)',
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
                            padding: '2px 7px',
                            borderRadius: 999,
                            background: active ? 'var(--accent)' : 'var(--bg-elevated)',
                            color: active ? 'var(--text-on-accent)' : 'var(--text-secondary)',
                          }}
                        >
                          {tab.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Bottom TeamSignalGlyph (exact match to Corevia Desktop) */}
              <div
                style={{
                  padding: '10px 12px',
                  borderRadius: 14,
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <div style={{ position: 'relative', width: 24, height: 24, display: 'grid', placeItems: 'center' }}>
                  <motion.span
                    animate={{ scale: [1, 1.8, 1], opacity: [0.55, 0, 0.55] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                    style={{
                      position: 'absolute',
                      width: 14,
                      height: 14,
                      borderRadius: '50%',
                      border: '1.5px solid var(--success)',
                    }}
                  />
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      background: 'var(--success)',
                      boxShadow: '0 0 10px var(--success)',
                    }}
                  />
                </div>
                <div style={{ fontSize: 12, lineHeight: 1.25 }}>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>14 {t.macosShowcase.onlineLabel}</div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>STOMP WS · TLS</div>
                </div>
              </div>
            </aside>

            {/* Main Viewport */}
            <div style={{ padding: '22px 24px', minHeight: 500, position: 'relative', overflow: 'hidden' }}>
              <AnimatePresence mode="wait">
                {activeTab === 'appearance' && (
                  <motion.div
                    key="appearance"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    style={{ display: 'flex', flexDirection: 'column', gap: 18 }}
                  >
                    {/* Theme Mode Card */}
                    <div
                      style={{
                        padding: 18,
                        borderRadius: 16,
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 14 }}>
                        {lang === 'ru' ? 'Тема оформления' : lang === 'be' ? 'Тэма афармлення' : 'Theme Mode'}
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
                        {(['dark', 'light'] as const).map((mode) => {
                          const selected = theme === mode;
                          return (
                            <button
                              key={mode}
                              type="button"
                              onClick={() => onThemeSet(mode)}
                              style={{
                                position: 'relative',
                                padding: 14,
                                borderRadius: 14,
                                border: selected
                                  ? '1.5px solid var(--accent)'
                                  : '1px solid var(--border-subtle)',
                                background: mode === 'dark' ? '#161412' : '#f7f4f0',
                                color: mode === 'dark' ? '#f2eee9' : '#1a1715',
                                cursor: 'pointer',
                                textAlign: 'left',
                                transition: 'border-color 220ms ease, transform 220ms ease',
                              }}
                            >
                              {selected && (
                                <span
                                  style={{
                                    position: 'absolute',
                                    top: 10,
                                    right: 10,
                                    width: 18,
                                    height: 18,
                                    borderRadius: 6,
                                    background: 'var(--accent)',
                                    color: 'var(--text-on-accent)',
                                    display: 'grid',
                                    placeItems: 'center',
                                  }}
                                >
                                  <Check size={12} strokeWidth={3} />
                                </span>
                              )}
                              <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
                                <span
                                  style={{
                                    width: 28,
                                    height: 28,
                                    borderRadius: 8,
                                    background: mode === 'dark' ? '#25211e' : '#e9e2da',
                                  }}
                                />
                                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 5, justifyContent: 'center' }}>
                                  <span
                                    style={{
                                      height: 6,
                                      width: '60%',
                                      borderRadius: 4,
                                      background: mode === 'dark' ? '#3a342f' : '#d5ccc3',
                                    }}
                                  />
                                  <span
                                    style={{
                                      height: 5,
                                      width: '40%',
                                      borderRadius: 4,
                                      background: 'var(--accent)',
                                    }}
                                  />
                                </div>
                              </div>
                              <div style={{ fontSize: 12, fontWeight: 600 }}>
                                {mode === 'dark'
                                  ? lang === 'ru'
                                    ? 'Тёмная'
                                    : lang === 'be'
                                      ? 'Цёмная'
                                      : 'Dark'
                                  : lang === 'ru'
                                    ? 'Светлая'
                                    : lang === 'be'
                                      ? 'Светлая'
                                      : 'Light'}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Seasonal Themes Card */}
                    <div
                      style={{
                        padding: 18,
                        borderRadius: 16,
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginBottom: 14,
                          gap: 12,
                          flexWrap: 'wrap',
                        }}
                      >
                        <div style={{ fontSize: 14, fontWeight: 600 }}>
                          {lang === 'ru'
                            ? 'Сезонная тема (WGSL)'
                            : lang === 'be'
                              ? 'Сезонная тэма (WGSL)'
                              : 'Seasonal Theme (WGSL)'}
                        </div>

                        {/* SlidingSegmentTray */}
                        <div
                          style={{
                            display: 'inline-flex',
                            padding: 3,
                            borderRadius: 11,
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
                                  padding: '5px 11px',
                                  borderRadius: 8,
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
                                      borderRadius: 8,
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

                      {/* 12 Season Swatches */}
                      <div className="season-grid">
                        {SEASONS.map((s) => {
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
                                padding: '12px 14px',
                                borderRadius: 12,
                                border: selected
                                  ? `1.5px solid ${accent}`
                                  : '1px solid var(--border-subtle)',
                                background: `linear-gradient(125deg, ${grad[0]}, ${grad[1]})`,
                                color: theme === 'dark' ? '#f5f2ee' : '#1b1816',
                                fontSize: 12,
                                fontWeight: selected ? 600 : 500,
                                textAlign: 'left',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                transition: 'transform 180ms ease, border-color 200ms ease',
                              }}
                            >
                              <span>{s.label[lang]}</span>
                              <span
                                style={{
                                  width: 10,
                                  height: 10,
                                  borderRadius: '50%',
                                  background: accent,
                                  boxShadow: selected ? `0 0 10px ${accent}` : 'none',
                                }}
                              />
                              {selected && (
                                <span
                                  style={{
                                    position: 'absolute',
                                    top: 5,
                                    right: 5,
                                    width: 14,
                                    height: 14,
                                    borderRadius: 4,
                                    background: accent,
                                    color: '#141210',
                                    display: 'grid',
                                    placeItems: 'center',
                                  }}
                                >
                                  <Check size={9} strokeWidth={3} />
                                </span>
                              )}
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
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28 }}
                    style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
                  >
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12 }}>
                      {[
                        { label: lang === 'ru' ? 'Выручка (месяц)' : 'Monthly Revenue', val: '$148,420', delta: '+18.4%' },
                        { label: lang === 'ru' ? 'Активные сделки' : 'Active Deals', val: '42', delta: '+6' },
                        { label: lang === 'ru' ? 'Конверсия КП' : 'Quote Win Rate', val: '68.2%', delta: '+4.1%' },
                        { label: lang === 'ru' ? 'Задачи на сегодня' : 'Tasks Today', val: '11', delta: '3 urgent' },
                      ].map((kpi) => (
                        <div
                          key={kpi.label}
                          style={{
                            padding: 16,
                            borderRadius: 14,
                            background: 'var(--bg-elevated)',
                            border: '1px solid var(--border-subtle)',
                          }}
                        >
                          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>{kpi.label}</div>
                          <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>{kpi.val}</div>
                          <div style={{ fontSize: 11, color: 'var(--success)', fontWeight: 600 }}>{kpi.delta}</div>
                        </div>
                      ))}
                    </div>

                    <div
                      style={{
                        padding: 18,
                        borderRadius: 16,
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 14 }}>
                        {lang === 'ru' ? 'Динамика закрытых сделок' : 'Closed Deals Momentum'}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 140 }}>
                        {[42, 58, 49, 71, 66, 84, 79, 94, 88, 100].map((h, i) => (
                          <motion.div
                            key={i}
                            initial={{ height: 0 }}
                            animate={{ height: `${h}%` }}
                            transition={{ duration: 0.55, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                            style={{
                              flex: 1,
                              borderRadius: '8px 8px 4px 4px',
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
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28 }}
                    style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                      <div style={{ fontSize: 15, fontWeight: 700 }}>
                        {lang === 'ru' ? 'Воронка сделок' : 'Deals Pipeline'}
                      </div>
                      <span className="pill-badge" style={{ fontSize: 11 }}>
                        <FileSpreadsheet size={12} /> Export .xlsx
                      </span>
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
                          padding: '14px 16px',
                          borderRadius: 14,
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
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28 }}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '200px 1fr',
                      gap: 14,
                      height: 440,
                    }}
                  >
                    {/* Chat List */}
                    <div
                      style={{
                        borderRadius: 14,
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border-subtle)',
                        padding: 12,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {[
                          { name: 'daniil', msg: 'security-architecture.svg', active: true },
                          { name: 'Sales Core', msg: 'КП отправлено клиенту', active: false },
                          { name: 'AI Fox', msg: 'Сводка по Q4 готова', active: false },
                        ].map((c) => (
                          <div
                            key={c.name}
                            style={{
                              padding: '10px',
                              borderRadius: 10,
                              background: c.active ? 'var(--accent-soft)' : 'transparent',
                              border: c.active
                                ? '1px solid color-mix(in srgb, var(--accent) 30%, transparent)'
                                : '1px solid transparent',
                            }}
                          >
                            <div style={{ fontSize: 12, fontWeight: 600 }}>{c.name}</div>
                            <div
                              style={{
                                fontSize: 11,
                                color: 'var(--text-muted)',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                              }}
                            >
                              {c.msg}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          padding: '8px 10px',
                          borderRadius: 12,
                          background: 'var(--accent-soft)',
                          color: 'var(--accent)',
                          fontSize: 11,
                          fontWeight: 600,
                        }}
                      >
                        <Sparkles size={14} /> Holographic AI Fox
                      </div>
                    </div>

                    {/* Active Chat */}
                    <div
                      style={{
                        borderRadius: 14,
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border-subtle)',
                        padding: 14,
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
                          <div style={{ fontSize: 11, color: 'var(--success)' }}>AES-256-GCM · E2EE</div>
                        </div>
                        <span className="pill-badge" style={{ fontSize: 10, padding: '4px 10px' }}>
                          <ShieldCheck size={12} /> Verified
                        </span>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '14px 0' }}>
                        <div
                          style={{
                            alignSelf: 'flex-end',
                            padding: '10px 14px',
                            borderRadius: '14px 14px 4px 14px',
                            background: 'var(--accent-soft)',
                            border: '1px solid color-mix(in srgb, var(--accent) 30%, transparent)',
                            fontSize: 12,
                          }}
                        >
                          Привет! Отправил схему безопасности для релиза macOS.
                        </div>
                        <div
                          style={{
                            alignSelf: 'flex-end',
                            padding: '10px 14px',
                            borderRadius: '14px 14px 4px 14px',
                            background: 'var(--bg-surface)',
                            border: '1px solid var(--border-subtle)',
                            fontSize: 12,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 10,
                          }}
                        >
                          <span className="pill-badge" style={{ fontSize: 10, padding: '2px 7px' }}>
                            SVG
                          </span>
                          <span>security-architecture.svg</span>
                          <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>5.9 KB</span>
                        </div>
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 10,
                          padding: '9px 12px',
                          borderRadius: 12,
                          background: 'var(--bg-surface)',
                          border: '1px solid var(--border-subtle)',
                          color: 'var(--text-muted)',
                          fontSize: 12,
                        }}
                      >
                        <Paperclip size={14} />
                        <span style={{ flex: 1 }}>
                          {lang === 'ru' ? 'Написать зашифрованное сообщение...' : 'Write an encrypted message...'}
                        </span>
                        <Send size={14} color="var(--accent)" />
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'notifications' && (
                  <motion.div
                    key="notifications"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28 }}
                    style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: 10,
                      }}
                    >
                      <div style={{ display: 'flex', gap: 6 }}>
                        {['Все', 'Новые', 'Финансы', 'Чаты'].map((f, idx) => (
                          <button
                            key={f}
                            type="button"
                            onClick={() => setNotifFilter(idx)}
                            style={{
                              padding: '5px 12px',
                              borderRadius: 10,
                              border:
                                notifFilter === idx
                                  ? '1px solid var(--accent)'
                                  : '1px solid var(--border-subtle)',
                              background: notifFilter === idx ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                              color: notifFilter === idx ? 'var(--accent)' : 'var(--text-secondary)',
                              fontSize: 12,
                              cursor: 'pointer',
                            }}
                          >
                            {f}
                          </button>
                        ))}
                      </div>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <span className="pill-badge" style={{ fontSize: 11 }}>
                          <Moon size={11} /> Тихий
                        </span>
                        <span className="pill-badge" style={{ fontSize: 11 }}>
                          <CheckCheck size={11} /> Прочитать все
                        </span>
                      </div>
                    </div>

                    {[
                      {
                        title: 'Повторная продажа',
                        body: 'Клиент «Cobalt Dynamics s.r.o.» оформил повторный заказ #26.7245',
                        time: '26.12',
                      },
                      {
                        title: 'Назначен новый заказ',
                        body: 'Вам назначен заказ #26.7247 (Helios Packaging B.V., Сумма: $2,093.00)',
                        time: '26.12',
                      },
                      {
                        title: 'Повторная продажа',
                        body: 'Клиент «Solstice Materials OÜ» оформил заказ #26.7246',
                        time: '26.12',
                      },
                    ].map((n, idx) => {
                      const hovered = hoveredNotif === idx;
                      return (
                        <div
                          key={idx}
                          onMouseEnter={() => setHoveredNotif(idx)}
                          onMouseLeave={() => setHoveredNotif(null)}
                          style={{
                            padding: '14px 16px',
                            borderRadius: 14,
                            background: 'var(--bg-elevated)',
                            border: '1px solid var(--border-subtle)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 12,
                            cursor: 'pointer',
                          }}
                        >
                          <div>
                            <div style={{ fontSize: 13, fontWeight: 600 }}>{n.title}</div>
                            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
                              {n.body}
                            </div>
                          </div>

                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{n.time}</span>
                            <motion.div
                              initial={false}
                              animate={{
                                width: hovered ? 44 : 0,
                                opacity: hovered ? 1 : 0,
                              }}
                              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                                overflow: 'hidden',
                              }}
                            >
                              <Check size={15} color="var(--success)" />
                              <X size={15} color="var(--danger)" />
                            </motion.div>
                          </div>
                        </div>
                      );
                    })}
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
