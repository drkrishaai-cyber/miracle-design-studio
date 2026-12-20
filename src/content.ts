export const HERO_CROP_SCALE = 1.2;

export interface StudioContent {
  brand: {
    name: string;
    shortName: string;
    city: string;
    localityHint: string;
    founders: readonly string[];
    philosophy: string;
    services: readonly string[];
    taglines: readonly string[];
    youtubeHandle: string;
    youtubeUrl: string;
    logoPath: string;
    logoLightPath: string;
    logoCompactPath: string;
    logoCompactLightPath: string;
    faviconPath: string;
  };
  demo: {
    isConceptDemo: boolean;
    footerNote: string;
    conceptRenderLabel: string;
  };
  contact: {
    phoneDisplay: string;
    whatsappNumberWithCountryCode: string;
    address: string;
    hours: string;
    googleMapsUrl: string;
    googleListingUrl: string;
    defaultWhatsAppGreeting: string;
  };
  cta: {
    primary: string;
    secondary: string;
    tertiary: string;
    headerWhatsApp: string;
    mobileWhatsApp: string;
    mobileCall: string;
    planReadySuccess: string;
  };
  hero: {
    heading: string;
    subheading: string;
    posterDesktop: string;
    posterDesktopWidth: number;
    posterDesktopHeight: number;
    posterMobile: string;
    posterMobileWidth: number;
    posterMobileHeight: number;
    posterAlt: string;
    manifestPath: string;
    videoFallbackPath: string;
    states: readonly {
      progress: number;
      title: string;
      caption: string;
    }[];
  };
  media: {
    livingLandscape: { w640: string; w1024: string; w1600: string };
    livingPortrait: { w640: string; w941: string };
    livingCloseup: { w1024: string; w1600: string };
  };
  trust: {
    googleRating: string;
    googleReviewCount: number;
    foundingYear: string;
    projectCount: string;
    onTimeHandoverConfirmed: boolean;
    onTimeHandoverLabel: string;
  };
  navigation: {
    skipToContent: string;
    themeToggleLabel: string;
    links: readonly { label: string; href: string }[];
  };
  footer: {
    copyrightHolder: string;
    privacySummary: string;
    links: readonly { label: string; href: string }[];
  };
  assets: readonly {
    id: string;
    source: string;
    licence: string;
    notes: string;
  }[];
}

