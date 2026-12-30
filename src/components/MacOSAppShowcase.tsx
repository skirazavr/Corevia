import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  X,
  Paperclip,
  Send,
  Moon,
  CheckCheck,
  FileSpreadsheet,
  ArrowLeft,
  ArrowRight,
  Package,
  Building2,
  HelpCircle,
} from 'lucide-react';
import {
  DashboardIcon,
  DealsIcon,
  ClientsIcon,
  ChatsIcon,
  TasksIcon,
  NotificationsIcon,
  FoxAiIcon,
  LeadsIcon,
  QuotesIcon,
  CompaniesIcon,
  ProductsIcon,
  PaymentsIcon,
  DocumentsIcon,
  ReportsIcon,
} from './CoreviaIcons';
import { Lang, Translations } from '../i18n/translations';

type TabId = 'dashboard' | 'deals' | 'clients' | 'chats' | 'notifications';

interface MacOSAppShowcaseProps {
  t: Translations;
  lang: Lang;
}

export function MacOSAppShowcase({ t, lang }: MacOSAppShowcaseProps) {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');
  const [chatFilter, setChatFilter] = useState<number>(0);
  const [notifFilter, setNotifFilter] = useState<number>(0);
  const [hoveredNotif, setHoveredNotif] = useState<number | null>(null);
  const [spotlight, setSpotlight] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const [ripple, setRipple] = useState<{ x: number; y: number; key: number } | null>(null);

  const mainGroup: Array<{ id: TabId; label: string; icon: typeof DashboardIcon; badge?: string }> = [
    { id: 'dashboard', label: t.macosShowcase.tabs.dashboard, icon: DashboardIcon },
    { id: 'chats', label: t.macosShowcase.tabs.chats, icon: ChatsIcon, badge: '3' },
  ];

  const crmGroup: Array<{ id: TabId; label: string; icon: typeof DashboardIcon; badge?: string }> = [
    { id: 'deals', label: t.macosShowcase.tabs.deals, icon: DealsIcon, badge: '9+' },
    { id: 'clients', label: t.macosShowcase.tabs.clients, icon: ClientsIcon },
  ];

  const groupLabels =
    lang === 'ru'
      ? { main: 'ОСНОВНОЕ', crm: 'ПРОДАЖИ И CRM', aux: 'СЕРВИС' }
      : lang === 'be'
        ? { main: 'АСНОЎНАЕ', crm: 'ПРОДАЖЫ І CRM', aux: 'СЭРВІС' }
        : { main: 'MAIN', crm: 'SALES & CRM', aux: 'WORKSPACE' };

  const renderNavItem = (tab: { id: TabId; label: string; icon: typeof DashboardIcon; badge?: string }) => {
    const Icon = tab.icon;
    const active = activeTab === tab.id;
    return (
      <button
        key={tab.id}
        type="button"
        onClick={() => setActiveTab(tab.id)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '8px 10px',
          borderRadius: 9,
          border: active
            ? '1px solid color-mix(in srgb, var(--accent) 45%, transparent)'
            : '1px solid transparent',
          background: active ? 'var(--accent-soft)' : 'transparent',
          color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
          fontSize: 12.5,
          fontWeight: active ? 600 : 400,
          cursor: 'pointer',
          textAlign: 'left',
          transition: 'background-color 180ms ease, border-color 180ms ease, color 180ms ease',
        }}
      >
        <Icon size={16} color={active ? 'var(--accent)' : 'var(--text-secondary)'} />
        <span style={{ flex: 1 }}>{tab.label}</span>
        {tab.badge && (
          <span
            style={{
              fontSize: 10,
              fontWeight: 700,
              padding: '1px 6px',
              borderRadius: 6,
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
  };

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

        {/* Exact Corevia Desktop Window Frame (32px title_bar.rs + shell.rs + GPU spotlight & ripple) */}
        <div
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            setSpotlight({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
          }}
          onMouseLeave={() => setSpotlight((s) => ({ ...s, active: false }))}
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            setRipple({ x: e.clientX - rect.left, y: e.clientY - rect.top, key: Date.now() });
          }}
          style={{
            position: 'relative',
            borderRadius: 14,
            overflow: 'hidden',
            boxShadow: 'var(--shadow-window)',
            border: '1px solid var(--border-medium)',
            background: 'var(--bg-surface)',
          }}
        >
          {/* GPU Cursor Spotlight Layer */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              zIndex: 20,
              opacity: spotlight.active ? 1 : 0,
              transition: 'opacity 280ms ease',
              background: `radial-gradient(360px circle at ${spotlight.x}px ${spotlight.y}px, color-mix(in srgb, var(--accent) 13%, transparent), transparent 70%)`,
            }}
          />

          {/* GPU Click Ripple Layer */}
          {ripple && (
            <motion.span
              key={ripple.key}
              aria-hidden="true"
              initial={{ scale: 0, opacity: 0.45 }}
              animate={{ scale: 3.4, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'absolute',
                left: ripple.x - 40,
                top: ripple.y - 40,
                width: 80,
                height: 80,
                borderRadius: '50%',
                border: '1.5px solid var(--accent)',
                pointerEvents: 'none',
                zIndex: 21,
              }}
            />
          )}
          {/* Exact 32px title_bar.rs */}
          <div
            style={{
              height: 36,
              padding: '0 14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid var(--border-subtle)',
              background: 'var(--bg-glass-strong)',
            }}
          >
            {/* Left: macOS traffic lights + Corevia logo + brand */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#ff5f57' }} />
                <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#febc2e' }} />
                <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#28c840' }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <img src="./icons/app_dark.png" alt="Corevia" style={{ width: 16, height: 16, borderRadius: 4 }} />
                <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-primary)' }}>Corevia</span>
              </div>
            </div>

            {/* Right: Notification Bell (99+) + Help (?) + User Avatar */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <button
                type="button"
                onClick={() => setActiveTab('notifications')}
                style={{
                  position: 'relative',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  padding: '3px 8px',
                  borderRadius: 7,
                  border: activeTab === 'notifications'
                    ? '1px solid color-mix(in srgb, var(--accent) 55%, transparent)'
                    : '1px solid transparent',
                  background: activeTab === 'notifications' ? 'var(--accent-soft)' : 'transparent',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  fontSize: 10.5,
                  fontWeight: 700,
                }}
              >
                <NotificationsIcon size={14} color={activeTab === 'notifications' ? 'var(--accent)' : 'currentColor'} />
                <span
                  style={{
                    padding: '0 5px',
                    borderRadius: 5,
                    background: 'var(--accent)',
                    color: 'var(--text-on-accent)',
                    fontSize: 9.5,
                  }}
                >
                  99+
                </span>
              </button>

              <HelpCircle size={14} color="var(--text-muted)" />

              <span
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 6,
                  background: 'var(--accent-soft)',
                  border: '1px solid color-mix(in srgb, var(--accent) 45%, transparent)',
                  color: 'var(--accent)',
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: 10.5,
                  fontWeight: 700,
                }}
              >
                D
              </span>
            </div>
          </div>

          {/* Shell Body: Grouped Sidebar (shell.rs) + Active Page */}
          <div className="macos-body-grid">
            <aside
              className="macos-vibrancy-sidebar"
              style={{
                padding: '14px 10px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 16,
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {/* GROUP_MAIN */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', padding: '0 10px 4px', letterSpacing: '0.06em' }}>
                    {groupLabels.main}
                  </div>
                  {mainGroup.map(renderNavItem)}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 10px', fontSize: 12.5, color: 'var(--text-muted)' }}>
                    <FoxAiIcon size={16} color="var(--text-muted)" />
                    <span>{lang === 'ru' ? 'Ассистент' : 'Assistant'}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 10px', fontSize: 12.5, color: 'var(--text-muted)' }}>
                    <TasksIcon size={16} color="var(--text-muted)" />
                    <span>{lang === 'ru' ? 'Задачи' : 'Tasks'}</span>
                  </div>
                </div>

                {/* GROUP_CRM */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', padding: '0 10px 4px', letterSpacing: '0.06em' }}>
                    {groupLabels.crm}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 10px', fontSize: 12.5, color: 'var(--text-muted)' }}>
                    <LeadsIcon size={16} color="var(--text-muted)" />
                    <span>{lang === 'ru' ? 'Лиды' : 'Leads'}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 10px', fontSize: 12.5, color: 'var(--text-muted)' }}>
                    <QuotesIcon size={16} color="var(--text-muted)" />
                    <span>{lang === 'ru' ? 'КП' : 'Quotes'}</span>
                  </div>
                  {crmGroup.map(renderNavItem)}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 10px', fontSize: 12.5, color: 'var(--text-muted)' }}>
                    <CompaniesIcon size={16} color="var(--text-muted)" />
                    <span>{lang === 'ru' ? 'Компании' : 'Companies'}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 10px', fontSize: 12.5, color: 'var(--text-muted)' }}>
                    <ProductsIcon size={16} color="var(--text-muted)" />
                    <span>{lang === 'ru' ? 'Товары' : 'Products'}</span>
                  </div>
                </div>

                {/* GROUP_FINANCE */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', padding: '0 10px 4px', letterSpacing: '0.06em' }}>
                    {lang === 'ru' ? 'ФИНАНСЫ' : 'FINANCE'}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 10px', fontSize: 12.5, color: 'var(--text-muted)' }}>
                    <PaymentsIcon size={16} color="var(--text-muted)" />
                    <span>{lang === 'ru' ? 'Платежи' : 'Payments'}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 10px', fontSize: 12.5, color: 'var(--text-muted)' }}>
                    <DocumentsIcon size={16} color="var(--text-muted)" />
                    <span>{lang === 'ru' ? 'Документы' : 'Documents'}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 10px', fontSize: 12.5, color: 'var(--text-muted)' }}>
                    <ReportsIcon size={16} color="var(--text-muted)" />
                    <span>{lang === 'ru' ? 'Отчёты' : 'Reports'}</span>
                  </div>
                </div>
              </div>

              {/* Bottom TeamSignalGlyph (exact match to shell.rs) */}
              <div
                style={{
                  padding: '9px 11px',
                  borderRadius: 10,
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

            {/* Active Page Viewport */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              style={{ padding: '20px 22px', minHeight: 490 }}
            >
              {activeTab === 'dashboard' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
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
                    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 190 }}>
                      {[42, 58, 49, 71, 66, 84, 79, 94, 88, 100].map((h, i) => (
                        <div
                          key={i}
                          style={{
                            flex: 1,
                            height: `${h}%`,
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
                </div>
              )}

              {activeTab === 'deals' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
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
                </div>
              )}

              {activeTab === 'clients' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>
                    {lang === 'ru' ? 'Клиенты 360°' : 'Client 360° Directory'}
                  </div>
                  {[
                    { name: 'Cobalt Dynamics s.r.o.', deals: '14 сделок', ltv: '$194,200', status: 'VIP' },
                    { name: 'Helios Packaging B.V.', deals: '9 сделок', ltv: '$112,800', status: 'Active' },
                    { name: 'Solstice Materials OÜ', deals: '11 сделок', ltv: '$168,450', status: 'VIP' },
                    { name: 'Nordic Timber Logistics', deals: '5 сделок', ltv: '$54,100', status: 'Active' },
                  ].map((c) => (
                    <div
                      key={c.name}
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
                          }}
                        >
                          <Building2 size={15} />
                        </div>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 600 }}>{c.name}</div>
                          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{c.deals}</div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span className="cv-chip active" style={{ fontSize: 10.5, padding: '3px 8px' }}>{c.status}</span>
                        <span style={{ fontSize: 14, fontWeight: 700 }}>{c.ltv}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'chats' && (
                <div className="chat-grid-3col">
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
                      <FoxAiIcon size={18} color="var(--accent)" />
                    </div>
                  </div>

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

                  <div
                    className="chat-details-col"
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
                </div>
              )}

              {activeTab === 'notifications' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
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

                  {[
                    {
                      icon: NotificationsIcon,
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
                      icon: NotificationsIcon,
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
                          <div
                            style={{
                              width: hovered ? 42 : 0,
                              opacity: hovered ? 1 : 0,
                              transition: 'width 200ms ease, opacity 200ms ease',
                              display: 'flex',
                              alignItems: 'center',
                              gap: 8,
                              overflow: 'hidden',
                            }}
                          >
                            <Check size={15} color="var(--success)" />
                            <X size={15} color="var(--danger)" />
                          </div>
                        </div>
                      </div>
                    );
                  })}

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
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
