export type Lang = 'ru' | 'en' | 'be';

export interface Translations {
  nav: {
    preview: string;
    architecture: string;
    security: string;
    pricing: string;
    cta: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    platforms: string;
  };
  scrollManifesto: {
    eyebrow: string;
    lines: string[];
  };
  macosShowcase: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabs: {
      dashboard: string;
      deals: string;
      chats: string;
      notifications: string;
      appearance: string;
    };
    windowTitle: string;
    searchPlaceholder: string;
    onlineLabel: string;
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      tag: string;
      title: string;
      desc: string;
    }>;
  };
  security: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: Array<{
      title: string;
      metric: string;
      desc: string;
    }>;
  };
  pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    plans: Array<{
      name: string;
      price: string;
      period: string;
      desc: string;
      featured?: boolean;
      features: string[];
      cta: string;
    }>;
  };
  footer: {
    tagline: string;
    platforms: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Lang, Translations> = {
  ru: {
    nav: {
      preview: 'Интерфейс macOS',
      architecture: 'Возможности',
      security: 'Безопасность',
      pricing: 'Лицензии',
      cta: 'Запросить доступ',
    },
    hero: {
      badge: 'Rust 2024 · Iced 0.14 (wgpu) · WGSL Shaders',
      titleLine1: 'Нативная CRM без браузера,',
      titleLine2: 'созданная на скорости GPU.',
      subtitle:
        'Corevia Desktop и Corevia Server объединяют сделки, зашифрованные командные чаты, голографического ИИ-ассистента и 11 сезонных WGSL-тем в одном нативном приложении для macOS и Windows.',
      primaryCta: 'Открыть macOS-демо',
      secondaryCta: 'Смотреть архитектуру',
      platforms: 'macOS (Apple Silicon & Intel) · Windows 11 · Zero Electron',
    },
    scrollManifesto: {
      eyebrow: 'ПРОЦЕДУРНАЯ ИНЖЕНЕРИЯ',
      lines: [
        'Никакого Electron и тяжёлого Chromium в фоне.',
        'Нативный Rust 2024 и прямой рендеринг на GPU через wgpu.',
        'AES-256-GCM чаты, аппаратные Passkey и живой STOMP WebSocket.',
        'Один шрифт Merriweather, 11 сезонных шейдеров и мгновенный отклик.',
      ],
    },
    macosShowcase: {
      eyebrow: 'ИНТЕРАКТИВНЫЙ РЕФЕРЕНС MACOS',
      title: 'Точно так Corevia выглядит на macOS',
      subtitle:
        'Кликайте по разделам в окне ниже, переключайте тёмную/светлую тему и сезонные шейдеры — всё работает в реальном времени.',
      tabs: {
        dashboard: 'Дашборд',
        deals: 'Сделки',
        chats: 'Чаты',
        notifications: 'Уведомления',
        appearance: 'Оформление',
      },
      windowTitle: 'Corevia Desktop — macOS',
      searchPlaceholder: 'Поиск по CRM или ⌘K...',
      onlineLabel: 'в сети',
    },
    features: {
      eyebrow: 'ВОЗМОЖНОСТИ ЭКОСИСТЕМЫ',
      title: 'Всё для продаж, команды и контроля',
      subtitle:
        'От воронки лидов и генерации счетов в Excel до зашифрованных чатов и локального ИИ — без десятка разрозненных сервисов.',
      items: [
        {
          tag: 'GPU UI',
          title: 'Iced 0.14 + WGSL шейдеры',
          desc: 'Плавные 120 FPS анимации, матовое стекло, кэширование статических слоёв и умный 30 FPS idle-режим для экономии батареи.',
        },
        {
          tag: 'AI Fox',
          title: 'Голографический ИИ-ассистент',
          desc: 'Потоковый SSE-чат с Markdown-таблицами, кликабельными ссылками на сделки и поддержкой OpenAI, Anthropic, Gemini, Ollama и DeepSeek.',
        },
        {
          tag: 'E2EE',
          title: 'AES-256-GCM командные чаты',
          desc: 'Личные и групповые комнаты с шифрованием вложений, быстрыми реакциями, закрепами и индикаторами печати в реальном времени.',
        },
        {
          tag: 'CRM Core',
          title: 'Сделки, КП и Клиент 360°',
          desc: 'Конвертация лидов в один клик, публичный портал для клиентов, генерация счетов-фактур .xlsx и контроль дебиторки.',
        },
        {
          tag: 'Live Sync',
          title: 'STOMP WebSocket в реальном времени',
          desc: 'Открытые страницы обновляются автоматически, как только коллеги меняют статус сделки, присылают оплату или комментарий.',
        },
        {
          tag: 'i18n',
          title: 'Мгновенная локализация RU / EN / BE',
          desc: 'Переключение языка без перезапуска приложения. Все переводы и ассеты упакованы в проверенные SHA-256 архивы .cdf.',
        },
      ],
    },
    security: {
      eyebrow: 'АРХИТЕКТУРА БЕЗОПАСНОСТИ',
      title: 'Криптография на уровне ОС, а не браузера',
      subtitle:
        'Пароли и токены никогда не попадают в открытые файлы настроек или логи. Каждый бинарный релиз проверяет целостность своих ресурсов.',
      cards: [
        {
          title: 'Аппаратный Passkey и Биометрия',
          metric: 'Touch ID / Hello',
          desc: 'Локальный платформенный аутентификатор, мгновенная блокировка экрана ⌘L и автоочистка буфера обмена.',
        },
        {
          title: 'Verified .cdf Runtime Archives',
          metric: 'SHA-256 ct_eq',
          desc: 'При запуске клиент проверяет контрольные суммы i18n.cdf, assets.cdf и theme.cdf за константное время.',
        },
        {
          title: 'Keychain & DPAPI + TLS Pinning',
          metric: 'Zero Plaintext',
          desc: 'macOS System Keychain, Windows DPAPI, zeroize в памяти и опциональный TLS SHA-256 pinning к Corevia Server.',
        },
      ],
    },
    pricing: {
      eyebrow: 'ЛИЦЕНЗИРОВАНИЕ',
      title: 'Self-hosted контроль для вашей команды',
      subtitle:
        'Разворачивайте Corevia Server на своей инфраструктуре и подключайте нативные клиенты Corevia Desktop на macOS и Windows.',
      plans: [
        {
          name: 'Team',
          price: '$29',
          period: '/ пользователь / мес',
          desc: 'Для растущих отделов продаж с полным нативным клиентом.',
          features: [
            'Corevia Desktop (macOS & Windows)',
            'Сделки, КП, Клиенты 360° и Задачи',
            'AES-256-GCM чаты и Live WebSocket',
            '11 сезонных тем и 3 языка',
          ],
          cta: 'Выбрать Team',
        },
        {
          name: 'Business',
          price: '$59',
          period: '/ пользователь / мес',
          desc: 'Максимум автоматизации, ИИ-ассистент и строгий аудит.',
          featured: true,
          features: [
            'Всё из тарифа Team',
            'Голографический ИИ (OpenAI / Gemini / Ollama)',
            'AI Oversight и аудит рисков безопасности',
            'Passkey, TLS Pinning и бэкапы PostgreSQL',
          ],
          cta: 'Запросить Business',
        },
        {
          name: 'Enterprise',
          price: 'Custom',
          period: 'выделенная лицензия',
          desc: 'Выделенный контур, кастомные интеграции и SLA.',
          features: [
            'Неограниченное число рабочих мест',
            'Персональный брендинг и .cdf подпись',
            'Интеграции с ERP и 1С / Webhooks',
            'Приоритетная инженерная поддержка',
          ],
          cta: 'Связаться с нами',
        },
      ],
    },
    footer: {
      tagline: 'Corevia Desktop & Corevia Server — нативная GPU-ускоренная CRM нового поколения.',
      platforms: 'Официальная поддержка: macOS & Windows',
      copyright: '© 2026 Corevia. Все права защищены.',
    },
  },
  en: {
    nav: {
      preview: 'macOS Preview',
      architecture: 'Capabilities',
      security: 'Security',
      pricing: 'Licensing',
      cta: 'Request Access',
    },
    hero: {
      badge: 'Rust 2024 · Iced 0.14 (wgpu) · WGSL Shaders',
      titleLine1: 'Native CRM without a browser,',
      titleLine2: 'crafted at GPU speed.',
      subtitle:
        'Corevia Desktop and Corevia Server unite deals, encrypted team chats, a holographic AI assistant, and 11 seasonal WGSL themes in one native app for macOS and Windows.',
      primaryCta: 'Explore macOS Demo',
      secondaryCta: 'View Architecture',
      platforms: 'macOS (Apple Silicon & Intel) · Windows 11 · Zero Electron',
    },
    scrollManifesto: {
      eyebrow: 'PROCEDURAL ENGINEERING',
      lines: [
        'Zero Electron. Zero bloated Chromium running in the background.',
        'Pure Rust 2024 with direct GPU rendering powered by wgpu.',
        'AES-256-GCM team chats, hardware Passkeys, and live STOMP WebSockets.',
        'Merriweather typography, 11 seasonal shaders, and instant response.',
      ],
    },
    macosShowcase: {
      eyebrow: 'INTERACTIVE MACOS REFERENCE',
      title: 'Exactly how Corevia looks on macOS',
      subtitle:
        'Click through tabs inside the macOS window below, switch Dark/Light mode and seasonal shaders — everything responds live.',
      tabs: {
        dashboard: 'Dashboard',
        deals: 'Deals',
        chats: 'Chats',
        notifications: 'Notifications',
        appearance: 'Appearance',
      },
      windowTitle: 'Corevia Desktop — macOS',
      searchPlaceholder: 'Search CRM or press ⌘K...',
      onlineLabel: 'online',
    },
    features: {
      eyebrow: 'ECOSYSTEM CAPABILITIES',
      title: 'Everything for sales, team, and oversight',
      subtitle:
        'From lead pipelines and Excel invoicing to encrypted team chats and local AI — unified without juggling ten disconnected tools.',
      items: [
        {
          tag: 'GPU UI',
          title: 'Iced 0.14 + WGSL Shaders',
          desc: 'Silky 120 FPS transitions, frosted glass surfaces, cached static canvases, and smart 30 FPS idle throttling.',
        },
        {
          tag: 'AI Fox',
          title: 'Holographic AI Assistant',
          desc: 'Streaming SSE chat with Markdown tables, clickable CRM links, and OpenAI, Anthropic, Gemini, Ollama, and DeepSeek support.',
        },
        {
          tag: 'E2EE',
          title: 'AES-256-GCM Team Chats',
          desc: 'Direct and group rooms with encrypted attachments, floating quick reactions, pins, and real-time typing indicators.',
        },
        {
          tag: 'CRM Core',
          title: 'Deals, Quotes & Client 360°',
          desc: 'One-click lead conversion, public client portal links, .xlsx proforma/VAT invoicing, and receivables tracking.',
        },
        {
          tag: 'Live Sync',
          title: 'Real-Time STOMP WebSocket',
          desc: 'Open views refresh automatically the moment teammates update a deal stage, record a payment, or post a note.',
        },
        {
          tag: 'i18n',
          title: 'Instant EN / RU / BE Switching',
          desc: 'Zero-restart language switching. All translations and assets ship inside SHA-256 verified .cdf runtime archives.',
        },
      ],
    },
    security: {
      eyebrow: 'SECURITY ARCHITECTURE',
      title: 'OS-level cryptography, not browser storage',
      subtitle:
        'Credentials never touch plaintext config files or logs. Every release binary verifies its runtime archives before boot.',
      cards: [
        {
          title: 'Hardware Passkey & Biometrics',
          metric: 'Touch ID / Hello',
          desc: 'Local platform authenticator, instant ⌘L screen lock, and configurable clipboard auto-clear for copied secrets.',
        },
        {
          title: 'Verified .cdf Runtime Archives',
          metric: 'SHA-256 ct_eq',
          desc: 'Constant-time SHA-256 verification of i18n.cdf, assets.cdf, and theme.cdf on every launch.',
        },
        {
          title: 'Keychain & DPAPI + TLS Pinning',
          metric: 'Zero Plaintext',
          desc: 'macOS System Keychain, Windows DPAPI, memory zeroization, and optional TLS SHA-256 certificate pinning.',
        },
      ],
    },
    pricing: {
      eyebrow: 'LICENSING',
      title: 'Self-hosted control for your team',
      subtitle:
        'Deploy Corevia Server on your own infrastructure and connect native Corevia Desktop clients on macOS and Windows.',
      plans: [
        {
          name: 'Team',
          price: '$29',
          period: '/ seat / month',
          desc: 'For growing sales teams running the full native client.',
          features: [
            'Corevia Desktop (macOS & Windows)',
            'Deals, Quotes, Client 360° & Tasks',
            'AES-256-GCM Chats & Live WebSocket',
            '11 Seasonal Themes & 3 Languages',
          ],
          cta: 'Choose Team',
        },
        {
          name: 'Business',
          price: '$59',
          period: '/ seat / month',
          desc: 'Full automation, holographic AI, and security oversight.',
          featured: true,
          features: [
            'Everything in Team',
            'Holographic AI (OpenAI / Gemini / Ollama)',
            'AI Oversight & Security Risk Flags',
            'Passkey, TLS Pinning & PostgreSQL Backups',
          ],
          cta: 'Request Business',
        },
        {
          name: 'Enterprise',
          price: 'Custom',
          period: 'dedicated license',
          desc: 'Dedicated deployment, custom integrations, and SLA.',
          features: [
            'Unlimited seats & workspaces',
            'Custom branding & signed .cdf bundles',
            'ERP Integrations & Webhooks',
            'Priority engineering support',
          ],
          cta: 'Contact Sales',
        },
      ],
    },
    footer: {
      tagline: 'Corevia Desktop & Corevia Server — next-generation native GPU-accelerated CRM.',
      platforms: 'Officially supported: macOS & Windows',
      copyright: '© 2026 Corevia. All rights reserved.',
    },
  },
  be: {
    nav: {
      preview: 'Інтэрфейс macOS',
      architecture: 'Магчымасці',
      security: 'Бяспека',
      pricing: 'Ліцэнзіі',
      cta: 'Запытаць доступ',
    },
    hero: {
      badge: 'Rust 2024 · Iced 0.14 (wgpu) · WGSL Shaders',
      titleLine1: 'Натыўная CRM без браўзера,',
      titleLine2: 'створаная на хуткасці GPU.',
      subtitle:
        'Corevia Desktop і Corevia Server аб’ядноўваюць здзелкі, зашыфраваныя камандныя чаты, галаграфічнага ІІ-асістэнта і 11 сезонных WGSL-тэм у адным натыўным дадатку для macOS і Windows.',
      primaryCta: 'Адкрыць macOS-дэма',
      secondaryCta: 'Глядзець архітэктуру',
      platforms: 'macOS (Apple Silicon & Intel) · Windows 11 · Zero Electron',
    },
    scrollManifesto: {
      eyebrow: 'ПРАЦЭДУРНАЯ ІНЖЫНЕРЫЯ',
      lines: [
        'Ніякага Electron і цяжкага Chromium у фоне.',
        'Натыўны Rust 2024 і прамы рэндэрынг на GPU праз wgpu.',
        'AES-256-GCM чаты, апаратныя Passkey і жывы STOMP WebSocket.',
        'Шрыфт Merriweather, 11 сезонных шэйдараў і імгненны водгук.',
      ],
    },
    macosShowcase: {
      eyebrow: 'ІНТЭРАКТЫЎНЫ РЭФЕРЭНС MACOS',
      title: 'Дакладна так Corevia выглядае на macOS',
      subtitle:
        'Клікайце па раздзелах у акне ніжэй, пераключайце цёмную/светлую тэму і сезонныя шэйдары — усё працуе ў рэальным часе.',
      tabs: {
        dashboard: 'Дашборд',
        deals: 'Здзелкі',
        chats: 'Чаты',
        notifications: 'Апавяшчэнні',
        appearance: 'Афармленне',
      },
      windowTitle: 'Corevia Desktop — macOS',
      searchPlaceholder: 'Пошук па CRM або ⌘K...',
      onlineLabel: 'у сетцы',
    },
    features: {
      eyebrow: 'МАГЧЫМАСЦІ ЭКАСІСТЭМЫ',
      title: 'Усё для продажаў, каманды і кантролю',
      subtitle:
        'Ад варонкі лідаў і генерацыі рахункаў у Excel да зашыфраваных чатаў і лакальнага ІІ — без дзясятка разрозненых сэрвісаў.',
      items: [
        {
          tag: 'GPU UI',
          title: 'Iced 0.14 + WGSL шэйдары',
          desc: 'Плыўныя 120 FPS анімацыі, матавае шкло, кэшаванне статычных слаёў і разумны 30 FPS idle-рэжым.',
        },
        {
          tag: 'AI Fox',
          title: 'Галаграфічны ІІ-асістэнт',
          desc: 'Патокавы SSE-чат з Markdown-табліцамі, клікабельнымі спасылкамі на здзелкі і падтрымкай OpenAI, Anthropic, Gemini, Ollama і DeepSeek.',
        },
        {
          tag: 'E2EE',
          title: 'AES-256-GCM камандныя чаты',
          desc: 'Асабістыя і групавыя пакоі з шыфраваннем укладанняў, хуткімі рэакцыямі і індыкатарамі друку ў рэальным часе.',
        },
        {
          tag: 'CRM Core',
          title: 'Здзелкі, КП і Кліент 360°',
          desc: 'Канвертацыя лідаў у адзін клік, публічны партал для кліентаў, генерацыя рахункаў .xlsx і кантроль аплат.',
        },
        {
          tag: 'Live Sync',
          title: 'STOMP WebSocket у рэальным часе',
          desc: 'Адкрытыя старонкі абнаўляюцца аўтаматычна, як толькі калегі мяняюць статус здзелкі або дадаюць каментарый.',
        },
        {
          tag: 'i18n',
          title: 'Імгненная лакалізацыя RU / EN / BE',
          desc: 'Пераключэнне мовы без перазапуску дадатку. Усе пераклады спакаваныя ў правераныя SHA-256 архівы .cdf.',
        },
      ],
    },
    security: {
      eyebrow: 'АРХІТЭКТУРА БЯСПЕКІ',
      title: 'Крыптаграфія на ўзроўні АС, а не браўзера',
      subtitle:
        'Паролі і токены ніколі не трапляюць у адкрытыя файлы налад або логі. Кожны рэліз правярае цэласнасць сваіх рэсурсаў.',
      cards: [
        {
          title: 'Апаратны Passkey і Біяметрыя',
          metric: 'Touch ID / Hello',
          desc: 'Лакальны платформны аўтэнтыфікатар, імгненная блакіроўка экрана ⌘L і аўтаачыстка буфера абмену.',
        },
        {
          title: 'Verified .cdf Runtime Archives',
          metric: 'SHA-256 ct_eq',
          desc: 'Пры запуску кліент правярае кантрольныя сумы i18n.cdf, assets.cdf і theme.cdf за канстантны час.',
        },
        {
          title: 'Keychain & DPAPI + TLS Pinning',
          metric: 'Zero Plaintext',
          desc: 'macOS System Keychain, Windows DPAPI, zeroize у памяці і апцыянальны TLS SHA-256 pinning.',
        },
      ],
    },
    pricing: {
      eyebrow: 'ЛІЦЭНЗАВАННЕ',
      title: 'Self-hosted кантроль для вашай каманды',
      subtitle:
        'Разгортвайце Corevia Server на сваёй інфраструктуры і падключайце натыўныя кліенты Corevia Desktop на macOS і Windows.',
      plans: [
        {
          name: 'Team',
          price: '$29',
          period: '/ карыстальнік / мес',
          desc: 'Для каманд продажаў з поўным натыўным кліентам.',
          features: [
            'Corevia Desktop (macOS & Windows)',
            'Здзелкі, КП, Кліенты 360° і Задачы',
            'AES-256-GCM чаты і Live WebSocket',
            '11 сезонных тэм і 3 мовы',
          ],
          cta: 'Выбраць Team',
        },
        {
          name: 'Business',
          price: '$59',
          period: '/ карыстальнік / мес',
          desc: 'Максімум аўтаматызацыі, ІІ-асістэнт і строгі аўдыт.',
          featured: true,
          features: [
            'Усё з тарыфу Team',
            'Галаграфічны ІІ (OpenAI / Gemini / Ollama)',
            'AI Oversight і аўдыт рызык бяспекі',
            'Passkey, TLS Pinning і бэкапы PostgreSQL',
          ],
          cta: 'Запытаць Business',
        },
        {
          name: 'Enterprise',
          price: 'Custom',
          period: 'выдзеленая ліцэнзія',
          desc: 'Выдзелены контур, кастомныя інтэграцыі і SLA.',
          features: [
            'Неабмежаваная колькасць працоўных месцаў',
            'Персанальны брэндынг і .cdf подпіс',
            'Інтэграцыі з ERP / Webhooks',
            'Прыярытэтная інжынерная падтрымка',
          ],
          cta: 'Звязацца з намі',
        },
      ],
    },
    footer: {
      tagline: 'Corevia Desktop & Corevia Server — натыўная GPU-паскораная CRM новага пакалення.',
      platforms: 'Афіцыйная падтрымка: macOS & Windows',
      copyright: '© 2026 Corevia. Усе правы абаронены.',
    },
  },
};
