export const DEMO_MODE = true;
export const DEMO_LINK_NUMBER = '919820093746';
export const HERO_CROP_SCALE = 1;

export type HomeType = '1BHK' | '2BHK' | '3BHK' | 'Villa';
export type PrimaryNeed = 'Storage' | 'Work from home' | 'Pooja unit' | 'Entertaining';
export type FinishLevel = 'Essential' | 'Signature' | 'Luxe';
export type FinishId = 'camel' | 'ivory' | 'sage' | 'cocoa';
export type MaterialId = 'sofa' | 'wall' | 'marble' | 'rug' | 'brass' | 'curtain';

export interface PlannerMeters {
  joinery: number;
  lighting: number;
  stoneAndMaterials: number;
}

export interface FinishLevelItem {
  id: FinishLevel;
  promise: string;
  inclusions: readonly [string, string, string];
  meters: PlannerMeters;
  scope: string;
  typicalIncludes: string;
}

export interface PlannerStepMeta {
  navLabel: string;
  heading: string;
  helper: string;
}

export interface PlannerHomePlan {
  summary: string;
  needAdvice: Record<PrimaryNeed, readonly [string, string, string]>;
}

export type BuildStageId = 'shell' | 'plaster' | 'carpentry' | 'finished';

export interface ProcessStepItem {
  number: string;
  title: string;
  duration: string;
  weekStart: number;
  weekEnd: number;
  stageIndex: number;
  detail: string;
}

export interface BuildCalloutItem {
  id: string;
  label: string;
  xPct: number;
  yPct: number;
}