export const content: StudioContent = {
  brand: {
    name: 'Miracle Design Studio',
    shortName: 'Miracle',
    city: 'Mumbai',
    localityHint: 'Kandivali West, Mumbai',
    founders: ['Bhavisha Kamdar', 'Paresh Kamdar'],
    philosophy: 'let the function of a space regulate its form',
    services: ['Residential interiors', 'Commercial interiors', 'Turnkey interiors'],
    taglines: [
      'The miracle is in the detail.',
      'Designed to be lived in.',
      'Mumbai interiors, built end to end.',
    ],
    youtubeHandle: '@MiracleDesignStudio',
    youtubeUrl: 'https://www.youtube.com/@MiracleDesignStudio',
    logoPath: '/brand/miracle-logo.svg',
    logoLightPath: '/brand/miracle-logo-light.svg',
    logoCompactPath: '/brand/miracle-logo-compact.svg',
    logoCompactLightPath: '/brand/miracle-logo-compact-light.svg',
    faviconPath: '/brand/favicon.svg',
  },
  demo: {
    isConceptDemo: true,
    footerNote: 'Concept demo — bracketed details await confirmation from Miracle Design Studio.',
    conceptRenderLabel: 'Concept render',
  },
  contact: {
    phoneDisplay: '[PHONE]',
    whatsappNumberWithCountryCode: '[PHONE]',
    address: '[ADDRESS]',
    hours: '[HOURS]',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Miracle+Design+Studio+Kandivali+West+Mumbai',
    googleListingUrl: 'https://www.google.com/search?q=Miracle+Design+Studio+Mumbai',
    defaultWhatsAppGreeting:
      'Hello Bhavisha and Paresh, I would like to discuss an interior project in Mumbai.',
  },
  cta: {
    primary: 'Message us on WhatsApp',
    secondary: 'Plan my flat',
    tertiary: 'Call the studio',
    headerWhatsApp: 'WhatsApp',
    mobileWhatsApp: 'WhatsApp',
    mobileCall: 'Call',
    planReadySuccess: 'Plan ready. Send it to the studio on WhatsApp.',
  },
  hero: {
    heading: 'Form follows the way you live.',
    subheading:
      'Design-and-build interiors for Mumbai homes and workspaces, led by Bhavisha and Paresh Kamdar.',
    posterDesktop: '/frames/desktop/d_0001.webp',
    posterDesktopWidth: 1280,
    posterDesktopHeight: 720,
    posterMobile: '/frames/mobile/m_0001.webp',
    posterMobileWidth: 540,
    posterMobileHeight: 960,
    posterAlt:
      'Warm contemporary Mumbai living room with curved camel sofa, travertine coffee table, fluted timber wall panelling, and soft cove lighting (concept render)',
    manifestPath: '/frames/manifest.json',
    videoFallbackPath: '/video/hero.mp4',
    states: [
      {
        progress: 0,
        title: 'Form follows the way you live.',
        caption:
          'Design-and-build interiors for Mumbai homes and workspaces, led by Bhavisha and Paresh Kamdar.',
      },
      {
        progress: 0.4,
        title: 'Let the function of a space regulate its form.',
        caption:
          'Residential, commercial, and turnkey interiors planned around daily movement, storage, and light.',
      },
      {
        progress: 0.8,
        title: 'The miracle is in the detail.',
        caption:
          'From layout planning to civil work, carpentry, and handover — managed under one studio team.',
      },
    ],
  },
  media: {
    livingLandscape: {
      w640: '/img/living-landscape-640.webp',
      w1024: '/img/living-landscape-1024.webp',
      w1600: '/img/living-landscape-1600.webp',
    },
    livingPortrait: {
      w640: '/img/living-portrait-640.webp',
      w941: '/img/living-portrait-941.webp',
    },
    livingCloseup: {
      w1024: '/img/living-closeup-1024.webp',
      w1600: '/img/living-closeup-1600.webp',
    },
  },
  trust: {
    googleRating: '5.0',
    googleReviewCount: 44,
    foundingYear: '[YEAR]',
    projectCount: '[XX]+',
    onTimeHandoverConfirmed: false,
    onTimeHandoverLabel: 'On-time handover',
  },
  navigation: {
    skipToContent: 'Skip to main content',
    themeToggleLabel: 'Switch colour theme',
    links: [
      { label: 'Plan my flat', href: '#plan-my-flat' },
      { label: 'Finishes', href: '#finish-switcher' },
      { label: 'Process', href: '#process' },
      { label: 'Projects', href: '#projects' },
      { label: 'Founders', href: '#founders' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  footer: {
    copyrightHolder: 'Miracle Design Studio, Mumbai',
    privacySummary:
      'No personal data is stored on this site. Enquiry links open WhatsApp or your phone dialler directly.',
    links: [
      { label: 'YouTube @MiracleDesignStudio', href: 'https://www.youtube.com/@MiracleDesignStudio' },
      { label: 'Google Reviews (5.0 / 44)', href: 'https://www.google.com/search?q=Miracle+Design+Studio+Mumbai' },
    ],
  },
  assets: [
    {
      id: 'fraunces-font',
      source: 'Fontsource (@fontsource-variable/fraunces)',
      licence: 'SIL Open Font License 1.1',
      notes: 'Self-hosted WOFF2 subset in /public/fonts/fraunces-latin-soft.woff2',
    },
    {
      id: 'instrument-sans-font',
      source: 'Fontsource (@fontsource/instrument-sans)',
      licence: 'SIL Open Font License 1.1',
      notes: 'Self-hosted WOFF2 subsets in /public/fonts/instrument-sans-latin-{400,500,600}.woff2',
    },
    {
      id: 'miracle-logo',
      source: 'Supplied demo logo (/public/brand/miracle-logo.svg)',
      licence: 'Miracle Design Studio demo asset',
      notes: 'Wordmark + symbol in /public/brand/miracle-logo.svg; symbol-only favicon in /public/brand/favicon.svg',
    },
    {
      id: 'hero-frames',
      source: 'Supplied AI concept sequence (/public/frames/desktop & mobile)',
      licence: 'Own AI outputs per tool terms; labelled Concept render',
      notes: '120 desktop (1280x720) and 120 mobile (540x960) WebP frames + /video/hero.mp4 fallback',
    },
    {
      id: 'living-stills',
      source: 'Supplied AI concept stills (/public/img/living-*.webp)',
      licence: 'Own AI outputs per tool terms; labelled Concept render',
      notes: 'living-landscape, living-portrait, living-closeup responsive WebP variants',
    },
  ],
};

export function buildWhatsAppUrl(message: string = content.contact.defaultWhatsAppGreeting): string {
  const digits = content.contact.whatsappNumberWithCountryCode.replace(/[^\d]/g, '');
  const encoded = encodeURIComponent(message);
  if (digits.length >= 10) {
    return `https://wa.me/${digits}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

export function buildCallHref(): string {
  const digits = content.contact.phoneDisplay.replace(/[^\d+]/g, '');
  if (digits.replace(/\+/g, '').length >= 10) {
    return `tel:${digits}`;
  }
  return '#contact';
}
