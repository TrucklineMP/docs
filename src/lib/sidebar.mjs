// Sidebar topics for starlight-sidebar-topics. Kept out of astro.config.mjs so
// scripts/validate-docs.mjs can import it without loading Astro, and check that
// every slug has an English page, every English page is in the sidebar, and
// every translation key is a known locale.
//
// Topic labels are translated with the object form (label: { en, ru, ... });
// groups and links use `translations`. Keys are BCP-47 tags (the `lang` of
// each locale in src/lib/locales.mjs).

/** @type {import('starlight-sidebar-topics').StarlightSidebarTopicsUserConfig} */
export const sidebarTopics = [
  {
    label: {
      en: "Web Docs",
      "pt-PT": "Documentação Web",
      "pt-BR": "Documentação Web",
      ru: "Веб-документация",
      fr: "Documentation Web",
      "zh-CN": "Web 文档",
    },
    link: "web-docs/vtc/creating",
    icon: "open-book",
    items: [
      {
        label: "VTC Programs",
        translations: {
          "pt-PT": "Programas VTC",
          "pt-BR": "Programas VTC",
          ru: "Программы VTC",
          de: "VTC Programme",
          fr: "Programmes VTC",
          "zh-CN": "VTC 计划",
        },
        collapsed: false,
        items: [
          {
            slug: "web-docs/vtc-programs/verified",
            label: "Verified VTC Program",
            translations: {
              "pt-PT": "Programa de VTC Verificada",
              "pt-BR": "Programa de VTCs Verificadas",
              ru: "Программа верификации VTC",
              de: "Verifizierungsprogramm für VTCs",
              fr: "Programme des VTC Vérifiées",
              "zh-CN": "认证 VTC 计划",
            },
          },
          {
            slug: "web-docs/vtc-programs/discord-role",
            label: "Verified VTC Discord Role",
            translations: {
              "pt-PT": "Cargo Discord de VTC Verificada",
              "pt-BR": "Cargo do Discord para VTCs Verificadas",
              ru: "Роль Discord верифицированного VTC",
              de: "Verifizierte VTC-Discord-Rolle",
              fr: "Rôle Discord VTC Vérifiée",
              "zh-CN": "认证 VTC Discord 身份组",
            },
          },
          {
            slug: "web-docs/vtc-programs/partnered",
            label: "Partnered VTC Program",
            translations: {
              "pt-PT": "Programa de VTC Parceira",
              "pt-BR": "Programa de VTCs Parceiras",
              ru: "Партнёрская программа VTC",
              de: "Partner-VTC-Programm",
              fr: "Programme des VTC Partenaires",
              "zh-CN": "合作伙伴 VTC 计划",
            },
          },
          {
            slug: "web-docs/vtc-programs/livery-guidelines",
            label: "VTC Livery Guidelines",
            translations: {
              "pt-PT": "Diretrizes de Pintura VTC",
              "pt-BR": "Diretrizes de Pintura para VTCs",
              ru: "Правила оформления окрасок VTC",
              de: "VTC-Lackierungsrichtlinien",
              fr: "Directives de livrée VTC",
              "zh-CN": "VTC 涂装指南",
            },
          },
        ],
      },
      {
        label: "VTC Guides",
        translations: {
          "pt-PT": "Guias de VTC",
          "pt-BR": "Guias de VTC",
          ru: "Руководства по VTC",
          fr: "Guides VTC",
          "zh-CN": "VTC 指南",
        },
        collapsed: false,
        items: [
          {
            slug: "web-docs/vtc/creating",
            label: "Creating a VTC",
            translations: {
              "pt-PT": "Criar uma VTC",
              "pt-BR": "Criar uma VTC",
              ru: "Создание VTC",
              fr: "Créer une VTC",
              "zh-CN": "创建 VTC",
            },
          },
          {
            slug: "web-docs/vtc/directory",
            label: "VTC Directory",
            translations: {
              "pt-PT": "Diretório de VTCs",
              "pt-BR": "Diretório de VTCs",
              ru: "Каталог VTC",
              fr: "Annuaire VTC",
              "zh-CN": "VTC 目录",
            },
          },
          {
            slug: "web-docs/vtc/general-settings",
            label: "General Settings",
            translations: {
              "pt-PT": "Definições Gerais",
              "pt-BR": "Configurações Gerais",
              ru: "Общие настройки",
              de: "Allgemeine VTC-Einstellungen",
              fr: "Paramètres généraux",
              "zh-CN": "常规设置",
            },
          },
          {
            slug: "web-docs/vtc/appearance",
            label: "Appearance",
            translations: {
              "pt-PT": "Aparência",
              "pt-BR": "Aparência",
              ru: "Оформление",
              fr: "Apparence",
              "zh-CN": "外观",
            },
          },
          {
            slug: "web-docs/vtc/member-activity",
            label: "Member Activity",
            translations: {
              "pt-PT": "Atividade dos Membros",
              "pt-BR": "Atividade dos Membros",
              ru: "Активность участников",
              fr: "Activité des membres",
              "zh-CN": "成员活动",
            },
          },
          {
            slug: "web-docs/vtc/roles-permissions",
            label: "Roles & Permissions",
            translations: {
              "pt-PT": "Cargos e Permissões",
              "pt-BR": "Cargos e Permissões",
              ru: "Роли и права доступа",
              fr: "Rôles et permissions",
              "zh-CN": "角色与权限",
            },
          },
          {
            slug: "web-docs/vtc/member-management",
            label: "Member Management",
            translations: {
              "pt-PT": "Gestão de Membros",
              "pt-BR": "Gerenciamento de Membros",
              ru: "Управление участниками",
              fr: "Gestion des membres",
              "zh-CN": "成员管理",
            },
          },
          {
            slug: "web-docs/vtc/recruitment",
            label: "Recruitment",
            translations: {
              "pt-PT": "Recrutamento",
              "pt-BR": "Recrutamento",
              ru: "Набор участников",
              fr: "Recrutement",
              "zh-CN": "招募",
            },
          },
          {
            slug: "web-docs/vtc/events",
            label: "Events",
            translations: {
              "pt-PT": "Eventos",
              "pt-BR": "Eventos",
              ru: "Мероприятия",
              fr: "Événements",
              "zh-CN": "活动",
            },
          },
          {
            slug: "web-docs/vtc/integrations",
            label: "Integrations",
            translations: {
              "pt-PT": "Integrações",
              "pt-BR": "Integrações",
              ru: "Интеграции",
              fr: "Intégrations",
              "zh-CN": "集成",
            },
          },
          {
            slug: "web-docs/vtc/news",
            label: "News",
            translations: {
              "pt-PT": "Notícias",
              "pt-BR": "Notícias",
              ru: "Новости",
              fr: "Actualités",
              "zh-CN": "新闻",
            },
          },
          {
            slug: "web-docs/vtc/gallery",
            label: "Gallery",
            translations: {
              "pt-PT": "Galeria",
              "pt-BR": "Galeria",
              ru: "Галерея",
              fr: "Galerie",
              "zh-CN": "图库",
            },
          },
          {
            slug: "web-docs/vtc/announcements",
            label: "Announcements",
            translations: {
              "pt-PT": "Anúncios",
              "pt-BR": "Anúncios",
              ru: "Уведомления",
              fr: "Annonces",
              "zh-CN": "公告",
            },
          },
          {
            slug: "web-docs/vtc/discord-verification",
            label: "Discord Verification",
            translations: {
              "pt-PT": "Verificação Discord",
              "pt-BR": "Verificação do Discord",
              ru: "Верификация Discord",
              de: "VTC-Discord-Server-Verifizierung",
              fr: "Vérification Discord",
              "zh-CN": "Discord 验证",
            },
          },
          {
            slug: "web-docs/vtc/visibility",
            label: "Visibility",
            translations: {
              "pt-PT": "Visibilidade",
              "pt-BR": "Visibilidade",
              ru: "Видимость",
              fr: "Visibilité",
              "zh-CN": "可见性",
            },
          },
          {
            slug: "web-docs/vtc/sister-companies",
            label: "Sister Companies",
            translations: {
              "pt-PT": "Empresas Irmãs",
              "pt-BR": "Empresas Irmãs",
              ru: "Родственные компании",
              fr: "Entreprises sœurs",
              "zh-CN": "姊妹公司",
            },
          },
          {
            slug: "web-docs/vtc/partnerships",
            label: "Partnerships",
            translations: {
              "pt-PT": "Parcerias",
              "pt-BR": "Parcerias",
              ru: "Партнёрства",
              fr: "Partenariats",
              "zh-CN": "合作伙伴关系",
            },
          },
          {
            slug: "web-docs/vtc/activity-log",
            label: "Activity Log",
            translations: {
              "pt-PT": "Registo de Atividade",
              "pt-BR": "Registro de Atividade",
              ru: "Журнал активности",
              fr: "Journal d'activité",
              "zh-CN": "活动日志",
            },
          },
          {
            slug: "web-docs/vtc/analytics",
            label: "Analytics",
            translations: {
              "pt-PT": "Análises",
              "pt-BR": "Análises",
              ru: "Аналитика",
              fr: "Statistiques",
              "zh-CN": "数据分析",
            },
          },
          {
            slug: "web-docs/vtc/support-tickets",
            label: "Support Tickets",
            translations: {
              "pt-PT": "Tickets de Suporte",
              "pt-BR": "Tickets de Suporte",
              ru: "Тикеты поддержки",
              fr: "Tickets de support",
              "zh-CN": "支持工单",
            },
          },
          {
            slug: "web-docs/vtc/disbanding",
            label: "Disbanding a VTC",
            translations: {
              "pt-PT": "Dissolver uma VTC",
              "pt-BR": "Dissolver uma VTC",
              ru: "Расформирование VTC",
              fr: "Dissoudre une VTC",
              "zh-CN": "解散 VTC",
            },
          },
        ],
      },
      {
        label: "Discord Bot",
        translations: {
          "pt-PT": "Bot Discord",
          "pt-BR": "Bot do Discord",
          ru: "Бот Discord",
          fr: "Bot Discord",
          "zh-CN": "Discord 机器人",
        },
        collapsed: false,
        items: [
          {
            slug: "web-docs/discord-bot/connection-flows",
            label: "Connection Flows",
            translations: {
              "pt-PT": "Fluxos de Ligação",
              "pt-BR": "Fluxos de Conexão",
              ru: "Варианты подключения Discord",
              fr: "Flux de connexion",
              "zh-CN": "连接流程",
            },
          },
          {
            slug: "web-docs/discord-bot/linked-roles",
            label: "Linked Roles",
            translations: {
              "pt-PT": "Cargos Ligados",
              "pt-BR": "Linked Roles",
              ru: "Привязанные Роли",
              fr: "Rôles liés",
              "zh-CN": "关联身份组",
            },
          },
          {
            slug: "web-docs/discord-bot/notifications",
            label: "Discord Notifications",
            translations: {
              "pt-PT": "Notificações Discord",
              "pt-BR": "Notificações do Discord",
              ru: "Уведомления Discord",
              fr: "Notifications Discord",
              "zh-CN": "Discord 通知",
            },
          },
          {
            slug: "web-docs/discord-bot/official-server",
            label: "Official Discord Server",
            translations: {
              "pt-PT": "Servidor Discord Oficial",
              "pt-BR": "Servidor Oficial do Discord",
              ru: "Официальный сервер Discord",
              fr: "Serveur Discord officiel",
              "zh-CN": "官方 Discord 服务器",
            },
          },
        ],
      },
      {
        label: "Account Guides",
        translations: {
          "pt-PT": "Guias de Conta",
          "pt-BR": "Guias de Conta",
          ru: "Руководства по учетным записям",
          fr: "Guides de compte",
          "zh-CN": "账户指南",
        },
        collapsed: false,
        items: [
          {
            slug: "web-docs/account/profile-settings",
            label: "Profile Settings",
            translations: {
              "pt-PT": "Definições de Perfil",
              "pt-BR": "Configurações de Perfil",
              ru: "Настройки профиля",
              de: "Profileinstellungen",
              fr: "Paramètres du profil",
              "zh-CN": "个人资料设置",
            },
          },
          {
            slug: "web-docs/account/public-profile",
            label: "Public Profile",
            translations: {
              "pt-PT": "Perfil Público",
              "pt-BR": "Perfil Público",
              ru: "Публичный профиль",
              fr: "Profil public",
              "zh-CN": "公开个人资料",
            },
          },
          {
            slug: "web-docs/account/user-directory",
            label: "User Directory",
            translations: {
              "pt-PT": "Diretório de Utilizadores",
              "pt-BR": "Diretório de Usuários",
              ru: "Каталог пользователей",
              fr: "Annuaire des utilisateurs",
              "zh-CN": "用户目录",
            },
          },
          {
            slug: "web-docs/account/security",
            label: "Account Security",
            translations: {
              "pt-PT": "Segurança da Conta",
              "pt-BR": "Segurança da Conta",
              ru: "Безопасность аккаунта",
              de: "Kontosicherheit",
              fr: "Sécurité du compte",
              "zh-CN": "账户安全",
            },
          },
          {
            slug: "web-docs/account/connections",
            label: "Connections",
            translations: {
              "pt-PT": "Ligações",
              "pt-BR": "Conexões",
              ru: "Подключённые аккаунты",
              fr: "Connexions",
              "zh-CN": "关联账号",
            },
          },
          {
            slug: "web-docs/account/regional-timezone",
            label: "Regional & Timezone",
            translations: {
              "pt-PT": "Região e Fuso Horário",
              "pt-BR": "Região e Fuso Horário",
              ru: "Регион и часовой пояс",
              fr: "Région et fuseau horaire",
              "zh-CN": "地区与时区",
            },
          },
          {
            slug: "web-docs/account/notifications",
            label: "Notifications",
            translations: {
              "pt-PT": "Notificações",
              "pt-BR": "Notificações",
              ru: "Уведомления",
              fr: "Notifications",
              "zh-CN": "通知",
            },
          },
          {
            slug: "web-docs/account/appearance-preferences",
            label: "Appearance & Preferences",
            translations: {
              "pt-PT": "Aparência e Preferências",
              "pt-BR": "Aparência e Preferências",
              ru: "Внешний вид и предпочтения",
              fr: "Apparence et préférences",
              "zh-CN": "外观与偏好",
            },
          },
          {
            slug: "web-docs/account/supporter",
            label: "Supporter & Premium",
            translations: {
              "pt-PT": "Apoiante e Premium",
              "pt-BR": "Supporter e Premium",
              ru: "Бонусы спонсоров и Patreon",
              fr: "Supporter et Premium",
              "zh-CN": "Supporter 与 Premium",
            },
          },
          {
            slug: "web-docs/account/forum",
            label: "Forum",
            translations: {
              "pt-PT": "Fórum",
              "pt-BR": "Fórum",
              ru: "Форум",
              fr: "Forum",
              "zh-CN": "论坛",
            },
          },
          {
            slug: "web-docs/account/support-tickets",
            label: "Support Tickets",
            translations: {
              "pt-PT": "Tickets de Suporte",
              "pt-BR": "Tickets de Suporte",
              ru: "Поддержка",
              fr: "Tickets de support",
              "zh-CN": "支持工单",
            },
          },
          {
            slug: "web-docs/account/bans-appeals",
            label: "Bans & Appeals",
            translations: {
              "pt-PT": "Banimentos e Recursos",
              "pt-BR": "Banimentos e Recursos",
              ru: "Баны и апелляции",
              fr: "Bans et appels",
              "zh-CN": "封禁与申诉",
            },
          },
          {
            slug: "web-docs/account/standing-licence",
            label: "Standing & Driver Licence",
            translations: {
              "pt-PT": "Reputação e Carta de Condução",
              "pt-BR": "Status e Carteira de Motorista",
              ru: "Репутация и водительские права",
              fr: "Réputation et permis de conduite",
              "zh-CN": "信誉与驾驶执照",
            },
          },
          {
            slug: "web-docs/account/deletion",
            label: "Account Deletion",
            translations: {
              "pt-PT": "Eliminação de Conta",
              "pt-BR": "Exclusão da Conta",
              ru: "Удаление аккаунта",
              fr: "Suppression du compte",
              "zh-CN": "注销账户",
            },
          },
        ],
      },
      {
        label: "Platform Guides",
        translations: {
          "pt-PT": "Guias da Plataforma",
          "pt-BR": "Guias da Plataforma",
          ru: "Руководства по платформе",
          fr: "Guides de la plateforme",
          "zh-CN": "平台指南",
        },
        collapsed: false,
        items: [
          {
            slug: "web-docs/platform/news",
            label: "Platform News",
            translations: {
              "pt-PT": "Notícias da Plataforma",
              "pt-BR": "Notícias da Plataforma",
              ru: "Новости платформы",
              fr: "Actualités de la plateforme",
              "zh-CN": "平台新闻",
            },
          },
          {
            slug: "web-docs/platform/polls",
            label: "Community Polls",
            translations: {
              "pt-PT": "Sondagens da Comunidade",
              "pt-BR": "Enquetes da Comunidade",
              ru: "Опросы сообщества",
              fr: "Sondages communautaires",
              "zh-CN": "社区投票",
            },
          },
          {
            slug: "web-docs/platform/programs",
            label: "Programs & Recognition",
            translations: {
              "pt-PT": "Programas e Reconhecimento",
              "pt-BR": "Programas e Reconhecimento",
              ru: "Программы и признание",
              fr: "Programmes et reconnaissance",
              "zh-CN": "计划与表彰",
            },
          },
          {
            slug: "web-docs/platform/changelog-status",
            label: "Status & Changelog",
            translations: {
              "pt-PT": "Estado e Registo de Alterações",
              "pt-BR": "Status e Changelog",
              ru: "Статус и список изменений",
              fr: "Statut et journal des modifications",
              "zh-CN": "服务状态与更新日志",
            },
          },
        ],
      },
      {
        label: "Contribute",
        translations: {
          "pt-PT": "Contribuir",
          "pt-BR": "Contribuir",
          ru: "Внесите вклад",
          fr: "Contribuer",
          "zh-CN": "参与贡献",
        },
        collapsed: false,
        items: [
          {
            slug: "web-docs/contribute/contributors",
            label: "Contributors",
            translations: {
              "pt-PT": "Contribuidores",
              "pt-BR": "Colaboradores",
              ru: "Участники",
              fr: "Contributeurs",
              "zh-CN": "贡献者",
            },
          },
          {
            slug: "web-docs/contribute/contributing",
            label: "Translate Documentation",
            translations: {
              "pt-PT": "Traduzir a Documentação",
              "pt-BR": "Traduzir a Documentação",
              ru: "Перевод документации",
              fr: "Traduire la documentation",
              "zh-CN": "翻译文档",
            },
          },
          {
            slug: "web-docs/contribute/translation-status",
            label: "Translation Status",
            translations: {
              "pt-PT": "Estado das Traduções",
              "pt-BR": "Status das Traduções",
              ru: "Статус перевода",
              fr: "Statut des traductions",
              "zh-CN": "翻译状态",
            },
          },
        ],
      },
    ],
  },
  {
    label: {
      en: "Web API",
      "pt-PT": "API Web",
      "pt-BR": "API Web",
      ru: "Веб API",
      fr: "API Web",
      "zh-CN": "Web API",
    },
    link: "web-api/overview",
    icon: "setting",
    items: [
      {
        label: "Getting Started",
        translations: {
          "pt-PT": "Primeiros Passos",
          "pt-BR": "Primeiros Passos",
          ru: "Начало работы",
          fr: "Démarrage",
          "zh-CN": "快速入门",
        },
        collapsed: false,
        items: [
          {
            slug: "web-api/overview",
            label: "Platform Overview",
            translations: {
              "pt-PT": "Visão Geral da Plataforma",
              "pt-BR": "Visão Geral da Plataforma",
              ru: "Обзор платформы",
              fr: "Vue d'ensemble de la plateforme",
              "zh-CN": "平台概览",
            },
          },
          {
            slug: "web-api/console",
            label: "Developer Console",
            translations: {
              "pt-PT": "Consola de Programador",
              "pt-BR": "Console do Desenvolvedor",
              ru: "Консоль разработчика",
              fr: "Console développeur",
              "zh-CN": "开发者控制台",
            },
          },
        ],
      },
      {
        label: "Public API",
        translations: {
          "pt-PT": "API Pública",
          "pt-BR": "API Pública",
          ru: "Публичный API",
          fr: "API publique",
          "zh-CN": "公共 API",
        },
        collapsed: false,
        items: [
          {
            slug: "web-api/public-api",
            label: "Public API",
            translations: {
              "pt-PT": "API Pública",
              "pt-BR": "API Pública",
              ru: "Публичный API",
              fr: "API publique",
              "zh-CN": "公共 API",
            },
          },
          {
            slug: "web-api/public-api/doc",
            label: "Doc",
            translations: {
              "pt-PT": "Referência",
              "pt-BR": "Referência",
              ru: "Справочник",
              fr: "Référence",
              "zh-CN": "API 文档",
            },
          },
          {
            slug: "web-api/leaked-secrets",
            label: "Leaked API Keys & Secrets",
            translations: {
              "pt-PT": "Fuga de Chaves de API e Segredos",
              "pt-BR": "Chaves de API e Segredos Expostos",
              ru: "Утечка API-ключей и секретов",
              fr: "Clés API et secrets exposés",
              "zh-CN": "API 密钥与机密泄露",
            },
          },
        ],
      },
      {
        label: "TypeScript SDK",
        translations: {
          "pt-PT": "SDK TypeScript",
          "pt-BR": "SDK TypeScript",
          ru: "TypeScript SDK",
          fr: "SDK TypeScript",
          "zh-CN": "TypeScript SDK",
        },
        collapsed: false,
        items: [
          {
            slug: "web-api/sdk",
            label: "TypeScript SDK",
            translations: {
              "pt-PT": "SDK TypeScript",
              "pt-BR": "SDK TypeScript",
              ru: "TypeScript SDK",
              fr: "SDK TypeScript",
              "zh-CN": "TypeScript SDK",
            },
          },
          {
            slug: "web-api/sdk-contributing",
            label: "Contributing to the SDK",
            translations: {
              "pt-PT": "Contribuir para o SDK",
              "pt-BR": "Contribuir para o SDK",
              ru: "Вклад в SDK",
              fr: "Contribuer au SDK",
              "zh-CN": "参与 SDK 开发",
            },
          },
          {
            slug: "web-api/i18n-translations",
            label: "i18n & Translations",
            translations: {
              "pt-PT": "i18n e Traduções",
              "pt-BR": "i18n e Traduções",
              ru: "Локализация и переводы",
              fr: "i18n et traductions",
              "zh-CN": "国际化与翻译",
            },
          },
        ],
      },
      {
        label: "Integrations",
        translations: {
          "pt-PT": "Integrações",
          "pt-BR": "Integrações",
          ru: "Интеграции",
          fr: "Intégrations",
          "zh-CN": "集成",
        },
        collapsed: false,
        items: [
          {
            slug: "web-api/oauth-apps",
            label: "OAuth Apps",
            translations: {
              "pt-PT": "Aplicações OAuth",
              "pt-BR": "Aplicativos OAuth",
              ru: "Приложения OAuth",
              fr: "Applications OAuth",
              "zh-CN": "OAuth 应用",
            },
          },
          {
            slug: "web-api/webhooks",
            label: "Webhooks",
            translations: {
              "pt-PT": "Webhooks",
              "pt-BR": "Webhooks",
              ru: "Вебхуки",
              fr: "Webhooks",
              "zh-CN": "Webhooks",
            },
          },
        ],
      },
    ],
  },
  {
    label: {
      en: "Game Docs",
      fr: "Documentation du jeu",
      "pt-PT": "Documentação do Jogo",
      "pt-BR": "Documentação do Jogo",
      "zh-CN": "游戏文档",
    },
    link: "game-docs",
    icon: "seti:asm",
    items: [
      {
        label: "Game Docs",
        translations: {
          fr: "Documentation du jeu",
          "pt-PT": "Documentação do Jogo",
          "pt-BR": "Documentação do Jogo",
          "zh-CN": "游戏文档",
        },
        collapsed: false,
        items: [
          {
            slug: "game-docs",
            label: "Overview",
            translations: {
              fr: "Vue d'ensemble",
              "pt-PT": "Visão Geral",
              "pt-BR": "Visão Geral",
              "zh-CN": "概览",
            },
          },
        ],
      },
    ],
  },
  {
    label: {
      en: "Game SDK",
      fr: "SDK du jeu",
      "pt-PT": "SDK do Jogo",
      "pt-BR": "SDK do Jogo",
      "zh-CN": "游戏 SDK",
    },
    link: "game-sdk",
    icon: "puzzle",
    items: [
      {
        label: "Game SDK",
        translations: {
          fr: "SDK du jeu",
          "pt-PT": "SDK do Jogo",
          "pt-BR": "SDK do Jogo",
          "zh-CN": "游戏 SDK",
        },
        collapsed: false,
        items: [
          {
            slug: "game-sdk",
            label: "Overview",
            translations: {
              fr: "Vue d'ensemble",
              "pt-PT": "Visão Geral",
              "pt-BR": "Visão Geral",
              "zh-CN": "概览",
            },
          },
        ],
      },
    ],
  },
];
