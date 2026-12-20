export const DEMO_MODE = true;
export const DEMO_LINK_NUMBER = '910000000000';
export const HERO_CROP_SCALE = 1;

export type HomeType = '1BHK' | '2BHK' | '3BHK' | 'Villa';
export type PrimaryNeed = 'Storage' | 'Work from home' | 'Pooja unit' | 'Entertaining';
export type BudgetBand = 'Essential' | 'Signature' | 'Luxe';
export type FinishId = 'camel' | 'ivory' | 'sage' | 'cocoa';
export type MaterialId = 'sofa' | 'wall' | 'marble' | 'rug' | 'brass' | 'curtain';

export interface ProcessStepItem {
  number: string;
  title: string;
  duration: string;
  detail: string;
}

export interface FinishSwatchItem {
  id: FinishId;
  label: string;
  swatchHex: string;
  accent: string;
  accentInk: string;
  sectionTint: string;
  hasImage: boolean;
  dayImage?: string;
  dayImage640?: string;
  description: string;
  sofaNote: string;
  wallNote: string;
}

export interface MaterialChipItem {
  id: MaterialId;
  name: string;
  note: string;
  perFinish: boolean;
  sizePx: number;
  blurPx: number;
  depthWeight: number;
  mobileVisible: boolean;
}

