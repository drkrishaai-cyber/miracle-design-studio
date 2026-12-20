export type HomeType = '1BHK' | '2BHK' | '3BHK' | 'Villa';
export type PrimaryNeed = 'Storage' | 'Work from home' | 'Pooja unit' | 'Entertaining';
export type BudgetBand = 'Essential' | 'Signature' | 'Luxe';
export type ProjectCategory = 'residential' | 'commercial';
export type ProjectSize = 'compact' | 'spacious' | 'workspace';

export interface ProjectItem {
  slug: string;
  pagePath: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  size: ProjectSize;
  sizeLabel: string;
  area: string;
  budgetBand: BudgetBand | string;
  timeline: string;
  brief: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  beforeImage: string;
  afterImage: string;
  materials: readonly string[];
  clientQuote: string;
  clientAttribution: string;
  isConceptRender: boolean;
}

export interface FinishVariant {
  id: 'camel' | 'ivory' | 'sage' | 'cocoa';
  label: string;
  swatchHex: string;
  wallNote: string;
  image: string;
  eveningImage?: string;
  width: number;
  height: number;
  alt: string;
  isConceptRender: boolean;
}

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
    staticMapImage: string;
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
    posterPortrait: string;
    posterLandscape: string;
    posterWidth: number;
    posterHeight: number;
    posterAlt: string;
    states: readonly {
      progress: number;
      title: string;
      caption: string;
    }[];
  };
  trust: {
    googleRating: string;
    googleReviewCount: number;
    foundingYear: string;
    projectCount: string;
    onTimeHandoverConfirmed: boolean;
    onTimeHandoverLabel: string;
  };
  planner: {
    heading: string;
    intro: string;
    homeTypes: readonly HomeType[];
    needs: readonly PrimaryNeed[];
    budgetBands: readonly {
      id: BudgetBand;
      scope: string;
      estimateNote: string;
    }[];
    needAdvice: Record<PrimaryNeed, string>;
    homeTypeAdvice: Record<HomeType, string>;
  };
  finishes: {
    heading: string;
    intro: string;
    eveningLabel: string;
    variants: readonly FinishVariant[];
  };
  process: {
    heading: string;
    intro: string;
    steps: readonly {
      number: string;
      title: string;
      duration: string;
      detail: string;
    }[];
  };
  projectsSection: {
    heading: string;
    intro: string;
    items: readonly ProjectItem[];
  };
  reviews: {
    heading: string;
    intro: string;
    slots: readonly {
      quote: string;
      author: string;
      area: string;
    }[];
  };
  founders: {
    heading: string;
    photo: string;
    photoWidth: number;
    photoHeight: number;
    photoAlt: string;
    story: string;
    experienceIntro: string;
    sectors: readonly string[];
  };
  faq: {
    heading: string;
    items: readonly {
      question: string;
      answer: string;
    }[];
  };
  finalCta: {
    heading: string;
    intro: string;
    nameLabel: string;
    namePlaceholder: string;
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
    staticMapImage: '/img/studio-map-placeholder.svg',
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
    posterPortrait: '/img/s1-portrait.jpg',
    posterLandscape: '/img/s1-landscape.jpg',
    posterWidth: 1672,
    posterHeight: 941,
    posterAlt:
      'Warm contemporary Mumbai living room with curved camel sofa, travertine coffee table, fluted timber wall panelling, and soft cove lighting',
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
  trust: {
    googleRating: '5.0',
    googleReviewCount: 44,
    foundingYear: '[YEAR]',
    projectCount: '[XX]+',
    onTimeHandoverConfirmed: false,
    onTimeHandoverLabel: 'On-time handover',
  },
  planner: {
    heading: 'Plan my flat',
    intro:
      'Pick your flat layout, main priority, and finish tier for a practical starting brief to discuss with the studio.',
    homeTypes: ['1BHK', '2BHK', '3BHK', 'Villa'],
    needs: ['Storage', 'Work from home', 'Pooja unit', 'Entertaining'],
    budgetBands: [
      {
        id: 'Essential',
        scope: 'Functional modular cabinetry, clean finishes, and durable everyday hardware.',
        estimateNote: '[ESSENTIAL_RANGE]',
      },
      {
        id: 'Signature',
        scope: 'Custom joinery, layered ceiling and cove lighting, and curated stone surfaces.',
        estimateNote: '[SIGNATURE_RANGE]',
      },
      {
        id: 'Luxe',
        scope: 'Bespoke architectural millwork, fluted timber, natural marble, and turnkey styling.',
        estimateNote: '[LUXE_RANGE]',
      },
    ],
    needAdvice: {
      Storage:
        'Use full-height wardrobes up to the ceiling beam, hydraulic bed storage, and flush foyer cabinetry so floor circulation stays open.',
      'Work from home':
        'Carve a quiet niche with acoustic panelling, concealed power routing, and natural side daylight instead of crowding the bedroom.',
      'Pooja unit':
        'Integrate a ventilated, easy-to-clean alcove with warm backlit stone or fluted timber away from heavy kitchen grease.',
      Entertaining:
        'Keep sightlines clear from the entry to the living seating, use a round coffee table for easy movement, and layer dimmable warm lighting.',
    },
    homeTypeAdvice: {
      '1BHK': 'Prioritize multi-use joinery and light-toned surfaces to preserve visual depth.',
      '2BHK': 'Balance shared living circulation with dedicated wardrobe depth in both bedrooms.',
      '3BHK': 'Zone private bedrooms from the social living-dining spine with acoustic clarity.',
      Villa: 'Coordinate civil modifications, services, and bespoke furniture under one turnkey schedule.',
    },
  },
  finishes: {
    heading: 'Explore room finishes',
    intro:
      'Compare four calm material pairings on the same living room before choosing veneers, fabrics, and wall tones.',
    eveningLabel: 'Evening light',
    variants: [
      {
        id: 'camel',
        label: 'Camel',
        swatchHex: '#B6895B',
        wallNote: 'Camel boucle seating with fluted warm timber panelling and travertine.',
        image: '/img/s1-landscape.jpg',
        width: 1672,
        height: 941,
        alt: 'Living room finish in camel boucle and fluted timber panelling (concept render)',
        isConceptRender: true,
      },
      {
        id: 'ivory',
        label: 'Ivory',
        swatchHex: '#EDE6D8',
        wallNote: 'Ivory boucle seating paired with warm limewash or matte white panelling.',
        image: '/img/finish-ivory.svg',
        width: 1600,
        height: 900,
        alt: 'Ivory living room finish concept placeholder',
        isConceptRender: true,
      },
      {
        id: 'sage',
        label: 'Sage',
        swatchHex: '#8D9B86',
        wallNote: 'Muted sage upholstery softened by linen sheers and pale oak trim.',
        image: '/img/finish-sage.svg',
        width: 1600,
        height: 900,
        alt: 'Sage living room finish concept placeholder',
        isConceptRender: true,
      },
      {
        id: 'cocoa',
        label: 'Cocoa',
        swatchHex: '#463A32',
        wallNote: 'Deep cocoa timber and textured upholstery balanced with warm bronze light.',
        image: '/img/finish-cocoa.svg',
        width: 1600,
        height: 900,
        alt: 'Cocoa living room finish concept placeholder',
        isConceptRender: true,
      },
    ],
  },
  process: {
    heading: 'How a turnkey project moves from brief to handover',
    intro:
      'Design and site execution stay with one Mumbai studio team so drawings, materials, and carpentry stay aligned.',
    steps: [
      {
        number: '01',
        title: 'Consultation and brief',
        duration: '[X] weeks',
        detail: 'Site visit, measurements, lifestyle mapping, and scope alignment.',
      },
      {
        number: '02',
        title: 'Layout and 3D design',
        duration: '[X] weeks',
        detail: 'Furniture zoning, circulation planning, lighting layouts, and 3D views.',
      },
      {
        number: '03',
        title: 'Approvals and materials',
        duration: '[X] weeks',
        detail: 'Final working drawings, laminate/veneer samples, stone selection, and BOQ sign-off.',
      },
      {
        number: '04',
        title: 'Civil and carpentry',
        duration: '[X] weeks',
        detail: 'Electrical, plumbing, false ceiling, flooring, and custom woodwork on site.',
      },
      {
        number: '05',
        title: 'Finishing and styling',
        duration: '[X] weeks',
        detail: 'Paint, polish, lighting fixtures, soft furnishings, and snag-list checks.',
      },
      {
        number: '06',
        title: 'Handover',
        duration: '[X] weeks',
        detail: 'Final walkthrough, cleaning, and move-in readiness.',
      },
    ],
  },
  projectsSection: {
    heading: 'Selected spaces',
    intro:
      'Concept visuals below illustrate residential and commercial scopes until confirmed project photography is added.',
    items: [
      {
        slug: 'mumbai-3bhk-concept',
        pagePath: '/projects/mumbai-3bhk-concept.html',
        title: 'Warm Linen 3BHK Residence',
        category: 'residential',
        categoryLabel: 'Residential',
        size: 'spacious',
        sizeLabel: '3BHK · [AREA] sq ft',
        area: '[AREA] sq ft',
        budgetBand: 'Signature',
        timeline: '[X] weeks',
        brief:
          '[PROJECT_BRIEF] — Full residential interior planned for storage, natural light, and calm everyday living.',
        image: '/img/s1-landscape.jpg',
        imageWidth: 1672,
        imageHeight: 941,
        imageAlt: 'Warm living room concept render for a Mumbai 3BHK residence',
        beforeImage: '/img/before-shell.svg',
        afterImage: '/img/s1-landscape.jpg',
        materials: ['[TIMBER_FINISH]', '[STONE_SURFACE]', '[UPHOLSTERY_FABRIC]', '[HARDWARE_SPEC]'],
        clientQuote: '[CLIENT_QUOTE]',
        clientAttribution: '[CLIENT_NAME], [MUMBAI_AREA]',
        isConceptRender: true,
      },
      {
        slug: 'commercial-workspace-concept',
        pagePath: '/projects/commercial-workspace-concept.html',
        title: 'Studio & Client Workspace',
        category: 'commercial',
        categoryLabel: 'Commercial',
        size: 'workspace',
        sizeLabel: 'Commercial · [AREA] sq ft',
        area: '[AREA] sq ft',
        budgetBand: 'Signature',
        timeline: '[X] weeks',
        brief:
          '[PROJECT_BRIEF] — Turnkey office layout balancing acoustic meeting rooms, ergonomic workstations, and material display.',
        image: '/img/s4-dining.svg',
        imageWidth: 1600,
        imageHeight: 900,
        imageAlt: 'Commercial workspace interior concept placeholder',
        beforeImage: '/img/before-shell.svg',
        afterImage: '/img/after-render.svg',
        materials: ['[ACOUSTIC_PANEL]', '[WORKSTATION_LAMINATE]', '[LIGHTING_PROFILE]', '[FLOORING_SPEC]'],
        clientQuote: '[CLIENT_QUOTE]',
        clientAttribution: '[CLIENT_NAME], [MUMBAI_AREA]',
        isConceptRender: true,
      },
      {
        slug: 'compact-2bhk-concept',
        pagePath: '/projects/compact-2bhk-concept.html',
        title: 'Calm Cove 2BHK Apartment',
        category: 'residential',
        categoryLabel: 'Residential',
        size: 'compact',
        sizeLabel: '2BHK · [AREA] sq ft',
        area: '[AREA] sq ft',
        budgetBand: 'Essential',
        timeline: '[X] weeks',
        brief:
          '[PROJECT_BRIEF] — Space-efficient Mumbai apartment designed around concealed storage and cove lighting.',
        image: '/img/s3-bedroom.svg',
        imageWidth: 1600,
        imageHeight: 900,
        imageAlt: 'Bedroom with cove lighting concept placeholder',
        beforeImage: '/img/before-shell.svg',
        afterImage: '/img/after-render.svg',
        materials: ['[MODULAR_CARCASS]', '[WARDROBE_FINISH]', '[COVE_LED]', '[CURTAIN_SHEER]'],
        clientQuote: '[CLIENT_QUOTE]',
        clientAttribution: '[CLIENT_NAME], [MUMBAI_AREA]',
        isConceptRender: true,
      },
    ],
  },
  reviews: {
    heading: 'Client reviews on Google',
    intro:
      'Rated 5.0 out of 5 across 44 Google reviews. Verified client quotes will replace the placeholders below once approved.',
    slots: [
      {
        quote: '[CLIENT_REVIEW_1]',
        author: '[CLIENT_NAME_1]',
        area: '[MUMBAI_AREA_1]',
      },
      {
        quote: '[CLIENT_REVIEW_2]',
        author: '[CLIENT_NAME_2]',
        area: '[MUMBAI_AREA_2]',
      },
      {
        quote: '[CLIENT_REVIEW_3]',
        author: '[CLIENT_NAME_3]',
        area: '[MUMBAI_AREA_3]',
      },
    ],
  },
  founders: {
    heading: 'Led by Bhavisha and Paresh Kamdar',
    photo: '/img/founders-placeholder.svg',
    photoWidth: 960,
    photoHeight: 1200,
    photoAlt: 'Placeholder frame for studio founders Bhavisha Kamdar and Paresh Kamdar',
    story:
      'Guided by the principle “let the function of a space regulate its form,” Bhavisha Kamdar and Paresh Kamdar lead Miracle Design Studio across residential, commercial, and turnkey interiors in Mumbai.',
    experienceIntro: 'Publicly described project experience spans:',
    sectors: ['Bungalows', 'Housing schemes', 'Commercial buildings', 'Hospitals', 'Hotels'],
  },
  faq: {
    heading: 'Common questions before starting',
    items: [
      {
        question: 'How long does a typical Mumbai turnkey apartment take?',
        answer:
          'Timelines depend on civil work and custom carpentry scope. Confirmed studio averages ([TIMELINE_RANGE]) will be added here after review with Bhavisha and Paresh Kamdar.',
      },
      {
        question: 'How are payments structured across the project?',
        answer:
          'Turnkey projects follow stage-wise milestones tied to design sign-off, material procurement, site work, and handover ([PAYMENT_SCHEDULE]).',
      },
      {
        question: 'Do you provide a warranty on workmanship and hardware?',
        answer:
          'Hardware carries manufacturer warranties and studio workmanship terms are confirmed in the project agreement ([WARRANTY_TERMS]).',
      },
      {
        question: 'How many design revisions are included?',
        answer:
          'Layout and 3D views are refined collaboratively before site execution begins ([REVISION_ROUNDS]).',
      },
      {
        question: 'What is the difference between a turnkey studio and hiring a contractor directly?',
        answer:
          'A turnkey studio handles space planning, working drawings, material specifications, site supervision, and carpentry under one accountable team, avoiding gaps between design intent and contractor execution.',
      },
    ],
  },
  finalCta: {
    heading: 'Start a conversation with the studio',
    intro:
      'Share your flat size, possession status, or commercial brief directly on WhatsApp, or visit the studio by appointment.',
    nameLabel: 'Your name',
    namePlaceholder: 'Optional — e.g. Rohan Mehta',
  },
  navigation: {
    skipToContent: 'Skip to main content',
    themeToggleLabel: 'Switch colour theme',
    links: [
      { label: 'Plan my flat', href: '/#plan-my-flat' },
      { label: 'Finishes', href: '/#finish-switcher' },
      { label: 'Process', href: '/#process' },
      { label: 'Projects', href: '/#projects' },
      { label: 'Founders', href: '/#founders' },
      { label: 'Contact', href: '/#contact' },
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
      source: 'Google Fonts / Fontsource (@fontsource-variable/fraunces)',
      licence: 'SIL Open Font License 1.1',
      notes: 'Self-hosted WOFF2 subset in /public/fonts/fraunces-latin-soft.woff2',
    },
    {
      id: 'instrument-sans-font',
      source: 'Google Fonts / Fontsource (@fontsource/instrument-sans)',
      licence: 'SIL Open Font License 1.1',
      notes: 'Self-hosted WOFF2 subsets in /public/fonts/instrument-sans-latin-{400,500,600}.woff2',
    },
    {
      id: 'brand-logo',
      source: 'Client-supplied logo reference converted to SVG',
      licence: 'Miracle Design Studio proprietary demo asset',
      notes: 'Symbol + wordmark in /public/brand/miracle-logo.svg; symbol favicon in /public/brand/favicon.svg',
    },
    {
      id: 's1-posters',
      source: 'Client-supplied AI concept living room stills (portrait & landscape)',
      licence: 'Own AI outputs per tool terms; labelled Concept render',
      notes: '/public/img/s1-portrait.jpg (941x1671) and /public/img/s1-landscape.jpg (1672x941)',
    },
    {
      id: 'placeholder-svgs',
      source: 'Locally generated dimension-matched SVG placeholders',
      licence: 'Project demo code',
      notes: 'Temporary placeholders in /public/img/*.svg until confirmed studio assets arrive',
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
