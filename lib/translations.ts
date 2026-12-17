import type { SupportedLocale } from '@/lib/i18n';
import type { MediaToolKind } from '@/lib/url-validator';

export interface UiDictionary {
  locale: SupportedLocale;
  brand: string;
  trustLine: string;
  nav: {
    tools: string;
    howTo: string;
    guides: string;
    faq: string;
    responsibleUse: string;
    openTool: string;
    menuOpen: string;
    menuClose: string;
  };
  breadcrumbs: {
    home: string;
  };
  hero: {
    headline: string;
    subheading: string;
  };
  tool: {
    workspaceLabel: string;
    modeTitle: string;
    modeSubtitle: string;
    placeholder: string;
    pasteButton: string;
    submitButton: string;
    loadingLabel: string;
    trySamplesLabel: string;
    publicSamplePrefix: string;
    privateSampleLabel: string;
    removedSampleLabel: string;
    turnstileReady: string;
    turnstilePlaceholder: string;
    privacyHint: string;
    declinedTitle: string;
    demoPreviewLabel: string;
    publicPreviewLabel: string;
    cachedLabel: string;
    rightsPrefix: string;
    rightsBody: string;
    rightsWarning: string;
    downloadPrefix: string;
    providerLabel: string;
    zeroStoredLabel: string;
    removalLinkLabel: string;
    emptyInputError: string;
    networkError: string;
    tabs: Record<MediaToolKind, string>;
  };
  sections: {
    stepsTitle: string;
    stepsSubtitle: string;
    steps: Array<{ number: string; title: string; body: string }>;
    directoryTitle: string;
    directorySubtitle: string;
    directoryCta: string;
    formatGuidePrefix: string;
    formatGuideSuffix: string;
    safeguardsTitle: string;
    safeguardsSubtitle: string;
    safeguards: Array<{ title: string; body: string }>;
    responsibleTitle: string;
    responsibleBody: string;
    responsibleBtn: string;
    removalBtn: string;
    faqTitle: string;
    faqViewAll: string;
  };
  guidesCarousel: {
    title: string;
    subtitle: string;
    viewAll: string;
    readGuide: string;
    prevSlide: string;
    nextSlide: string;
    pauseAuto: string;
    playAuto: string;
  };
  footer: {
    description: string;
    cookieSettings: string;
    toolsHeading: string;
    guidesHeading: string;
    legalHeading: string;
    languageLabel: string;
    allRightsReserved: string;
    supportLabel: string;
    removalLabel: string;
  };
  theme: {
    light: string;
    dark: string;
    auto: string;
  };
  languageSwitcher: {
    label: string;
    searchPlaceholder: string;
    noResults: string;
  };
}