export interface StudioContent {
  brand: {
    name: string;
    shortName: string;
    city: string;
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
    linkNumber: string;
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
    headingLine1: string;
    headingLine2: string;
    subheading: string;
    scrollCue: string;
    posterDesktop: string;
    posterDesktopWidth: number;
    posterDesktopHeight: number;
    posterMobile: string;
    posterMobileWidth: number;
    posterMobileHeight: number;
    posterAlt: string;
    manifestPath: string;
    videoFallbackPath: string;
    moments: readonly {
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
    googleListingLabel: string;
    foundingYear: string;
    foundingLabel: string;
    projectCount: string;
    projectsLabel: string;
    servicesValue: string;
    servicesLabel: string;
    onTimeHandoverConfirmed: boolean;
    onTimeHandoverLabel: string;
  };
  planner: {
    heading: string;
    intro: string;
    homeTypes: readonly HomeType[];
    needs: readonly PrimaryNeed[];
    titleTemplate: string;
    typicalTimeline: string;
    whatsappTemplate: string;
    needSuggestions: Record<PrimaryNeed, readonly [string, string, string]>;
    budgetBands: readonly {
      id: BudgetBand;
      scope: string;
      typicalIncludes: string;
    }[];
  };
  finishes: {
    heading: string;
    intro: string;
    imageWidth: number;
    imageHeight: number;
    lightSwitchLabel: string;
    eveningLabel: string;
    dayLabel: string;
    swatches: readonly FinishSwatchItem[];
    materials: readonly MaterialChipItem[];
  };
  process: {
    heading: string;
    intro: string;
    steps: readonly ProcessStepItem[];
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
    isConceptDemo: DEMO_MODE,
    footerNote: 'Concept demo. Contact details, project count and timelines are sample values.',
    conceptRenderLabel: 'Concept render',
  },
  contact: {
    phoneDisplay: '+91 90000 00000',
    linkNumber: DEMO_LINK_NUMBER,
    address: 'Unit 12, Demo Plaza, Mahavir Nagar, Kandivali West, Mumbai 400067',
    hours: 'Mon to Sat, 10 am to 7 pm',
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
    headingLine1: 'Form follows',
    headingLine2: 'the way you live.',
    subheading:
      'Design-and-build interiors for Mumbai homes and workspaces, led by Bhavisha and Paresh Kamdar.',
    scrollCue: 'Scroll to step inside',
    posterDesktop: '/frames/desktop/d_0001.webp',
    posterDesktopWidth: 1600,
    posterDesktopHeight: 900,
    posterMobile: '/frames/mobile/m_0001.webp',
    posterMobileWidth: 608,
    posterMobileHeight: 1080,
    posterAlt:
      'Warm contemporary Mumbai living room with curved camel sofa, travertine coffee table, fluted timber wall panelling, and soft cove lighting (concept render)',
    manifestPath: '/frames/manifest.json',
    videoFallbackPath: '/video/hero.mp4',
    moments: [
      {
        progress: 0,
        title: 'Form follows the way you live.',
        caption:
          'Design-and-build interiors for Mumbai homes and workspaces, led by Bhavisha and Paresh Kamdar.',
      },
      {
        progress: 0.4,
        title: 'Planned around how you live.',
        caption: 'Residential, commercial, and turnkey interiors in Mumbai.',
      },
      {
        progress: 0.75,
        title: 'Finished down to the detail.',
        caption: 'One studio team from layout and 3D design to carpentry and handover.',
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
    googleListingLabel: 'Google reviews (44)',
    foundingYear: '2011',
    foundingLabel: 'Serving Mumbai',
    projectCount: '300+',
    projectsLabel: 'Projects completed',
    servicesValue: 'End to end',
    servicesLabel: 'Residential, commercial & turnkey',
    onTimeHandoverConfirmed: false,
    onTimeHandoverLabel: 'On-time handover',
  },
  planner: {
    heading: 'Plan my flat',
    intro:
      'Choose your home layout, primary need, and finish tier to prepare a clear brief for the studio.',
    homeTypes: ['1BHK', '2BHK', '3BHK', 'Villa'],
    needs: ['Storage', 'Work from home', 'Pooja unit', 'Entertaining'],
    titleTemplate: 'Starting point for your {homeType}',
    typicalTimeline: 'Typical turnkey timeline: 16 weeks (Week 1 consultation to Week 16 handover).',
    whatsappTemplate:
      'Hello Bhavisha and Paresh, I would like to discuss a {homeType} interior project in Mumbai focused on {primaryNeed} ({budgetBand} finish tier).',
    needSuggestions: {
      Storage: [
        'Run wardrobes full-height to the beam line with flush loft shutters so bedrooms feel taller.',
        'Add hydraulic under-bed storage and a recessed foyer shoe-and-utility cabinet near the entry.',
        'Use drawer-heavy lower kitchen units and tall pantry pull-outs instead of deep corner shelves.',
      ],
      'Work from home': [
        'Carve a dedicated 4-foot desk alcove with concealed power and router routing out of sight.',
        'Position the desk perpendicular to window daylight and pair it with acoustic fluted timber backing.',
        'Use warm 3000K task lighting separate from living-room ambient circuits for evening calls.',
      ],
      'Pooja unit': [
        'Place the pooja alcove in a calm low-traffic corner away from kitchen grease and bathroom walls.',
        'Pair backlit stone or fluted timber shutters with concealed drawer storage for diyas and samagri.',
        'Include subtle ceiling ventilation and heat-safe quartz or stone ledge detailing.',
      ],
      Entertaining: [
        'Keep sightlines unobstructed from the entry through the sofa seating to window daylight.',
        'Choose a curved sofa and round coffee table to ease circulation during family gatherings.',
        'Layer dimmable 2700K cove, accent, and dining pendants to shift from daytime to evening hosting.',
      ],
    },
    budgetBands: [
      {
        id: 'Essential',
        scope: 'Functional modular cabinetry and durable everyday finishes.',
        typicalIncludes:
          'Essential typically includes marine-ply modular carcasses, crisp matte laminates, standard soft-close hardware, and clean false-ceiling lighting.',
      },
      {
        id: 'Signature',
        scope: 'Custom joinery, layered ceiling lighting, and curated surfaces.',
        typicalIncludes:
          'Signature typically includes custom veneer and fluted panelling, layered cove lighting, engineered stone counters, and tailored soft furnishings.',
      },
      {
        id: 'Luxe',
        scope: 'Bespoke architectural millwork, fluted timber, and natural stone.',
        typicalIncludes:
          'Luxe typically includes bespoke architectural carpentry, natural marble or travertine surfaces, concealed profile lighting, and full turnkey styling.',
      },
    ],
  },
  finishes: {
    heading: 'Redress the room',
    intro:
      'Step through four calm material palettes on the same Mumbai living room — tap any finish or material chip.',
    imageWidth: 941,
    imageHeight: 1672,
    lightSwitchLabel: 'Room lighting',
    eveningLabel: 'Evening',
    dayLabel: 'Day',
    swatches: [
      {
        id: 'camel',
        label: 'Camel',
        swatchHex: '#D3AE78',
        accent: '#D3AE78',
        accentInk: '#6E522D',
        sectionTint: '#1B1613',
        hasImage: true,
        description: 'Camel boucle seating with fluted timber panelling and warm travertine.',
        sofaNote: 'Textured camel boucle upholstery shaped for deep, soft-edged seating.',
        wallNote: 'Warm walnut-toned fluted timber panelling with concealed 2700K light.',
      },
      {
        id: 'ivory',
        label: 'Ivory',
        swatchHex: '#E9DCC6',
        accent: '#E9DCC6',
        accentInk: '#4A4036',
        sectionTint: '#1F1B17',
        hasImage: true,
        dayImage: '/img/finish-ivory-day-941.webp',
        dayImage640: '/img/finish-ivory-day-640.webp',
        description: 'Ivory boucle seating paired with honeyed oak panelling and daylight warmth.',
        sofaNote: 'Soft ivory boucle fabric that catches natural window light cleanly.',
        wallNote: 'Pale oak fluted wall panelling that opens up compact apartment widths.',
      },
      {
        id: 'sage',
        label: 'Sage',
        swatchHex: '#A9BBA0',
        accent: '#A9BBA0',
        accentInk: '#465940',
        sectionTint: '#171C17',
        hasImage: true,
        description: 'Muted sage upholstery softened by sheer linen and matte bronze.',
        sofaNote: 'Woven sage upholstery offering calm visual relief against warm marble.',
        wallNote: 'Sage-washed fluted panelling balanced by warm bronze cove reflections.',
      },
      {
        id: 'cocoa',
        label: 'Cocoa',
        swatchHex: '#C48A63',
        accent: '#C48A63',
        accentInk: '#734225',
        sectionTint: '#211612',
        hasImage: true,
        description: 'Deep cocoa timber and textured upholstery lit by 2700K cove light.',
        sofaNote: 'Deep espresso-cocoa woven fabric grounded for evening entertaining.',
        wallNote: 'Rich smoked-cocoa fluted timber contrasting with travertine and brass.',
      },
    ],
    materials: [
      {
        id: 'sofa',
        name: 'Sofa upholstery',
        note: 'Textured boucle upholstery shaped for deep, soft-edged seating.',
        perFinish: true,
        sizePx: 132,
        blurPx: 0,
        depthWeight: 1,
        mobileVisible: true,
      },
      {
        id: 'wall',
        name: 'Fluted panelling',
        note: 'Warm walnut-toned fluted timber panelling with concealed 2700K light.',
        perFinish: true,
        sizePx: 118,
        blurPx: 1,
        depthWeight: 0.72,
        mobileVisible: true,
      },
      {
        id: 'marble',
        name: 'Travertine tabletop',
        note: 'Honed natural travertine with subtle warm veining on a rounded plinth.',
        perFinish: false,
        sizePx: 108,
        blurPx: 0.5,
        depthWeight: 0.85,
        mobileVisible: true,
      },
      {
        id: 'rug',
        name: 'Hand-tufted rug',
        note: 'Low-pile carved wool-blend rug anchoring the seating curve.',
        perFinish: false,
        sizePx: 100,
        blurPx: 2,
        depthWeight: 0.5,
        mobileVisible: false,
      },
      {
        id: 'brass',
        name: 'Brushed brass side table',
        note: 'Turned brushed-brass pedestal catching warm ambient ceiling glow.',
        perFinish: false,
        sizePx: 94,
        blurPx: 1.5,
        depthWeight: 0.62,
        mobileVisible: false,
      },
      {
        id: 'curtain',
        name: 'Sheer linen drapery',
        note: 'Floor-to-ceiling natural linen sheers diffusing harsh Mumbai daylight.',
        perFinish: false,
        sizePx: 124,
        blurPx: 2.5,
        depthWeight: 0.4,
        mobileVisible: false,
      },
    ],
  },
  process: {
    heading: 'From first brief to handover',
    intro:
      'One Mumbai studio team manages design drawings, material sign-offs, site execution, and finishing.',
    steps: [
      {
        number: '01',
        title: 'Consultation and brief',
        duration: 'Week 1',
        detail: 'Site visit, measurements, lifestyle mapping, and scope alignment.',
      },
      {
        number: '02',
        title: 'Layout and 3D design',
        duration: 'Weeks 2 to 4',
        detail: 'Furniture zoning, circulation planning, lighting layouts, and 3D views.',
      },
      {
        number: '03',
        title: 'Approvals and materials',
        duration: 'Weeks 5 to 6',
        detail: 'Final working drawings, veneer and laminate samples, stone selection, and BOQ sign-off.',
      },
      {
        number: '04',
        title: 'Civil and carpentry',
        duration: 'Weeks 7 to 12',
        detail: 'Electrical, plumbing, false ceiling, flooring, and custom woodwork on site.',
      },
      {
        number: '05',
        title: 'Finishing and styling',
        duration: 'Weeks 13 to 15',
        detail: 'Paint, polish, lighting fixtures, soft furnishings, and snag-list checks.',
      },
      {
        number: '06',
        title: 'Handover',
        duration: 'Week 16',
        detail: 'Final walkthrough, cleaning, and move-in readiness.',
      },
    ],
  },
  navigation: {
    skipToContent: 'Skip to main content',
    themeToggleLabel: 'Switch colour theme',
    links: [
      { label: 'Plan my flat', href: '#plan-my-flat' },
      { label: 'Finishes', href: '#finish-switcher' },
      { label: 'Process', href: '#process' },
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
      source: 'Supplied demo logo (/public/brand/miracle-logo*.svg)',
      licence: 'Miracle Design Studio demo asset',
      notes: 'Full and compact light/dark variants in /public/brand/; symbol favicon in /public/brand/favicon.svg',
    },
    {
      id: 'hero-frames',
      source: 'Supplied AI concept sequence (/public/frames/desktop & mobile)',
      licence: 'Own AI outputs per tool terms; labelled Concept render',
      notes: '120 desktop (1600x900) and 120 mobile (608x1080) WebP frames + /video/hero.mp4 fallback',
    },
    {
      id: 'finish-variants',
      source: 'Supplied AI concept finish portraits & cropped material chips (/public/img/)',
      licence: 'Own AI outputs per tool terms; labelled Concept render',
      notes: 'Portrait 941x1672 finish variants for camel, ivory (+ day), sage, cocoa + 12 square 280x280 material crops',
    },
  ],
};

export function getFinishImageSrc(id: FinishId, lighting: 'evening' | 'day' = 'evening'): string {
  if (lighting === 'day') {
    const swatch = content.finishes.swatches.find((s) => s.id === id);
    if (swatch?.dayImage) return swatch.dayImage;
  }
  return `/img/finish-${id}-941.webp`;
}

export function getFinishImageSrcSet(id: FinishId, lighting: 'evening' | 'day' = 'evening'): string {
  if (lighting === 'day') {
    const swatch = content.finishes.swatches.find((s) => s.id === id);
    if (swatch?.dayImage && swatch.dayImage640) {
      return `${swatch.dayImage640} 640w, ${swatch.dayImage} 941w`;
    }
  }
  return `/img/finish-${id}-640.webp 640w, /img/finish-${id}-941.webp 941w`;
}

export function getMaterialChipSrc(materialId: MaterialId, finishId: FinishId): string {
  if (materialId === 'sofa' || materialId === 'wall') {
    return `/img/material-${materialId}-${finishId}.webp`;
  }
  return `/img/material-${materialId}.webp`;
}

export function buildWhatsAppUrl(message: string = content.contact.defaultWhatsAppGreeting): string {
  const digits = DEMO_LINK_NUMBER.replace(/[^\d]/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function buildCallHref(): string {
  const digits = DEMO_LINK_NUMBER.replace(/[^\d]/g, '');
  return `tel:+${digits}`;
}
