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
      clients: string;
      chats: string;
      notifications: string;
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
      preview: 'Интерфейс',
      architecture: 'Возможности',
      security: 'Безопасность',
      pricing: 'Лицензии',
      cta: 'Запросить доступ',
    },
    hero: {
      badge: 'E2EE AES-256-GCM · TLS Pinning · Self-Hosted CRM',
      titleLine1: 'Нативная CRM без браузера',
      titleLine2: 'с криптографией уровня ОС',
      subtitle:
        'Corevia Desktop и Corevia Server объединяют сделки, коммерческие предложения, зашифрованные командные чаты, ИИ-ассистента и строгий аудит безопасности в единой системе',
      primaryCta: 'Посмотреть интерфейс',
      secondaryCta: 'Протоколы безопасности',
      platforms: 'macOS · Windows · Self-Hosted Server',
    },
    scrollManifesto: {
      eyebrow: 'АРХИТЕКТУРА И КОНТРОЛЬ',
      lines: [
        'Полный контроль над базой данных на вашей инфраструктуре',
        'Сквозное шифрование чатов и файлов по стандарту AES-256-GCM',
        'Аппаратный Passkey, Keychain/DPAPI и проверка целостности при запуске',
        'Синхронизация сделок, оплат и уведомлений в реальном времени',
      ],
    },
    macosShowcase: {
      eyebrow: 'ИНТЕРФЕЙС',
      title: 'Рабочее пространство Corevia Desktop',
      subtitle:
        'Дашборд, воронка сделок, Клиенты 360°, зашифрованные чаты и центр уведомлений в одном окне',
      tabs: {
        dashboard: 'Дашборд',
        deals: 'Сделки',
        clients: 'Клиенты',
        chats: 'Чаты',
        notifications: 'Уведомления',
      },
      windowTitle: 'Corevia Desktop',
      searchPlaceholder: 'Поиск по CRM или ⌘K...',
      onlineLabel: 'в сети',
    },
    features: {
      eyebrow: 'ВОЗМОЖНОСТИ',
      title: 'Всё ключевое для продаж и управления',
      subtitle:
        'Единый контур для работы с клиентами, документами, финансами и внутренней коммуникацией команды',
      items: [
        {
          tag: 'CRM Core',
          title: 'Сделки, КП и Клиент 360°',
          desc: 'Конвертация лидов в один клик, публичный портал для клиентов, генерация счетов-фактур .xlsx и полная история взаимодействий',
        },
        {
          tag: 'Finance',
          title: 'Платежи, дебиторка и отчёты',
          desc: 'Реестр неоплаченных и просроченных счетов, учёт авансов, напоминания об оплате и финансовая аналитика по периодам',
        },
        {
          tag: 'E2EE',
          title: 'Шифрованные чаты AES-256-GCM',
          desc: 'Личные и групповые комнаты со сквозным шифрованием сообщений и файлов, закреплениями и контролем прочтения',
        },
        {
          tag: 'AI & Audit',
          title: 'ИИ-ассистент и AI Oversight',
          desc: 'Аналитика по сделкам и документам с поддержкой облачных и локальных моделей, а также аудит рисков утечки данных',
        },
        {
          tag: 'Realtime',
          title: 'Мгновенная синхронизация',
          desc: 'Обновление статусов сделок, оплат, задач и уведомлений у всех сотрудников сразу без перезагрузки страниц',
        },
        {
          tag: 'Admin',
          title: 'Роли, вебхуки и бэкапы',
          desc: 'Гибкая ролевая модель, API-ключи, аудит всех действий пользователей и автоматическое резервное копирование',
        },
      ],
    },
    security: {
      eyebrow: 'ПРОТОКОЛЫ БЕЗОПАСНОСТИ',
      title: 'Криптография на уровне операционной системы',
      subtitle:
        'Учётные данные не сохраняются в открытом виде на диске или в логах, а целостность ресурсов проверяется при каждом запуске',
      cards: [
        {
          title: 'Аппаратный Passkey и блокировка',
          metric: 'Touch ID/Windows Hello',
          desc: 'Локальный платформенный аутентификатор, мгновенная блокировка экрана ⌘L и автоочистка буфера обмена',
        },
        {
          title: 'Проверка целостности .cdf',
          metric: 'SHA-256 ct_eq',
          desc: 'Сверка контрольных сумм всех пакетов ресурсов за константное время перед запуском приложения',
        },
        {
          title: 'Keychain/DPAPI и TLS Pinning',
          metric: 'Zero Plaintext',
          desc: 'Хранение секретов в системном хранилище ОС, затирание памяти и привязка сертификата сервера по SHA-256',
        },
      ],
    },
    pricing: {
      eyebrow: 'ЛИЦЕНЗИРОВАНИЕ',
      title: 'Self-hosted развёртывание для вашей компании',
      subtitle:
        'Разворачивайте Corevia Server на своих серверах и подключайте рабочие места Corevia Desktop на macOS/Windows',
      plans: [
        {
          name: 'Team',
          price: '$29',
          period: '/пользователь/мес',
          desc: 'Для отделов продаж с полным нативным клиентом',
          features: [
            'Corevia Desktop (macOS/Windows)',
            'Сделки, КП, Клиенты 360° и Задачи',
            'Шифрованные чаты AES-256-GCM',
            'Локализация RU/EN/BE',
          ],
          cta: 'Выбрать Team',
        },
        {
          name: 'Business',
          price: '$59',
          period: '/пользователь/мес',
          desc: 'ИИ-ассистент, аудит рисков и расширенная безопасность',
          featured: true,
          features: [
            'Всё из тарифа Team',
            'ИИ-ассистент и AI Oversight',
            'Аппаратный Passkey и TLS Pinning',
            'Автобэкапы и полный аудит-лог',
          ],
          cta: 'Запросить Business',
        },
        {
          name: 'Enterprise',
          price: 'Custom',
          period: 'выделенная лицензия',
          desc: 'Выделенный контур, кастомные интеграции и SLA',
          features: [
            'Неограниченное число рабочих мест',
            'Персональная подпись сборок',
            'Интеграции с ERP и Webhooks',
            'Приоритетная инженерная поддержка',
          ],
          cta: 'Связаться с нами',
        },
      ],
    },
    footer: {
      tagline: 'Corevia Desktop и Corevia Server — защищённая нативная CRM',
      platforms: 'Поддержка: macOS/Windows',
      copyright: '© 2026 Corevia',
    },
  },
  en: {
    nav: {
      preview: 'Interface',
      architecture: 'Capabilities',
      security: 'Security',
      pricing: 'Licensing',
      cta: 'Request Access',
    },
    hero: {
      badge: 'E2EE AES-256-GCM · TLS Pinning · Self-Hosted CRM',
      titleLine1: 'Native CRM without a browser',
      titleLine2: 'with OS-level cryptography',
      subtitle:
        'Corevia Desktop and Corevia Server unite deals, commercial quotes, encrypted team chats, an AI assistant, and strict security auditing in one system',
      primaryCta: 'Explore Interface',
      secondaryCta: 'Security Protocols',
      platforms: 'macOS · Windows · Self-Hosted Server',
    },
    scrollManifesto: {
      eyebrow: 'ARCHITECTURE & CONTROL',
      lines: [
        'Full ownership of your database on your own infrastructure',
        'End-to-end encrypted team chats and files via AES-256-GCM',
        'Hardware Passkey, Keychain/DPAPI, and startup integrity checks',
        'Real-time synchronization of deals, payments, and notifications',
      ],
    },
    macosShowcase: {
      eyebrow: 'INTERFACE',
      title: 'Corevia Desktop workspace',
      subtitle:
        'Dashboard, deals pipeline, Client 360°, encrypted chats, and notification center in one window',
      tabs: {
        dashboard: 'Dashboard',
        deals: 'Deals',
        clients: 'Clients',
        chats: 'Chats',
        notifications: 'Notifications',
      },
      windowTitle: 'Corevia Desktop',
      searchPlaceholder: 'Search CRM or press ⌘K...',
      onlineLabel: 'online',
    },
    features: {
      eyebrow: 'CAPABILITIES',
      title: 'Everything essential for sales and operations',
      subtitle:
        'A unified environment for clients, documents, receivables, and secure internal communication',
      items: [
        {
          tag: 'CRM Core',
          title: 'Deals, Quotes & Client 360°',
          desc: 'One-click lead conversion, public client portal links, .xlsx invoice generation, and complete activity history',
        },
        {
          tag: 'Finance',
          title: 'Payments, Receivables & Reports',
          desc: 'Unpaid and overdue invoice ledger, advance credits, payment reminders, and financial reporting',
        },
        {
          tag: 'E2EE',
          title: 'AES-256-GCM Encrypted Chats',
          desc: 'Direct and group rooms with end-to-end encrypted messages and attachments, pins, and read status',
        },
        {
          tag: 'AI & Audit',
          title: 'AI Assistant & Oversight',
          desc: 'Deal and document analytics with cloud or local models plus automated data-leak risk auditing',
        },
        {
          tag: 'Realtime',
          title: 'Instant Synchronization',
          desc: 'Automatic live updates for deal stages, payments, tasks, and alerts across every connected workstation',
        },
        {
          tag: 'Admin',
          title: 'Roles, Webhooks & Backups',
          desc: 'Granular role-based access control, API keys, full user audit log, and automated database backups',
        },
      ],
    },
    security: {
      eyebrow: 'SECURITY PROTOCOLS',
      title: 'Operating-system level cryptography',
      subtitle:
        'Credentials never touch plaintext files or logs, and runtime archives are verified on every launch',
      cards: [
        {
          title: 'Hardware Passkey & Screen Lock',
          metric: 'Touch ID/Windows Hello',
          desc: 'Local platform authenticator, instant ⌘L workspace lock, and automatic clipboard secret clearing',
        },
        {
          title: 'Verified .cdf Integrity',
          metric: 'SHA-256 ct_eq',
          desc: 'Constant-time SHA-256 verification of all runtime resource bundles before application startup',
        },
        {
          title: 'Keychain/DPAPI & TLS Pinning',
          metric: 'Zero Plaintext',
          desc: 'OS-native encrypted credential storage, memory zeroization, and SHA-256 server certificate pinning',
        },
      ],
    },
    pricing: {
      eyebrow: 'LICENSING',
      title: 'Self-hosted deployment for your organization',
      subtitle:
        'Deploy Corevia Server on your own infrastructure and connect native Corevia Desktop seats on macOS/Windows',
      plans: [
        {
          name: 'Team',
          price: '$29',
          period: '/seat/month',
          desc: 'For sales teams running the full native client',
          features: [
            'Corevia Desktop (macOS/Windows)',
            'Deals, Quotes, Client 360° & Tasks',
            'AES-256-GCM Encrypted Chats',
            'Localization EN/RU/BE',
          ],
          cta: 'Choose Team',
        },
        {
          name: 'Business',
          price: '$59',
          period: '/seat/month',
          desc: 'AI assistant, risk oversight, and advanced security',
          featured: true,
          features: [
            'Everything in Team',
            'AI Assistant & AI Oversight',
            'Hardware Passkey & TLS Pinning',
            'Automated Backups & Audit Log',
          ],
          cta: 'Request Business',
        },
        {
          name: 'Enterprise',
          price: 'Custom',
          period: 'dedicated license',
          desc: 'Dedicated environment, custom integrations, and SLA',
          features: [
            'Unlimited seats & workspaces',
            'Custom signed release bundles',
            'ERP Integrations & Webhooks',
            'Priority engineering support',
          ],
          cta: 'Contact Sales',
        },
      ],
    },
    footer: {
      tagline: 'Corevia Desktop & Corevia Server — secure native CRM',
      platforms: 'Supported: macOS/Windows',
      copyright: '© 2026 Corevia',
    },
  },
  be: {
    nav: {
      preview: 'Інтэрфейс',
      architecture: 'Магчымасці',
      security: 'Бяспека',
      pricing: 'Ліцэнзіі',
      cta: 'Запытаць доступ',
    },
    hero: {
      badge: 'E2EE AES-256-GCM · TLS Pinning · Self-Hosted CRM',
      titleLine1: 'Натыўная CRM без браўзера',
      titleLine2: 'з крыптаграфіяй узроўню АС',
      subtitle:
        'Corevia Desktop і Corevia Server аб’ядноўваюць здзелкі, камерцыйныя прапановы, зашыфраваныя камандныя чаты, ІІ-асістэнта і аўдыт бяспекі ў адной сістэме',
      primaryCta: 'Паглядзець інтэрфейс',
      secondaryCta: 'Пратаколы бяспекі',
      platforms: 'macOS · Windows · Self-Hosted Server',
    },
    scrollManifesto: {
      eyebrow: 'АРХІТЭКТУРА І КАНТРОЛЬ',
      lines: [
        'Поўны кантроль над базай даных на вашай інфраструктуры',
        'Скразное шыфраванне чатаў і файлаў па стандарце AES-256-GCM',
        'Апаратны Passkey, Keychain/DPAPI і праверка цэласнасці пры запуску',
        'Сінхранізацыя здзелак, аплат і апавяшчэнняў у рэальным часе',
      ],
    },
    macosShowcase: {
      eyebrow: 'ІНТЭРФЕЙС',
      title: 'Працоўная прастора Corevia Desktop',
      subtitle:
        'Дашборд, варонка здзелак, Кліенты 360°, зашыфраваныя чаты і цэнтр апавяшчэнняў у адным акне',
      tabs: {
        dashboard: 'Дашборд',
        deals: 'Здзелкі',
        clients: 'Кліенты',
        chats: 'Чаты',
        notifications: 'Апавяшчэнні',
      },
      windowTitle: 'Corevia Desktop',
      searchPlaceholder: 'Пошук па CRM або ⌘K...',
      onlineLabel: 'у сетцы',
    },
    features: {
      eyebrow: 'МАГЧЫМАСЦІ',
      title: 'Усё галоўнае для продажаў і кіравання',
      subtitle:
        'Адзіны контур для працы з кліентамі, дакументамі, фінансамі і абароненай камунікацыяй каманды',
      items: [
        {
          tag: 'CRM Core',
          title: 'Здзелкі, КП і Кліент 360°',
          desc: 'Канвертацыя лідаў у адзін клік, публічны партал для кліентаў, генерацыя рахункаў .xlsx і поўная гісторыя',
        },
        {
          tag: 'Finance',
          title: 'Плацяжы, дэбіторка і справаздачы',
          desc: 'Рэестр неаплачаных рахункаў, улік авансаў, напаміны аб аплаце і фінансавая аналітыка',
        },
        {
          tag: 'E2EE',
          title: 'Шыфраваныя чаты AES-256-GCM',
          desc: 'Асабістыя і групавыя пакоі са скразным шыфраваннем паведамленняў і файлаў',
        },
        {
          tag: 'AI & Audit',
          title: 'ІІ-асістэнт і AI Oversight',
          desc: 'Аналітыка па здзелках і дакументах з воблачнымі і лакальнымі мадэлямі плюс аўдыт рызык',
        },
        {
          tag: 'Realtime',
          title: 'Імгненная сінхранізацыя',
          desc: 'Абнаўленне статусаў здзелак, аплат, задач і апавяшчэнняў ва ўсіх супрацоўнікаў без перазагрузкі',
        },
        {
          tag: 'Admin',
          title: 'Ролі, вэбхукі і бэкапы',
          desc: 'Ролевая мадэль доступу, API-ключы, аўдыт дзеянняў карыстальнікаў і аўтаматычнае рэзервовае капіраванне',
        },
      ],
    },
    security: {
      eyebrow: 'ПРАТАКОЛЫ БЯСПЕКІ',
      title: 'Крыптаграфія на ўзроўні аперацыйнай сістэмы',
      subtitle:
        'Уліковыя даныя не захоўваюцца ў адкрытым выглядзе, а цэласнасць рэсурсаў правяраецца пры кожным запуску',
      cards: [
        {
          title: 'Апаратны Passkey і блакіроўка',
          metric: 'Touch ID/Windows Hello',
          desc: 'Лакальны платформны аўтэнтыфікатар, імгненная блакіроўка экрана ⌘L і аўтаачыстка буфера абмену',
        },
        {
          title: 'Праверка цэласнасці .cdf',
          metric: 'SHA-256 ct_eq',
          desc: 'Зверка кантрольных сум усіх пакетаў рэсурсаў за канстантны час перад запускам дадатку',
        },
        {
          title: 'Keychain/DPAPI і TLS Pinning',
          metric: 'Zero Plaintext',
          desc: 'Захоўванне сакрэтаў у сістэмным сховішчы АС, заціранне памяці і прывязка сертыфіката па SHA-256',
        },
      ],
    },
    pricing: {
      eyebrow: 'ЛІЦЭНЗАВАННЕ',
      title: 'Self-hosted разгортванне для вашай кампаніі',
      subtitle:
        'Разгортвайце Corevia Server на сваіх серверах і падключайце Corevia Desktop на macOS/Windows',
      plans: [
        {
          name: 'Team',
          price: '$29',
          period: '/карыстальнік/мес',
          desc: 'Для аддзелаў продажаў з поўным натыўным кліентам',
          features: [
            'Corevia Desktop (macOS/Windows)',
            'Здзелкі, КП, Кліенты 360° і Задачы',
            'Шыфраваныя чаты AES-256-GCM',
            'Лакалізацыя RU/EN/BE',
          ],
          cta: 'Выбраць Team',
        },
        {
          name: 'Business',
          price: '$59',
          period: '/карыстальнік/мес',
          desc: 'ІІ-асістэнт, аўдыт рызык і пашыраная бяспека',
          featured: true,
          features: [
            'Усё з тарыфу Team',
            'ІІ-асістэнт і AI Oversight',
            'Апаратны Passkey і TLS Pinning',
            'Аўтабэкапы і поўны аўдыт-лог',
          ],
          cta: 'Запытаць Business',
        },
        {
          name: 'Enterprise',
          price: 'Custom',
          period: 'выдзеленая ліцэнзія',
          desc: 'Выдзелены контур, кастомныя інтэграцыі і SLA',
          features: [
            'Неабмежаваная колькасць працоўных месцаў',
            'Персанальны подпіс зборак',
            'Інтэграцыі з ERP і Webhooks',
            'Прыярытэтная інжынерная падтрымка',
          ],
          cta: 'Звязацца з намі',
        },
      ],
    },
    footer: {
      tagline: 'Corevia Desktop і Corevia Server — абароненая натыўная CRM',
      platforms: 'Падтрымка: macOS/Windows',
      copyright: '© 2026 Corevia',
    },
  },
};