const EN: UiDictionary = {
  locale: 'en',
  brand: 'Savesify',
  trustLine: 'No login · Public posts only · No files stored',
  nav: {
    tools: 'Tools',
    howTo: 'How To',
    guides: 'Guides',
    faq: 'FAQ',
    responsibleUse: 'Responsible Use',
    openTool: 'Open Tool',
    menuOpen: 'Open navigation menu',
    menuClose: 'Close navigation menu',
  },
  breadcrumbs: { home: 'Home' },
  hero: {
    headline: 'Save public Instagram posts you own or have permission to use',
    subheading:
      'Paste a public Instagram video, Reel, photo carousel, Story, or profile link below. Savesify verifies link safety, refuses private or blocked content, and never stores downloaded files.',
  },
  tool: {
    workspaceLabel: 'Instagram public link tool',
    modeTitle: 'Demo Preview Mode',
    modeSubtitle: 'Live lookups disabled by default',
    placeholder: 'Paste a public instagram.com or instagr.am link...',
    pasteButton: 'Paste',
    submitButton: 'Fetch Media Info',
    loadingLabel: 'Checking link...',
    trySamplesLabel: 'Try demo samples:',
    publicSamplePrefix: 'Public',
    privateSampleLabel: 'Private refusal',
    removedSampleLabel: 'Removed-link refusal',
    turnstileReady: 'Human check ready',
    turnstilePlaceholder: 'Turnstile protection ready',
    privacyHint:
      'Supports public instagram.com and instagr.am links only. Private accounts and login-protected posts are automatically refused.',
    declinedTitle: 'Request Declined',
    demoPreviewLabel: 'Demo Sample Preview',
    publicPreviewLabel: 'Public Media Preview',
    cachedLabel: 'Cached metadata',
    rightsPrefix: 'Responsible-use confirmation:',
    rightsBody:
      'I confirm that this is my own public content or I have explicit permission from the rightsholder to save a copy for lawful use.',
    rightsWarning: 'Please confirm ownership or permission above before saving any file.',
    downloadPrefix: 'Download',
    providerLabel: 'Provider',
    zeroStoredLabel: 'Zero files stored on server',
    removalLinkLabel: 'Rightsholder removal request',
    emptyInputError: 'Paste a public instagram.com or instagr.am URL to inspect.',
    networkError: 'Could not reach the lookup service. Please try again in a moment.',
    tabs: {
      video: 'Video',
      reels: 'Reels',
      photo: 'Photo & Carousel',
      story: 'Story & Highlights',
      profile_picture: 'Profile Picture',
    },
  },
  sections: {
    stepsTitle: 'How Savesify works in three clear steps',
    stepsSubtitle:
      'Every lookup runs through strict domain validation and rightsholder checks before showing any file options.',
    steps: [
      {
        number: '01',
        title: 'Share a public post URL',
        body: 'Copy a public instagram.com or instagr.am link from your browser or the Instagram share sheet. Tracking parameters are stripped automatically.',
      },
      {
        number: '02',
        title: 'Inspect preview & rights',
        body: 'Savesify confirms the URL is not on our removal blocklist and asks the configured provider for public media details. Private links are refused.',
      },
      {
        number: '03',
        title: 'Save directly to device',
        body: 'Check the ownership or permission confirmation and download the file directly to your iPhone, Android, Windows, or Mac folder.',
      },
    ],
    directoryTitle: 'Dedicated tools for every public format',
    directorySubtitle:
      'Each format has its own dedicated guide covering supported URL patterns, device instructions, and format limits.',
    directoryCta: 'Device guides',
    formatGuidePrefix: 'Instagram',
    formatGuideSuffix: 'Dedicated public lookup guide, device steps, and FAQ.',
    safeguardsTitle: 'Built with privacy, security, and creator rights first',
    safeguardsSubtitle:
      'No hidden tracking, no account harvesting, and zero persistent media storage.',
    safeguards: [
      {
        title: 'Strict allowlist & zero logins',
        body: 'Only public instagram.com and instagr.am URLs are accepted. Private network ranges, off-domain redirects, cookies, and account logins are blocked at the server boundary.',
      },
      {
        title: 'Zero media files stored',
        body: 'Savesify never saves images or videos to disk. Metadata is cached in Redis for at most 6 hours using one-way hashed keys so full URLs are never logged.',
      },
      {
        title: 'Permanent rightsholder blocklist',
        body: 'Creators and copyright holders can permanently block any URL or username through our self-serve removal request form.',
      },
      {
        title: 'Clear boundaries on audio & privacy',
        body: 'Savesify does not offer MP3 extraction of licensed music, anonymous Story viewer tracking, follower exports, or profile monitoring.',
      },
    ],
    responsibleTitle: 'Responsible use & copyright compliance',
    responsibleBody:
      'Public visibility on Instagram does not waive copyright. Use Savesify only to archive your own posts or content you have explicit permission to save. Rightsholders can request permanent removal at any time.',
    responsibleBtn: 'Responsible Use',
    removalBtn: 'Removal Request',
    faqTitle: 'Frequently asked questions',
    faqViewAll: 'View all FAQs',
  },
  guidesCarousel: {
    title: 'Guides & archiving handbook',
    subtitle:
      'Explore practical tutorials covering creator backups, copyright permissions, video formats, Reels workflows, and mobile browser tips.',
    viewAll: 'All guides',
    readGuide: 'Read guide',
    prevSlide: 'Previous topic',
    nextSlide: 'Next topic',
    pauseAuto: 'Pause auto-cycle',
    playAuto: 'Play auto-cycle',
  },
  footer: {
    description:
      'A responsible utility for saving public Instagram content you own or have explicit permission to use. No login required and zero files stored.',
    cookieSettings: 'Cookie & Privacy Settings',
    toolsHeading: 'Public Tools',
    guidesHeading: 'Guides & Support',
    legalHeading: 'Legal & Safety',
    languageLabel: 'Language',
    allRightsReserved: 'All rights reserved.',
    supportLabel: 'Support',
    removalLabel: 'Removal notices',
  },
  theme: { light: 'Light', dark: 'Dark', auto: 'Auto' },
  languageSwitcher: {
    label: 'Language',
    searchPlaceholder: 'Search 18 languages...',
    noResults: 'No matching language',
  },
};

type PartialOverride = {
  trustLine?: string;
  nav?: Partial<UiDictionary['nav']>;
  breadcrumbs?: Partial<UiDictionary['breadcrumbs']>;
  hero?: Partial<UiDictionary['hero']>;
  tool?: Partial<Omit<UiDictionary['tool'], 'tabs'>> & {
    tabs?: Partial<UiDictionary['tool']['tabs']>;
  };
  sections?: Partial<UiDictionary['sections']>;
  guidesCarousel?: Partial<UiDictionary['guidesCarousel']>;
  footer?: Partial<UiDictionary['footer']>;
  theme?: Partial<UiDictionary['theme']>;
  languageSwitcher?: Partial<UiDictionary['languageSwitcher']>;
};

function buildDict(locale: SupportedLocale, over: PartialOverride): UiDictionary {
  return {
    locale,
    brand: EN.brand,
    trustLine: over.trustLine ?? EN.trustLine,
    nav: { ...EN.nav, ...over.nav },
    breadcrumbs: { ...EN.breadcrumbs, ...over.breadcrumbs },
    hero: { ...EN.hero, ...over.hero },
    tool: {
      ...EN.tool,
      ...over.tool,
      tabs: { ...EN.tool.tabs, ...over.tool?.tabs },
    },
    sections: { ...EN.sections, ...over.sections },
    guidesCarousel: { ...EN.guidesCarousel, ...over.guidesCarousel },
    footer: { ...EN.footer, ...over.footer },
    theme: { ...EN.theme, ...over.theme },
    languageSwitcher: { ...EN.languageSwitcher, ...over.languageSwitcher },
  };
}