export interface BuildStageItem {
  id: BuildStageId;
  label: string;
  img941: string;
  img640: string;
  width: number;
  height: number;
  alt: string;
  stepRangeText: string;
  callouts: readonly BuildCalloutItem[];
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
  scale: number;
  blurPx: number;
  depthWeight: number;
  orbitRxPx: number;
  orbitRyPx: number;
  orbitDurSec: number;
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
    heading: string;
    lead: string;
    phoneDisplay: string;
    linkNumber: string;
    address: string;
    hours: string;
    coordinatesLabel: string;
    projectScopes: readonly string[];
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
    steps: readonly [PlannerStepMeta, PlannerStepMeta, PlannerStepMeta];
    titleTemplate: string;
    typicalTimeline: string;
    whatsappTemplate: string;
    byHome: Record<HomeType, PlannerHomePlan>;
    needZoneLabels: Record<PrimaryNeed, string>;
    finishLevels: readonly FinishLevelItem[];
  };
  finishes: {
    heading: string;
    intro: string;
    chipHint: string;
    imageWidth: number;
    imageHeight: number;
    lightSwitchLabel: string;
    eveningLabel: string;
    dayLabel: string;
    goldenLabel: string;
    morningLabel: string;
    swatches: readonly FinishSwatchItem[];
    materials: readonly MaterialChipItem[];
  };
  process: {
    heading: string;
    intro: string;
    totalWeeks: number;
    weekCounterTemplate: string;
    skipToFinishedLabel: string;
    steps: readonly ProcessStepItem[];
    stages: readonly BuildStageItem[];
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
    heading: 'Let’s plan your space.',
    lead: 'Write directly to Bhavisha and Paresh Kamdar on WhatsApp, or visit the Kandivali West studio.',
    phoneDisplay: '+91 98200 93746',
    linkNumber: DEMO_LINK_NUMBER,
    address: 'Unit 12, Demo Plaza, Mahavir Nagar, Kandivali West, Mumbai 400067',
    hours: 'Mon to Sat, 10 am to 7 pm',
    coordinatesLabel: '19.208° N, 72.842° E · Kandivali West',
    projectScopes: ['Residential', 'Commercial', 'Turnkey'],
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
      'Choose your home layout, primary need, and finish level to prepare a clear brief for the studio.',
    homeTypes: ['1BHK', '2BHK', '3BHK', 'Villa'],
    needs: ['Storage', 'Work from home', 'Pooja unit', 'Entertaining'],
    steps: [
      {
        navLabel: 'Step 1 of 3: Your home',
        heading: 'Your home',
        helper: 'Pick the home layout we are planning around.',
      },
      {
        navLabel: 'What matters most',
        heading: 'What matters most',
        helper: 'Choose the primary routine we should anchor first.',
      },
      {
        navLabel: 'Finish level',
        heading: 'Choose your level of finish',
        helper: 'Each level goes deeper on joinery, lighting and materials.',
      },
    ],
    titleTemplate: 'Starting point for your {homeType}',
    typicalTimeline: 'Typical turnkey timeline: 16 weeks (Week 1 consultation to Week 16 handover).',
    whatsappTemplate:
      'Hello Bhavisha and Paresh, I would like to discuss a {homeType} interior project in Mumbai focused on {primaryNeed} ({finishLevel} finish level).',
    needZoneLabels: {
      Storage: 'Wardrobe wall in Master Bedroom',
      'Work from home': 'Dedicated desk nook',
      'Pooja unit': 'Calm entry or living wall niche',
      Entertaining: 'Living and dining gathering zone',
    },
    byHome: {
      '1BHK': {
        summary:
          'In a compact 1BHK, every inch must do double duty without crowding walking clearance. Built-in wall storage, slim profiles, and shared daytime zones keep the rooms open.',
        needAdvice: {
          Storage: [
            'Take wardrobes right up to the ceiling beam with flush push-latch lofts for suitcases and bedding.',
            'Build a hydraulic lift-up platform bed and recess a shallow 9-inch entry cabinet for shoes and daily keys.',
            'Use deep drawer stacks and tall sliding pantry pull-outs in the galley kitchen instead of deep corner shelves.',
          ],
          'Work from home': [
            'Tuck a fold-down or slim 18-inch cantilever desk into the living window wall or bedroom alcove.',
            'Route the router, UPS, and monitor wiring inside a ventilated side channel so work gear disappears at night.',
            'Put warm 3000K task lighting on a dedicated desk switch separate from main room ambient lights.',
          ],
          'Pooja unit': [
            'Recess a compact floating mandir into a calm living wall away from direct kitchen grease and bath doors.',
            'Use perforated timber or brass-inlay shutters that fold flat against the cabinet sides during prayers.',
            'Add a pull-out quartz diya tray and a concealed base drawer for incense and prayer books.',
          ],
          Entertaining: [
            'Pair a compact curved sofa with stackable ottomans that tuck neatly under the console when guests leave.',
            'Choose a drop-leaf or wall-mounted extendable dining table so seating grows only when hosting.',
            'Keep clear sightlines from the front door through to the window sheers so the single main room feels wide.',
          ],
        },
      },
      '2BHK': {
        summary:
          'A Mumbai 2BHK balances family routines across two bedrooms and a shared living-dining spine. Keeping corridors clear and aligning tall storage walls early preserves light across the plan.',
        needAdvice: {
          Storage: [
            'Run full-height wardrobes with linen-textured or fluted shutters along one continuous wall in both bedrooms.',
            'Add a full-depth crockery and linen sideboard along the dining edge to keep everyday clutter out of the sofa zone.',
            'Use tandem box drawers, bottle pull-outs, and clean overhead lofts in the kitchen without crowding counter space.',
          ],
          'Work from home': [
            'Shape a permanent 4-foot study wall inside Bedroom 2 opposite a slender daybed for visiting family.',
            'Set the desk perpendicular to window daylight to cut glare while framing a neat fluted timber backdrop.',
            'Include overhead closed book cabinets for files and printers so bedroom walkways stay completely open.',
          ],
          'Pooja unit': [
            'Carve an entry foyer or passage niche framed in softly backlit travertine with low-glare cove light.',
            'Detail bi-fold fluted glass or wood doors that sit flush with adjacent passage panelling when closed.',
            'Provide subtle top ventilation into the false ceiling pocket and a heat-safe stone diya ledge.',
          ],
          Entertaining: [
            'Anchor a curved or L-shaped sofa facing the media wall with comfortable walking flow toward both bedrooms.',
            'Place a four-to-six seater dining setting on a dedicated dimmer circuit to shift cleanly from meals to hosting.',
            'Integrate a pocket-door tea and bar niche within the dining crockery unit with warm concealed lighting.',
          ],
        },
      },
      '3BHK': {
        summary:
          'With three bedrooms and a distinct entry foyer, a 3BHK lets you separate lively hosting zones from quiet sleeping wings. Consistent timber, stone, and cove details tie the broader footprint together.',
        needAdvice: {
          Storage: [
            'Create a double-run dressing wall inside the master suite while giving secondary bedrooms streamlined closets.',
            'Allocate a dedicated utility and housekeeping cupboard near the service passage for laundry, luggage, and bulk stores.',
            'Pair tall dry pantry towers inside the kitchen with a clean serving peninsula toward the dining table.',
          ],
          'Work from home': [
            'Convert the third bedroom or study bay into a calm dual-desk room with sliding glazed pocket doors.',
            'Integrate concealed floor or dado trunking, closed file drawers, and acoustic pinboards inside custom millwork.',
            'Layer architectural downlights with double-track sheer and blackout curtains for glare-free daytime calls.',
          ],
          'Pooja unit': [
            'Establish a serene foyer shrine alcove intentionally stepped away from kitchen utilities and powder rooms.',
            'Frame the backdrop in honed stone or carved marble with warm grazing light and discrete brass bell hooks.',
            'Build deep lower plinth drawers and a subtle stone border inlay on the floor to mark the quiet threshold.',
          ],
          Entertaining: [
            'Define separate conversation living and eight-seater dining areas using area rugs and ceiling cove geometry instead of walls.',
            'Connect the dining sideboard and kitchen pass smoothly so catering stays effortless during large gatherings.',
            'Combine tactile fluted panelling, dimmed art washers, and motorized layered drapery for warm evening light.',
          ],
        },
      },
      Villa: {
        summary:
          'A multi-level villa connects ground-floor entertaining, internal staircases, upper bedroom suites, and terrace or garden edges. Careful zoning across floors keeps service areas discreet and indoor-outdoor living effortless.',
        needAdvice: {
          Storage: [
            'Turn the deep under-stair volume into walk-in luggage, sports gear, and festive decor storage behind flush timber doors.',
            'Plan generous walk-in wardrobes in upper suites alongside a ground-floor mudroom cabinet near the entry.',
            'Add weather-sealed outdoor bench storage and cushion chests along the covered veranda or terrace edge.',
          ],
          'Work from home': [
            'Set up a quiet private home office upstairs looking out onto the garden or terrace away from downstairs family noise.',
            'Spec long solid timber worktables, library shelving, and recessed floor sockets for clean video-conference wiring.',
            'Use acoustic wall panelling and layered solar-control linen sheers across wide garden-facing windows.',
          ],
          'Pooja unit': [
            'Locate a tranquil prayer room or bright landing courtyard alcove catching soft morning daylight.',
            'Detail stone plinths, ventilated brass-jaali double doors, and recessed wooden ceiling panels suited to daily rituals.',
            'Conceal festival lamps, brass vessels, and reserve supplies inside matched wall cabinetry along the side wall.',
          ],
          Entertaining: [
            'Open ground-floor living and formal dining directly onto the veranda and garden using slip-resistant stone transitions.',
            'Pair a hosting bar counter and prep pantry near the garden doors so gatherings flow without kitchen congestion.',
            'Layer garden bollard uplighting, stair tread grazing lights, and dimmable ceiling scenes across both levels.',
          ],
        },
      },
    },
    finishLevels: [
      {
        id: 'Essential',
        promise: 'Clean, durable modular cabinetry with warm everyday lighting.',
        inclusions: [
          'Marine-ply carcasses in matte & textured laminates',
          'Clean false ceiling with warm functional LED grids',
          'Quartz counters & reliable soft-close hardware',
        ],
        meters: { joinery: 2, lighting: 2, stoneAndMaterials: 2 },
        scope: 'Functional modular cabinetry and durable everyday finishes.',
        typicalIncludes:
          'Essential typically includes marine-ply modular carcasses, crisp matte laminates, soft-close hardware, and clean ceiling lighting.',
      },
      {
        id: 'Signature',
        promise: 'Tailored woodwork, layered ambient glow, and richer stone textures.',
        inclusions: [
          'Custom veneer cabinetry & fluted wall panelling',
          'Dimmable cove, profile & accent lighting scenes',
          'Curated engineered marble, brass accents & custom drapes',
        ],
        meters: { joinery: 4, lighting: 4, stoneAndMaterials: 3 },
        scope: 'Custom joinery, layered ceiling lighting, and curated surfaces.',
        typicalIncludes:
          'Signature typically includes custom veneer and fluted panelling, layered cove lighting, engineered stone counters, and tailored soft furnishings.',
      },
      {
        id: 'Luxe',
        promise: 'Full architectural millwork with natural stone and studio styling.',
        inclusions: [
          'Bespoke curved architectural joinery & solid timber details',
          'Automated multi-scene architectural lighting design',
          'Book-matched natural travertine, marble & curated decor',
        ],
        meters: { joinery: 5, lighting: 5, stoneAndMaterials: 5 },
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
    chipHint: 'Tap a material',
    imageWidth: 941,
    imageHeight: 1672,
    lightSwitchLabel: 'Time of day',
    eveningLabel: 'Evening',
    dayLabel: 'Morning light',
    goldenLabel: 'Golden hour',
    morningLabel: 'Morning light',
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
        sizePx: 110,
        scale: 1.18,
        blurPx: 0,
        depthWeight: 1.0,
        orbitRxPx: 14,
        orbitRyPx: 10,
        orbitDurSec: 13.5,
        mobileVisible: true,
      },
      {
        id: 'wall',
        name: 'Fluted panelling',
        note: 'Warm walnut-toned fluted timber panelling with concealed 2700K light.',
        perFinish: true,
        sizePx: 106,
        scale: 1.0,
        blurPx: 1,
        depthWeight: 0.72,
        orbitRxPx: 11,
        orbitRyPx: 15,
        orbitDurSec: 15.2,
        mobileVisible: true,
      },
      {
        id: 'marble',
        name: 'Travertine tabletop',
        note: 'Honed natural travertine with subtle warm veining on a rounded plinth.',
        perFinish: false,
        sizePx: 104,
        scale: 1.1,
        blurPx: 0.4,
        depthWeight: 0.88,
        orbitRxPx: 16,
        orbitRyPx: 8,
        orbitDurSec: 11.8,
        mobileVisible: true,
      },
      {
        id: 'rug',
        name: 'Hand-tufted rug',
        note: 'Low-pile carved wool-blend rug anchoring the seating curve.',
        perFinish: false,
        sizePx: 102,
        scale: 0.82,
        blurPx: 2.2,
        depthWeight: 0.5,
        orbitRxPx: 9,
        orbitRyPx: 12,
        orbitDurSec: 16.8,
        mobileVisible: false,
      },
      {
        id: 'brass',
        name: 'Brushed brass side table',
        note: 'Turned brushed-brass pedestal catching warm ambient ceiling glow.',
        perFinish: false,
        sizePx: 100,
        scale: 0.92,
        blurPx: 1.4,
        depthWeight: 0.65,
        orbitRxPx: 12,
        orbitRyPx: 9,
        orbitDurSec: 14.0,
        mobileVisible: false,
      },
      {
        id: 'curtain',
        name: 'Sheer linen drapery',
        note: 'Floor-to-ceiling natural linen sheers diffusing harsh Mumbai daylight.',
        perFinish: false,
        sizePx: 106,
        scale: 0.72,
        blurPx: 3.0,
        depthWeight: 0.4,
        orbitRxPx: 8,
        orbitRyPx: 14,
        orbitDurSec: 18.0,
        mobileVisible: false,
      },
    ],
  },
  process: {
    heading: 'From first brief to handover',
    intro:
      'One Mumbai studio team manages design drawings, material sign-offs, site execution, and finishing.',
    totalWeeks: 16,
    weekCounterTemplate: 'Week {week} of 16',
    skipToFinishedLabel: 'Skip to finished',
    steps: [
      {
        number: '01',
        title: 'Consultation and brief',
        duration: 'Week 1',
        weekStart: 1,
        weekEnd: 1,
        stageIndex: 0,
        detail: 'Site visit, measurements, lifestyle mapping, and scope alignment.',
      },
      {
        number: '02',
        title: 'Layout and 3D design',
        duration: 'Weeks 2 to 4',
        weekStart: 2,
        weekEnd: 4,
        stageIndex: 0,
        detail: 'Furniture zoning, circulation planning, lighting layouts, and 3D views.',
      },
      {
        number: '03',
        title: 'Approvals and materials',
        duration: 'Weeks 5 to 6',
        weekStart: 5,
        weekEnd: 6,
        stageIndex: 1,
        detail: 'Final working drawings, veneer and laminate samples, stone selection, and BOQ sign-off.',
      },
      {
        number: '04',
        title: 'Civil and carpentry',
        duration: 'Weeks 7 to 12',
        weekStart: 7,
        weekEnd: 12,
        stageIndex: 2,
        detail: 'Electrical, plumbing, false ceiling, flooring, and custom woodwork on site.',
      },
      {
        number: '05',
        title: 'Finishing and styling',
        duration: 'Weeks 13 to 15',
        weekStart: 13,
        weekEnd: 15,
        stageIndex: 2,
        detail: 'Paint, polish, lighting fixtures, soft furnishings, and snag-list checks.',
      },
      {
        number: '06',
        title: 'Handover',
        duration: 'Week 16',
        weekStart: 16,
        weekEnd: 16,
        stageIndex: 3,
        detail: 'Final walkthrough, cleaning, and move-in readiness.',
      },
    ],
    stages: [
      {
        id: 'shell',
        label: 'Bare shell',
        img941: '/img/build-1-shell-941.webp',
        img640: '/img/build-1-shell-640.webp',
        width: 941,
        height: 1671,
        alt: 'Bare concrete apartment shell before plastering and partitions (Concept render)',
        stepRangeText: 'Weeks 1 to 4',
        callouts: [],
      },
      {
        id: 'plaster',
        label: 'Plaster & wiring',
        img941: '/img/build-2-plaster-941.webp',
        img640: '/img/build-2-plaster-640.webp',
        width: 941,
        height: 1671,
        alt: 'Smooth POP wall plaster with concealed vertical electrical conduits and switch boxes (Concept render)',
        stepRangeText: 'Weeks 5 to 6',
        callouts: [
          {
            id: 'conduits',
            label: 'Conduits and switch boxes',
            xPct: 20,
            yPct: 50,
          },
        ],
      },
      {
        id: 'carpentry',
        label: 'Carpentry & grid',
        img941: '/img/build-3-carpentry-941.webp',
        img640: '/img/build-3-carpentry-640.webp',
        width: 941,
        height: 1671,
        alt: 'False ceiling steel grid and fluted timber wall panelling installed with floor protection (Concept render)',
        stepRangeText: 'Weeks 7 to 15',
        callouts: [
          {
            id: 'ceiling-grid',
            label: 'Ceiling framework',
            xPct: 42,
            yPct: 18,
          },
          {
            id: 'timber-slats',
            label: 'Timber slat frame',
            xPct: 78,
            yPct: 42,
          },
        ],
      },
      {
        id: 'finished',
        label: 'Finished room',
        img941: '/img/finish-camel-941.webp',
        img640: '/img/finish-camel-640.webp',
        width: 941,
        height: 1672,
        alt: 'Completed warm contemporary Mumbai living room with concealed cove lighting and camel sofa (Concept render)',
        stepRangeText: 'Week 16',
        callouts: [
          {
            id: 'cove-light',
            label: 'Concealed cove lighting',
            xPct: 68,
            yPct: 29,
          },
        ],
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