const OVERRIDES: Record<SupportedLocale, PartialOverride> = {
  en: {},
  es: {
    trustLine: 'Sin inicio de sesión · Solo publicaciones públicas · Sin archivos guardados',
    nav: { tools: 'Herramientas', howTo: 'Cómo usar', guides: 'Guías', faq: 'FAQ', responsibleUse: 'Uso responsable', openTool: 'Abrir herramienta' },
    breadcrumbs: { home: 'Inicio' },
    hero: {
      headline: 'Guarda publicaciones públicas de Instagram propias o con permiso',
      subheading: 'Pega un enlace público de video, Reel, carrusel, Historia o perfil. Savesify valida la seguridad del enlace, rechaza cuentas privadas y nunca almacena archivos.',
    },
    tool: {
      modeTitle: 'Modo vista previa',
      modeSubtitle: 'Consultas en vivo desactivadas por defecto',
      placeholder: 'Pega un enlace público de instagram.com o instagr.am...',
      pasteButton: 'Pegar',
      submitButton: 'Obtener info',
      loadingLabel: 'Verificando enlace...',
      trySamplesLabel: 'Probar ejemplos:',
      publicSamplePrefix: 'Público',
      privateSampleLabel: 'Rechazo privado',
      removedSampleLabel: 'Enlace bloqueado',
      rightsPrefix: 'Confirmación de uso responsable:',
      rightsBody: 'Confirmo que este contenido público es mío o cuento con permiso explícito del titular de derechos.',
      rightsWarning: 'Confirma la propiedad o el permiso antes de guardar cualquier archivo.',
      downloadPrefix: 'Descargar',
      tabs: { video: 'Video', reels: 'Reels', photo: 'Foto y Carrusel', story: 'Historias', profile_picture: 'Foto de perfil' },
    },
    sections: {
      stepsTitle: 'Cómo funciona Savesify en tres pasos',
      directoryTitle: 'Herramientas para cada formato público',
      directoryCta: 'Guías por dispositivo',
      safeguardsTitle: 'Diseñado con privacidad y derechos primero',
      responsibleTitle: 'Uso responsable y derechos de autor',
      responsibleBtn: 'Uso responsable',
      removalBtn: 'Solicitud de retiro',
      faqTitle: 'Preguntas frecuentes',
      faqViewAll: 'Ver todas las FAQ',
    },
    guidesCarousel: {
      title: 'Guías y manual de archivo',
      subtitle: 'Tutoriales prácticos sobre copias de seguridad, derechos de autor, formatos de video, Reels y navegadores móviles.',
      viewAll: 'Todas las guías',
      readGuide: 'Leer guía',
      prevSlide: 'Tema anterior',
      nextSlide: 'Siguiente tema',
      pauseAuto: 'Pausar rotación automática',
      playAuto: 'Reanudar rotación automática',
    },
    footer: { cookieSettings: 'Configuración de privacidad', toolsHeading: 'Herramientas', guidesHeading: 'Guías y soporte', legalHeading: 'Legal y seguridad', languageLabel: 'Idioma' },
    theme: { light: 'Claro', dark: 'Oscuro', auto: 'Auto' },
    languageSwitcher: { label: 'Idioma', searchPlaceholder: 'Buscar entre 18 idiomas...' },
  },
  fr: {
    trustLine: 'Sans connexion · Publications publiques uniquement · Aucun fichier stocké',
    nav: { tools: 'Outils', howTo: 'Mode d’emploi', guides: 'Guides', faq: 'FAQ', responsibleUse: 'Usage responsable', openTool: 'Ouvrir l’outil' },
    breadcrumbs: { home: 'Accueil' },
    hero: {
      headline: 'Enregistrez les publications Instagram publiques autorisées',
      subheading: 'Collez un lien public vidéo, Reel, carrousel, Story ou profil ci-dessous. Savesify vérifie le lien, refuse le contenu privé et ne stocke aucun média.',
    },
    tool: {
      modeTitle: 'Mode aperçu démo',
      modeSubtitle: 'Requêtes directes désactivées par défaut',
      placeholder: 'Collez un lien public instagram.com ou instagr.am...',
      pasteButton: 'Coller',
      submitButton: 'Analyser le lien',
      loadingLabel: 'Vérification...',
      trySamplesLabel: 'Tester un exemple :',
      publicSamplePrefix: 'Public',
      privateSampleLabel: 'Refus privé',
      removedSampleLabel: 'Lien retiré',
      rightsPrefix: 'Confirmation d’usage responsable :',
      rightsBody: 'Je confirme être propriétaire de ce contenu public ou disposer d’une autorisation explicite.',
      rightsWarning: 'Veuillez confirmer vos droits ci-dessus avant de télécharger.',
      downloadPrefix: 'Télécharger',
      tabs: { video: 'Vidéo', reels: 'Reels', photo: 'Photo & Carrousel', story: 'Story', profile_picture: 'Photo de profil' },
    },
    sections: {
      stepsTitle: 'Comment Savesify fonctionne en trois étapes',
      directoryTitle: 'Outils dédiés à chaque format public',
      directoryCta: 'Guides par appareil',
      safeguardsTitle: 'Confidentialité et droits des créateurs',
      responsibleTitle: 'Usage responsable et droit d’auteur',
      responsibleBtn: 'Usage responsable',
      removalBtn: 'Demande de retrait',
      faqTitle: 'Questions fréquentes',
      faqViewAll: 'Toutes les questions',
    },
    guidesCarousel: {
      title: 'Guides et manuel d’archivage',
      subtitle: 'Tutoriels pratiques sur les sauvegardes de créateurs, les droits d’auteur, les formats vidéo, les Reels et les navigateurs mobiles.',
      viewAll: 'Tous les guides',
      readGuide: 'Lire le guide',
      prevSlide: 'Sujet précédent',
      nextSlide: 'Sujet suivant',
      pauseAuto: 'Mettre en pause le défilement',
      playAuto: 'Lancer le défilement',
    },
    footer: { cookieSettings: 'Cookies et confidentialité', toolsHeading: 'Outils publics', guidesHeading: 'Guides et aide', legalHeading: 'Mentions légales', languageLabel: 'Langue' },
    theme: { light: 'Clair', dark: 'Sombre', auto: 'Auto' },
    languageSwitcher: { label: 'Langue', searchPlaceholder: 'Rechercher parmi 18 langues...' },
  },
  de: {
    trustLine: 'Kein Login · Nur öffentliche Beiträge · Keine Speicherung',
    nav: { tools: 'Tools', howTo: 'Anleitung', guides: 'Ratgeber', faq: 'FAQ', responsibleUse: 'Verantwortung', openTool: 'Tool öffnen' },
    breadcrumbs: { home: 'Startseite' },
    hero: {
      headline: 'Öffentliche Instagram-Beiträge rechtssicher speichern',
      subheading: 'Fügen Sie unten einen öffentlichen Link zu Video, Reel, Karussell, Story oder Profil ein. Savesify lehnt private Inhalte ab und speichert keine Mediendateien.',
    },
    tool: {
      modeTitle: 'Demo-Vorschaumodus',
      modeSubtitle: 'Live-Abfragen standardmäßig deaktiviert',
      placeholder: 'Öffentlichen instagram.com- oder instagr.am-Link einfügen...',
      pasteButton: 'Einfügen',
      submitButton: 'Medien prüfen',
      loadingLabel: 'Link wird geprüft...',
      trySamplesLabel: 'Beispiele testen:',
      publicSamplePrefix: 'Öffentlich',
      privateSampleLabel: 'Privat abgelehnt',
      removedSampleLabel: 'Entfernter Link',
      rightsPrefix: 'Bestätigung zur verantwortungsvollen Nutzung:',
      rightsBody: 'Ich bestätige, dass dies mein eigener öffentlicher Inhalt ist oder eine ausdrückliche Erlaubnis vorliegt.',
      rightsWarning: 'Bitte bestätigen Sie oben das Nutzungsrecht vor dem Speichern.',
      downloadPrefix: 'Herunterladen',
      tabs: { video: 'Video', reels: 'Reels', photo: 'Foto & Karussell', story: 'Story', profile_picture: 'Profilbild' },
    },
    sections: {
      stepsTitle: 'So funktioniert Savesify in drei Schritten',
      directoryTitle: 'Spezialisierte Tools für jedes Format',
      directoryCta: 'Geräte-Anleitungen',
      safeguardsTitle: 'Datenschutz und Urheberrecht an erster Stelle',
      responsibleTitle: 'Verantwortungsvolle Nutzung & Urheberrecht',
      responsibleBtn: 'Richtlinien',
      removalBtn: 'Löschantrag',
      faqTitle: 'Häufig gestellte Fragen',
      faqViewAll: 'Alle FAQ ansehen',
    },
    guidesCarousel: {
      title: 'Ratgeber & Archivierungs-Handbuch',
      subtitle: 'Praxisnahe Anleitungen zu Creator-Backups, Urheberrechten, Videoformaten, Reels und mobilen Browsern.',
      viewAll: 'Alle Ratgeber',
      readGuide: 'Ratgeber lesen',
      prevSlide: 'Vorheriges Thema',
      nextSlide: 'Nächstes Thema',
      pauseAuto: 'Auto-Wechsel pausieren',
      playAuto: 'Auto-Wechsel starten',
    },
    footer: { cookieSettings: 'Datenschutz-Einstellungen', toolsHeading: 'Öffentliche Tools', guidesHeading: 'Ratgeber & Hilfe', legalHeading: 'Rechtliches', languageLabel: 'Sprache' },
    theme: { light: 'Hell', dark: 'Dunkel', auto: 'Auto' },
    languageSwitcher: { label: 'Sprache', searchPlaceholder: '18 Sprachen durchsuchen...' },
  },
  pt: {
    trustLine: 'Sem login · Apenas posts públicos · Sem armazenamento de mídia',
    nav: { tools: 'Ferramentas', howTo: 'Como usar', guides: 'Guias', faq: 'FAQ', responsibleUse: 'Uso responsável', openTool: 'Abrir ferramenta' },
    breadcrumbs: { home: 'Início' },
    hero: {
      headline: 'Salve posts públicos do Instagram que são seus ou autorizados',
      subheading: 'Cole abaixo um link público de vídeo, Reel, carrossel, Story ou perfil. O Savesify verifica a segurança, recusa contas privadas e nunca armazena arquivos.',
    },
    tool: {
      modeTitle: 'Modo de demonstração',
      modeSubtitle: 'Consultas ao vivo desativadas por padrão',
      placeholder: 'Cole um link público do instagram.com ou instagr.am...',
      pasteButton: 'Colar',
      submitButton: 'Buscar mídia',
      loadingLabel: 'Verificando link...',
      trySamplesLabel: 'Testar exemplos:',
      publicSamplePrefix: 'Público',
      privateSampleLabel: 'Recusa privada',
      removedSampleLabel: 'Link bloqueado',
      rightsPrefix: 'Confirmação de uso responsável:',
      rightsBody: 'Confirmo que este conteúdo público é meu ou tenho permissão explícita do titular.',
      downloadPrefix: 'Baixar',
      tabs: { video: 'Vídeo', reels: 'Reels', photo: 'Foto e Carrossel', story: 'Story', profile_picture: 'Foto de perfil' },
    },
    sections: {
      stepsTitle: 'Como o Savesify funciona em três passos',
      directoryTitle: 'Ferramentas dedicadas para cada formato',
      directoryCta: 'Guias por dispositivo',
      safeguardsTitle: 'Privacidade e direitos autorais em primeiro lugar',
      responsibleTitle: 'Uso responsável e direitos autorais',
      responsibleBtn: 'Uso responsável',
      removalBtn: 'Solicitar remoção',
      faqTitle: 'Perguntas frequentes',
      faqViewAll: 'Ver todas as FAQ',
    },
    guidesCarousel: {
      title: 'Guias e manual de arquivamento',
      subtitle: 'Tutoriais práticos sobre backups de criadores, direitos autorais, formatos de vídeo, Reels e navegadores móveis.',
      viewAll: 'Todos os guias',
      readGuide: 'Ler guia',
      prevSlide: 'Tópico anterior',
      nextSlide: 'Próximo tópico',
      pauseAuto: 'Pausar rotação automática',
      playAuto: 'Retomar rotação automática',
    },
    footer: { cookieSettings: 'Preferências de privacidade', toolsHeading: 'Ferramentas', guidesHeading: 'Guias e suporte', legalHeading: 'Jurídico', languageLabel: 'Idioma' },
    theme: { light: 'Claro', dark: 'Escuro', auto: 'Auto' },
    languageSwitcher: { label: 'Idioma', searchPlaceholder: 'Pesquisar 18 idiomas...' },
  },
  it: {
    trustLine: 'Nessun accesso · Solo post pubblici · Nessun file salvato',
    nav: { tools: 'Strumenti', howTo: 'Guida', guides: 'Articoli', faq: 'FAQ', responsibleUse: 'Uso responsabile', openTool: 'Apri strumento' },
    breadcrumbs: { home: 'Home' },
    hero: {
      headline: 'Salva post pubblici Instagram tuoi o con autorizzazione',
      subheading: 'Incolla un link pubblico a video, Reel, carosello, Storia o profilo. Savesify verifica il dominio, rifiuta contenuti privati e non archivia mai file.',
    },
    tool: {
      placeholder: 'Incolla un link pubblico instagram.com o instagr.am...',
      pasteButton: 'Incolla',
      submitButton: 'Verifica media',
      loadingLabel: 'Controllo link...',
      downloadPrefix: 'Scarica',
      tabs: { video: 'Video', reels: 'Reels', photo: 'Foto e Carosello', story: 'Storie', profile_picture: 'Foto profilo' },
    },
    sections: {
      stepsTitle: 'Come funziona Savesify in tre passaggi',
      directoryTitle: 'Strumenti dedicati per ogni formato pubblico',
      faqTitle: 'Domande frequenti',
    },
    guidesCarousel: {
      title: 'Guide e manuale di archiviazione',
      subtitle: 'Tutorial pratici su backup per creator, copyright, formati video, Reels e browser mobile.',
      viewAll: 'Tutte le guide',
      readGuide: 'Leggi la guida',
      prevSlide: 'Argomento precedente',
      nextSlide: 'Argomento successivo',
      pauseAuto: 'Pausa scorrimento',
      playAuto: 'Avvia scorrimento',
    },
    footer: { languageLabel: 'Lingua', legalHeading: 'Note legali', toolsHeading: 'Strumenti pubblici', guidesHeading: 'Guide e supporto' },
    theme: { light: 'Chiaro', dark: 'Scuro', auto: 'Auto' },
    languageSwitcher: { label: 'Lingua', searchPlaceholder: 'Cerca tra 18 lingue...' },
  },
  nl: {
    trustLine: 'Geen login · Alleen openbare berichten · Geen bestanden opgeslagen',
    nav: { tools: 'Tools', howTo: 'Handleiding', guides: 'Gidsen', faq: 'FAQ', responsibleUse: 'Verantwoord gebruik', openTool: 'Open tool' },
    breadcrumbs: { home: 'Home' },
    hero: {
      headline: 'Bewaar openbare Instagram-berichten met toestemming',
      subheading: 'Plak hieronder een openbare link naar een video, Reel, carrousel, Story of profiel. Savesify weigert privé-accounts en slaat nooit mediabestanden op.',
    },
    tool: {
      placeholder: 'Plak een openbare instagram.com- of instagr.am-link...',
      pasteButton: 'Plakken',
      submitButton: 'Media ophalen',
      downloadPrefix: 'Downloaden',
      tabs: { video: 'Video', reels: 'Reels', photo: 'Foto & Carrousel', story: 'Story', profile_picture: 'Profielfoto' },
    },
    footer: { languageLabel: 'Taal' },
    theme: { light: 'Licht', dark: 'Donker', auto: 'Auto' },
    languageSwitcher: { label: 'Taal', searchPlaceholder: 'Zoek 18 talen...' },
  },
  pl: {
    trustLine: 'Bez logowania · Tylko publiczne posty · Brak zapisywania plików',
    nav: { tools: 'Narzędzia', howTo: 'Instrukcja', guides: 'Poradniki', faq: 'FAQ', responsibleUse: 'Zasady użycia', openTool: 'Otwórz narzędzie' },
    breadcrumbs: { home: 'Start' },
    hero: {
      headline: 'Zapisuj publiczne posty z Instagrama, do których masz prawa',
      subheading: 'Wklej publiczny link do wideo, Rolki, karuzeli, Relacji lub zdjęcia profilowego. Savesify odrzuca prywatne profile i nie przechowuje żadnych plików.',
    },
    tool: {
      placeholder: 'Wklej publiczny link instagram.com lub instagr.am...',
      pasteButton: 'Wklej',
      submitButton: 'Sprawdź link',
      downloadPrefix: 'Pobierz',
      tabs: { video: 'Wideo', reels: 'Rolki', photo: 'Zdjęcia', story: 'Relacje', profile_picture: 'Zdjęcie profilowe' },
    },
    footer: { languageLabel: 'Język' },
    theme: { light: 'Jasny', dark: 'Ciemny', auto: 'Auto' },
    languageSwitcher: { label: 'Język', searchPlaceholder: 'Szukaj wśród 18 języków...' },
  },
  tr: {
    trustLine: 'Giriş yok · Yalnızca herkese açık · Dosya saklanmaz',
    nav: { tools: 'Araçlar', howTo: 'Nasıl Yapılır', guides: 'Rehberler', faq: 'SSS', responsibleUse: 'Sorumlu Kullanım', openTool: 'Aracı Aç' },
    breadcrumbs: { home: 'Ana Sayfa' },
    hero: {
      headline: 'Size ait veya izinli herkese açık Instagram gönderilerini kaydedin',
      subheading: 'Aşağıya herkese açık bir video, Reels, fotoğraf, Hikaye veya profil bağlantısı yapıştırın. Savesify gizli hesapları reddeder ve hiçbir dosyayı sunucuda tutmaz.',
    },
    tool: {
      placeholder: 'Herkese açık instagram.com veya instagr.am bağlantısı yapıştırın...',
      pasteButton: 'Yapıştır',
      submitButton: 'Medyayı Getir',
      downloadPrefix: 'İndir',
      tabs: { video: 'Video', reels: 'Reels', photo: 'Fotoğraf', story: 'Hikaye', profile_picture: 'Profil Fotoğrafı' },
    },
    footer: { languageLabel: 'Dil' },
    theme: { light: 'Açık', dark: 'Koyu', auto: 'Oto' },
    languageSwitcher: { label: 'Dil', searchPlaceholder: '18 dil arasında ara...' },
  },
  ru: {
    trustLine: 'Без входа · Только публичные посты · Файлы не хранятся',
    nav: { tools: 'Инструменты', howTo: 'Инструкция', guides: 'Статьи', faq: 'FAQ', responsibleUse: 'Правила', openTool: 'Открыть' },
    breadcrumbs: { home: 'Главная' },
    hero: {
      headline: 'Сохраняйте публичные посты Instagram с разрешения правообладателя',
      subheading: 'Вставьте публичную ссылку на видео, Reels, карусель, историю или профиль. Savesify отклоняет закрытые аккаунты и никогда не сохраняет медиафайлы на сервере.',
    },
    tool: {
      placeholder: 'Вставьте публичную ссылку instagram.com или instagr.am...',
      pasteButton: 'Вставить',
      submitButton: 'Проверить',
      downloadPrefix: 'Скачать',
      tabs: { video: 'Видео', reels: 'Reels', photo: 'Фото и карусель', story: 'Истории', profile_picture: 'Аватар' },
    },
    footer: { languageLabel: 'Язык' },
    theme: { light: 'Светлая', dark: 'Тёмная', auto: 'Авто' },
    languageSwitcher: { label: 'Язык', searchPlaceholder: 'Поиск среди 18 языков...' },
  },
  uk: {
    trustLine: 'Без входу · Лише публічні дописи · Файли не зберігаються',
    nav: { tools: 'Інструменти', howTo: 'Як зберегти', guides: 'Посібники', faq: 'FAQ', responsibleUse: 'Відповідальність', openTool: 'Відкрити' },
    breadcrumbs: { home: 'Головна' },
    hero: {
      headline: 'Зберігайте публічні дописи Instagram, на які маєте дозвіл',
      subheading: 'Вставте публічне посилання на відео, Reels, карусель, сторіс або профіль. Savesify відхиляє приватні акаунти та не зберігає медіафайли.',
    },
    tool: {
      placeholder: 'Вставте публічне посилання instagram.com або instagr.am...',
      pasteButton: 'Вставити',
      submitButton: 'Перевірити',
      downloadPrefix: 'Завантажити',
      tabs: { video: 'Відео', reels: 'Reels', photo: 'Фото й карусель', story: 'Сторіс', profile_picture: 'Фото профілю' },
    },
    footer: { languageLabel: 'Мова' },
    theme: { light: 'Світла', dark: 'Темна', auto: 'Авто' },
    languageSwitcher: { label: 'Мова', searchPlaceholder: 'Пошук серед 18 мов...' },
  },
  ar: {
    trustLine: 'بدون تسجيل دخول · المنشورات العامة فقط · لا يتم تخزين الملفات',
    nav: { tools: 'الأدوات', howTo: 'طريقة الاستخدام', guides: 'الأدلة', faq: 'الأسئلة', responsibleUse: 'الاستخدام المسؤول', openTool: 'افتح الأداة' },
    breadcrumbs: { home: 'الرئيسية' },
    hero: {
      headline: 'احفظ منشورات إنستغرام العامة التي تملكها أو لديك إذن بها',
      subheading: 'الصق رابطاً عاماً لفيديو أو ريلز أو صور أو قصة أو صورة ملف شخصي أدناه. يتحقق Savesify من أمان الرابط ويرفض الحسابات الخاصة ولا يخزن أي ملفات.',
    },
    tool: {
      modeTitle: 'وضع المعاينة التجريبية',
      modeSubtitle: 'الفحص المباشر معطّل افتراضياً',
      placeholder: 'الصق رابط instagram.com أو instagr.am عاماً...',
      pasteButton: 'لصق',
      submitButton: 'جلب المعلومات',
      loadingLabel: 'جارٍ التحقق...',
      rightsPrefix: 'تأكيد الاستخدام المسؤول:',
      rightsBody: 'أؤكد أن هذا المحتوى العام ملكي أو لدي إذن صريح من صاحب الحقوق.',
      downloadPrefix: 'تنزيل',
      tabs: { video: 'فيديو', reels: 'ريلز', photo: 'صور وألبوم', story: 'قصص', profile_picture: 'صورة الملف' },
    },
    sections: {
      stepsTitle: 'كيف يعمل Savesify في ثلاث خطوات',
      directoryTitle: 'أدوات مخصصة لكل صيغة عامة',
      faqTitle: 'الأسئلة الشائعة',
    },
    guidesCarousel: {
      title: 'الأدلة وكتيب الأرشفة',
      subtitle: 'شروحات عملية حول نسخ المحتوى الاحتياطي وحقوق النشر وصيغ الفيديو والريلز ومتصفحات الهواتف.',
      viewAll: 'جميع الأدلة',
      readGuide: 'اقرأ الدليل',
      prevSlide: 'الموضوع السابق',
      nextSlide: 'الموضوع التالي',
      pauseAuto: 'إيقاف التبديل التلقائي',
      playAuto: 'تشغيل التبديل التلقائي',
    },
    footer: { languageLabel: 'اللغة' },
    theme: { light: 'فاتح', dark: 'داكن', auto: 'تلقائي' },
    languageSwitcher: { label: 'اللغة', searchPlaceholder: 'ابحث في 18 لغة...' },
  },
  hi: {
    trustLine: 'बिना लॉगिन · केवल पब्लिक पोस्ट · कोई फ़ाइल स्टोर नहीं',
    nav: { tools: 'टूल्स', howTo: 'कैसे उपयोग करें', guides: 'गाइड', faq: 'सवाल-जवाब', responsibleUse: 'जिम्मेदार उपयोग', openTool: 'टूल खोलें' },
    breadcrumbs: { home: 'होम' },
    hero: {
      headline: 'अपनी या अनुमति प्राप्त पब्लिक Instagram पोस्ट सुरक्षित रूप से सहेजें',
      subheading: 'नीचे पब्लिक Instagram वीडियो, रील्स, फ़ोटो, स्टोरी या प्रोफ़ाइल लिंक पेस्ट करें। Savesify प्राइवेट अकाउंट अस्वीकार करता है और सर्वर पर कोई मीडिया सेव नहीं करता।',
    },
    tool: {
      placeholder: 'पब्लिक instagram.com या instagr.am लिंक पेस्ट करें...',
      pasteButton: 'पेस्ट करें',
      submitButton: 'मीडिया जांचें',
      downloadPrefix: 'डाउनलोड',
      tabs: { video: 'वीडियो', reels: 'रील्स', photo: 'फ़ोटो और कैरोसेल', story: 'स्टोरी', profile_picture: 'प्रोफ़ाइल फ़ोटो' },
    },
    footer: { languageLabel: 'भाषा' },
    theme: { light: 'लाइट', dark: 'डार्क', auto: 'ऑटो' },
    languageSwitcher: { label: 'भाषा', searchPlaceholder: '18 भाषाएं खोजें...' },
  },
  id: {
    trustLine: 'Tanpa login · Hanya postingan publik · Tanpa penyimpanan file',
    nav: { tools: 'Alat', howTo: 'Cara Pakai', guides: 'Panduan', faq: 'FAQ', responsibleUse: 'Penggunaan Bijak', openTool: 'Buka Alat' },
    breadcrumbs: { home: 'Beranda' },
    hero: {
      headline: 'Simpan postingan publik Instagram milik Anda atau berizin resmi',
      subheading: 'Tempel tautan publik video, Reels, foto, Story, atau profil di bawah ini. Savesify menolak akun privat dan tidak pernah menyimpan file media di server.',
    },
    tool: {
      placeholder: 'Tempel tautan publik instagram.com atau instagr.am...',
      pasteButton: 'Tempel',
      submitButton: 'Periksa Media',
      downloadPrefix: 'Unduh',
      tabs: { video: 'Video', reels: 'Reels', photo: 'Foto & Karosel', story: 'Story', profile_picture: 'Foto Profil' },
    },
    footer: { languageLabel: 'Bahasa' },
    theme: { light: 'Terang', dark: 'Gelap', auto: 'Otomatis' },
    languageSwitcher: { label: 'Bahasa', searchPlaceholder: 'Cari 18 bahasa...' },
  },
  ja: {
    trustLine: 'ログイン不要 · 公開投稿のみ · ファイル保存なし',
    nav: { tools: 'ツール', howTo: '使い方', guides: 'ガイド', faq: 'FAQ', responsibleUse: '適正利用', openTool: 'ツールを開く' },
    breadcrumbs: { home: 'ホーム' },
    hero: {
      headline: 'ご自身または許諾済みの公開Instagram投稿を安全に保存',
      subheading: '公開されているInstagram動画、リール、写真カルーセル、ストーリー、プロフィールのURLを貼り付けてください。非公開アカウントは拒否され、ファイルは一切保存されません。',
    },
    tool: {
      modeTitle: 'デモプレビューモード',
      modeSubtitle: 'ライブ取得は初期状態で無効',
      placeholder: '公開 instagram.com または instagr.am のURLを貼り付け...',
      pasteButton: '貼り付け',
      submitButton: 'メディア確認',
      loadingLabel: '確認中...',
      rightsPrefix: '適正利用の確認：',
      rightsBody: 'この公開コンテンツの著作権を保有しているか、権利者から明示的な許可を得ていることを確認します。',
      downloadPrefix: 'ダウンロード',
      tabs: { video: '動画', reels: 'リール', photo: '写真・カルーセル', story: 'ストーリー', profile_picture: 'プロフィール画像' },
    },
    sections: {
      stepsTitle: 'Savesifyの3ステップ',
      directoryTitle: '形式ごとの専用ツール',
      faqTitle: 'よくある質問',
    },
    guidesCarousel: {
      title: 'ガイド・アーカイブハンドブック',
      subtitle: 'クリエイター向けバックアップ、著作権、動画形式、リール保存、モバイルブラウザ手順の実践ガイド。',
      viewAll: 'すべてのガイド',
      readGuide: 'ガイドを読む',
      prevSlide: '前のトピック',
      nextSlide: '次のトピック',
      pauseAuto: '自動再生を一時停止',
      playAuto: '自動再生を開始',
    },
    footer: { languageLabel: '言語' },
    theme: { light: 'ライト', dark: 'ダーク', auto: '自動' },
    languageSwitcher: { label: '言語', searchPlaceholder: '18言語を検索...' },
  },
  ko: {
    trustLine: '로그인 불필요 · 공개 게시물 전용 · 파일 미저장',
    nav: { tools: '도구', howTo: '사용 방법', guides: '가이드', faq: 'FAQ', responsibleUse: '책임 있는 사용', openTool: '도구 열기' },
    breadcrumbs: { home: '홈' },
    hero: {
      headline: '본인 소유 또는 허가받은 공개 Instagram 게시물 저장',
      subheading: '공개된 Instagram 동영상, 릴스, 사진 캐러셀, 스토리 또는 프로필 링크를 붙여넣으세요. 비공개 계정은 거부되며 서버에 파일을 저장하지 않습니다.',
    },
    tool: {
      placeholder: '공개 instagram.com 또는 instagr.am 링크 붙여넣기...',
      pasteButton: '붙여넣기',
      submitButton: '미디어 확인',
      downloadPrefix: '다운로드',
      tabs: { video: '동영상', reels: '릴스', photo: '사진 및 캐러셀', story: '스토리', profile_picture: '프로필 사진' },
    },
    footer: { languageLabel: '언어' },
    theme: { light: '라이트', dark: '다크', auto: '자동' },
    languageSwitcher: { label: '언어', searchPlaceholder: '18개 언어 검색...' },
  },
  zh: {
    trustLine: '无需登录 · 仅限公开内容 · 零文件存储',
    nav: { tools: '工具', howTo: '使用指南', guides: '教程', faq: '常见问题', responsibleUse: '合规使用', openTool: '打开工具' },
    breadcrumbs: { home: '首页' },
    hero: {
      headline: '安全保存您拥有或获授权的 Instagram 公开内容',
      subheading: '粘贴公开的视频、Reels、图文轮播、快拍或头像链接。Savesify 会自动拒绝私密账号和受限内容，且绝不在服务器上存储任何媒体文件。',
    },
    tool: {
      modeTitle: '演示预览模式',
      modeSubtitle: '默认关闭实时抓取',
      placeholder: '粘贴公开的 instagram.com 或 instagr.am 链接...',
      pasteButton: '粘贴',
      submitButton: '解析媒体信息',
      loadingLabel: '正在检查链接...',
      rightsPrefix: '合规使用确认：',
      rightsBody: '我确认此公开内容归我所有，或已获得权利人的明确授权。',
      downloadPrefix: '下载',
      tabs: { video: '视频', reels: 'Reels', photo: '照片与轮播', story: '快拍故事', profile_picture: '头像照片' },
    },
    sections: {
      stepsTitle: '三步安全使用 Savesify',
      directoryTitle: '针对每种公开格式的专用工具',
      faqTitle: '常见问题解答',
    },
    guidesCarousel: {
      title: '使用教程与归档指南',
      subtitle: '涵盖创作者备份、版权合规、视频格式、Reels 保存与手机浏览器技巧的实用指南。',
      viewAll: '全部教程',
      readGuide: '阅读教程',
      prevSlide: '上一主题',
      nextSlide: '下一主题',
      pauseAuto: '暂停自动轮播',
      playAuto: '开始自动轮播',
    },
    footer: { languageLabel: '语言' },
    theme: { light: '浅色', dark: '深色', auto: '自动' },
    languageSwitcher: { label: '语言', searchPlaceholder: '搜索 18 种语言...' },
  },
  vi: {
    trustLine: 'Không cần đăng nhập · Chỉ bài đăng công khai · Không lưu tệp',
    nav: { tools: 'Công cụ', howTo: 'Hướng dẫn', guides: 'Bài viết', faq: 'FAQ', responsibleUse: 'Sử dụng hợp pháp', openTool: 'Mở công cụ' },
    breadcrumbs: { home: 'Trang chủ' },
    hero: {
      headline: 'Lưu bài đăng Instagram công khai thuộc quyền sở hữu hoặc được phép',
      subheading: 'Dán liên kết công khai của video, Reels, ảnh xoay vòng, Story hoặc ảnh đại diện bên dưới. Savesify từ chối tài khoản riêng tư và không bao giờ lưu trữ tệp.',
    },
    tool: {
      placeholder: 'Dán liên kết công khai instagram.com hoặc instagr.am...',
      pasteButton: 'Dán',
      submitButton: 'Kiểm tra liên kết',
      downloadPrefix: 'Tải xuống',
      tabs: { video: 'Video', reels: 'Reels', photo: 'Ảnh & Xoay vòng', story: 'Story', profile_picture: 'Ảnh đại diện' },
    },
    footer: { languageLabel: 'Ngôn ngữ' },
    theme: { light: 'Sáng', dark: 'Tối', auto: 'Tự động' },
    languageSwitcher: { label: 'Ngôn ngữ', searchPlaceholder: 'Tìm trong 18 ngôn ngữ...' },
  },
};

export function getUiDictionary(locale: SupportedLocale = 'en'): UiDictionary {
  return buildDict(locale, OVERRIDES[locale] || {});
}
