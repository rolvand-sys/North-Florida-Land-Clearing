import type {
  CmsDensityOption,
  CmsLotSizeOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: 'nfls-v1',
  updatedAt: '2026-12-23T13:45:00.000Z',
  theme: {
    primaryColor: '#F4C400',
    primaryDarkColor: '#D8AA00',
    accentColor: '#F4C400',
    lightGreenColor: '#FFE066',
    darkSurfaceColor: '#111317',
    darkCardColor: '#1B1F26',
  },
  business: {
    businessName: 'North Florida Land Services, LLC',
    shortName: 'North Florida Land Clearing',
    brandMonogram: 'NFLS',
    ownerName: 'Jackson Devane',
    assistantName: 'Kristen',
    primaryKeyword: {
      en: 'Land Clearing, Demolition & Mulching',
      es: 'Limpieza de Terrenos, Demolición y Triturado',
    },
    cityState: 'Saint Johns, FL',
    serviceArea:
      'Within 50 miles of Saint Johns, FL 32259 — St. Johns, Duval, Clay, Flagler, Putnam & Nassau Counties (Saint Johns, St. Augustine, Jacksonville, Ponte Vedra, Nocatee, Julington Creek, Green Cove Springs & Fruit Cove)',
    serviceCities: [
      'Saint Johns, FL',
      'Jacksonville, FL',
      'St. Augustine, FL',
      'Nocatee, FL',
      'Ponte Vedra, FL',
      'Green Cove Springs, FL',
    ],
    phone: '(904) 729-5362',
    phoneHref: 'tel:+19047295362',
    email: 'northflandservices@gmail.com',
    operatingHours: {
      en: 'Always Open · Call or Text Anytime',
      es: 'Siempre Abierto · Llama o Envía Texto',
    },
    googleRating: 5.0,
    googleReviewCount: 11,
    googleRatingLabel: {
      en: '5.0 ★ Google (11 Reviews) · 100% Recommend on Facebook',
      es: '5.0 ★ Google (11 Reseñas) · 100% Recomendados en Facebook',
    },
    logoUrl: '/assets/nflc/logo.jpg',
    heroImageUrl: '/assets/nflc/hero-work.jpg',
    assistantAvatarUrl: '/assets/nflc/kristen-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 1100,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 Acre',
        subtitleEn: 'Residential lot, driveway or pad prep',
        subtitleEs: 'Lote residencial, entrada o plataforma',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Half-acre clearing, mulching or grading',
        subtitleEs: 'Limpieza, triturado o nivelación (1/2 acre)',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full 1-acre clearing, site prep or mulching',
        subtitleEs: 'Limpieza completa, preparación o triturado (1 acre)',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Homesite, pasture or fence-line clearing',
        subtitleEs: 'Terreno residencial, potrero o cercas',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres',
        labelEs: '5+ Acres',
        subtitleEn: 'Multi-acre discount · Acreage & tracts',
        subtitleEs: 'Descuento multi-acre · Fincas y lotes extensos',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Brush & Tall Weeds',
        labelEs: 'Maleza Ligera y Hierba Alta',
        descriptionEn: 'Overgrown grass, briars, small saplings & fence-line regrowth',
        descriptionEs: 'Pasto crecido, zarzas, brotes pequeños y cercas cubiertas',
        fixedRates: {
          '0.25': [1100, 1300],
          '0.50': [1250, 1550],
          '1.00': [1650, 2100],
          '2.00': [3000, 3800],
        },
        perAcreRange: [1450, 1850],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Medium Scrub & Palmetto',
        labelEs: 'Matorral y Palma Enana Media',
        descriptionEn: 'Dense brush, saw palmetto, vines & saplings up to 4"–5" trunk',
        descriptionEs: 'Matorral espeso, palmetto, enredaderas y árboles hasta 4"–5"',
        fixedRates: {
          '0.25': [1200, 1450],
          '0.50': [1450, 1850],
          '1.00': [2100, 2650],
          '2.00': [3900, 4900],
        },
        perAcreRange: [1850, 2350],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Timber & Storm Debris',
        labelEs: 'Arboleda Densa y Escombros',
        descriptionEn: 'Thick pine & oak understory, fallen trees, logging or storm cleanup',
        descriptionEs: 'Pinos y robles densos, árboles caídos y limpieza pesada',
        fixedRates: {
          '0.25': [1350, 1650],
          '0.50': [1750, 2250],
          '1.00': [2650, 3400],
          '2.00': [5000, 6400],
        },
        perAcreRange: [2400, 3100],
      },
    ],
    addons: [
      {
        id: 'demolition',
        icon: 'wrench',
        price: 750,
        labelEn: 'Structural & Shed Demolition Prep',
        labelEs: 'Demolición de Estructuras y Cobertizos',
        descriptionEn: 'Controlled teardown and debris sorting for old sheds, barns & outbuildings',
        descriptionEs: 'Desmontaje controlado y clasificación de escombros de galpones y estructuras',
      },
      {
        id: 'grading',
        icon: 'shovel',
        price: 650,
        labelEn: 'Rough Grading & House Pad Prep',
        labelEs: 'Nivelación y Plataforma para Casa',
        descriptionEn: 'Level building pads, sandy soil spreading & positive drainage contours',
        descriptionEs: 'Plataformas niveladas, esparcimiento de arena y pendientes de drenaje',
      },
      {
        id: 'driveway',
        icon: 'truck',
        price: 550,
        labelEn: 'Driveway Cut-In & Access Clearing',
        labelEs: 'Apertura de Entrada y Acceso',
        descriptionEn: 'Clear access corridors and prep limerock or gravel driveways',
        descriptionEs: 'Despeje de accesos y preparación de entradas en piedra caliza o grava',
      },
      {
        id: 'stumps',
        icon: 'disc',
        price: 450,
        labelEn: 'Stump, Root & Storm Debris Removal',
        labelEs: 'Retiro de Tocones, Raíces y Tormentas',
        descriptionEn: 'Pull stubborn stumps, clear downed limbs & prep clean buildable ground',
        descriptionEs: 'Extracción de tocones, ramas caídas y limpieza para construcción',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Saint Johns & Northeast Florida’s Land Prep Specialists',
        es: 'Especialistas en Preparación de Terrenos en el Noreste de Florida',
      },
      licensedLabel: {
        en: 'Active Florida LLC #L25000058557',
        es: 'Florida LLC Activa #L25000058557',
      },
      spanishBadge: {
        en: 'Demolition · Land Clearing · Forestry Mulching',
        es: 'Demolición · Limpieza · Triturado Forestal',
      },
      subheadline: {
        en: 'Locally owned and operated out of Saint Johns, FL by Jackson Devane & Jeb Ellenberger. Delivering reliable demolition, land clearing, forestry mulching, driveway cut-ins, and site preparation across St. Johns County and Northeast Florida.',
        es: 'Operada localmente desde Saint Johns, FL por Jackson Devane y Jeb Ellenberger. Ofrecemos demolición, limpieza de terrenos, triturado forestal, apertura de entradas y preparación de sitios en el Condado de St. Johns y el Noreste de Florida.',
      },
      ctaEstimate: {
        en: 'Calculate Lot Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call or Text',
        es: 'Llama o Texto',
      },
      serviceAreaPrefix: {
        en: 'Serving Saint Johns, St. Augustine & Jacksonville',
        es: 'Sirviendo Saint Johns, St. Augustine y Jacksonville',
      },
      formTitle: {
        en: 'Request Your Free On-Site Estimate',
        es: 'Solicita Tu Estimado Gratis en Sitio',
      },
      formSubtitle: {
        en: 'Tell North Florida Land Services about your parcel and schedule a free walkthrough and tailored site plan.',
        es: 'Cuéntale a North Florida Land Services sobre tu terreno y agenda una visita gratuita para un plan a medida.',
      },
    },
    estimator: {
      kicker: {
        en: 'Transparent Budgeting · Free Site Consultations',
        es: 'Presupuesto Transparente · Visitas Gratis',
      },
      title: {
        en: 'North Florida Land Clearing Estimator',
        es: 'Calculadora de Limpieza y Triturado',
      },
      subtitle: {
        en: 'Get a preliminary ballpark range for land clearing, forestry mulching, demolition prep, or site clearing across St. Johns County and Northeast Florida.',
        es: 'Obtén un rango preliminar para limpieza de terrenos, triturado forestal, demolición o preparación de sitios en el Condado de St. Johns y el Noreste de Florida.',
      },
      bulkDiscountBadge: {
        en: 'Multi-Acre Discount (5+ Acres)',
        es: 'Descuento Multi-Acre (5+ Acres)',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures only. Final pricing is confirmed after a free on-site walkthrough with North Florida Land Services, LLC.',
        es: 'Valores preliminares de referencia. El precio final se confirma tras una visita gratuita en sitio con North Florida Land Services, LLC.',
      },
      lockFormTitle: {
        en: 'Save Your Estimate',
        es: 'Guarda Tu Estimado',
      },
      lockFormSubtitle: {
        en: 'Send this preliminary range directly to our Saint Johns crew to coordinate your free on-site evaluation.',
        es: 'Envía este rango preliminar a nuestro equipo en Saint Johns para coordinar tu evaluación gratuita en sitio.',
      },
    },
    calendar: {
      kicker: {
        en: 'Free Job-Site Consultations',
        es: 'Consultas Gratuitas en Sitio',
      },
      title: {
        en: 'Schedule a Free On-Site Evaluation',
        es: 'Agenda Tu Evaluación Gratuita en Sitio',
      },
      subtitle: {
        en: 'Pick a window to walk your parcel with the North Florida Land Services crew and review your clearing, mulching, or demolition plan.',
        es: 'Elige un horario para recorrer tu terreno con el equipo de North Florida Land Services y revisar tu plan de limpieza, triturado o demolición.',
      },
    },
    services: {
      kicker: {
        en: 'Demolition · Land Clearing · Forestry Mulching',
        es: 'Demolición · Limpieza · Triturado Forestal',
      },
      title: {
        en: 'Complete Land Clearing & Site Prep',
        es: 'Limpieza Integral y Preparación de Sitios',
      },
      subtitle: {
        en: 'From overgrown palmetto acreage to structural demolition and build-ready pads—North Florida Land Services brings heavy-duty equipment and clean, dependable execution.',
        es: 'Desde lotes cubiertos de maleza y palma enana hasta demolición de estructuras y plataformas listas para construir: equipo pesado y ejecución limpia y confiable.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Real Completed Jobs · Saint Johns & Northeast Florida',
        es: 'Trabajos Reales Completados · Saint Johns y NE Florida',
      },
      title: {
        en: 'Our Real Work in the Field',
        es: 'Nuestros Trabajos Reales en Campo',
      },
      subtitle: {
        en: 'Real project photos from our crew — from 43-acre clearing and air-curtain burning to pond bank mulching, motorhome disposal, and crushed concrete driveways across St. Johns County and Jacksonville.',
        es: 'Fotos reales de nuestro equipo: desde desmontes de 43 acres y quema controlada hasta limpieza de estanques, remoción de casas rodantes y entradas de concreto triturado.',
      },
    },
    reviews: {
      kicker: {
        en: '5.0 ★ Google (11 Reviews) · 100% Recommend on Facebook (6 Reviews)',
        es: '5.0 ★ Google (11 Reseñas) · 100% Recomendados en Facebook (6 Reseñas)',
      },
      title: {
        en: 'Trusted by Local Property Owners',
        es: 'Reseñas Reales de Nuestros Clientes',
      },
      subtitle: {
        en: 'Verified customer recommendations from North Florida Land Services, LLC clients praising spotless results, quality work, and fast turnaround across Saint Johns & Jacksonville.',
        es: 'Recomendaciones verificadas de clientes de North Florida Land Services, LLC destacando trabajos impecables, calidad y rapidez en Saint Johns y Jacksonville.',
      },
      leaveReviewNote: {
        en: 'Active FL LLC #L25000058557 · (904) 729-5362 · northflandservices@gmail.com · 2826 State Road 13 North, Saint Johns, FL 32259.',
        es: 'FL LLC Activa #L25000058557 · (904) 729-5362 · northflandservices@gmail.com · 2826 State Road 13 North, Saint Johns, FL 32259.',
      },
    },
    faq: {
      kicker: {
        en: 'Common Questions',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Land Clearing, Demolition & Mulching FAQ',
        es: 'Preguntas Frecuentes Sobre Nuestros Servicios',
      },
      subtitle: {
        en: 'Straight answers about our service areas in Northeast Florida, forestry mulching benefits, structural demolition, and scheduling a free walkthrough.',
        es: 'Respuestas claras sobre las áreas que cubrimos en el Noreste de Florida, beneficios del triturado forestal, demolición y cómo agendar una visita gratis.',
      },
    },
    footer: {
      tagline: {
        en: 'North Florida Land Services, LLC — Demolition, Land Clearing, Forestry Mulching & Site Prep serving Saint Johns, St. Johns County, Jacksonville & Northeast Florida.',
        es: 'North Florida Land Services, LLC — Demolición, Limpieza de Terrenos, Triturado Forestal y Preparación de Sitios en Saint Johns, Condado de St. Johns, Jacksonville y el Noreste de Florida.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        "Hi! I'm Kristen with North Florida Land Services, LLC in Saint Johns, FL. Call/text (904) 729-5362 or ask me about our $150/hr rate, land clearing, demolition, forestry mulching, or booking a free walkthrough!",
      welcomeEs:
        '¡Hola! Soy Kristen de North Florida Land Services, LLC en Saint Johns, FL. Llama o escribe al (904) 729-5362, o pregúntame por nuestra tarifa de $150/h, limpieza, demolición o agenda tu visita gratis.',
      extraInstructions:
        'You are Kristen, the friendly bilingual virtual assistant for North Florida Land Services, LLC (North Florida Land Clearing) — an active Florida LLC (Sunbiz #L25000058557, filed February 2025) based at 2826 State Road 13 North, Saint Johns, FL 32259 (St. Johns County). Managing Members: Jackson Devane & Jeb Ellenberger. Direct Phone / Text: (904) 729-5362. Email: northflandservices@gmail.com. Hours: Always Open. Ratings: 5.0 stars on Google (11 reviews) and 100% recommend on Facebook (6 reviews). Official Facebook Page: https://www.facebook.com/NorthFloridaLandServices/. Google Business Profile: https://share.google/ATlXjauyqnbZxnGLy. Service Radius: Within 50 miles of 32259 (or further depending on the job) covering St. Johns, Duval, Clay, Flagler, Putnam & Nassau Counties. Published Standard Hourly Rate: $150/hr with a 3-hour minimum ($450 minimum). Also note the acreage estimator ballpark figures: 1/4 acre ~$1,100–$1,650, 1/2 acre ~$1,250–$2,250, 1 acre ~$1,650–$3,400, 2 acres ~$3,000–$6,400, 5+ acres get a 12% bulk discount. Core Services: Demolition (including motorhome/structure disposal), Land Clearing (up to 43+ acres), Air-Curtain Burning, Forestry Mulching, Pond Bank Clearing, Site Prep & Rough Grading, Millings & Crushed Concrete Driveways, Stump Pulling & Storm Debris Removal. Always remind visitors that final pricing is confirmed after a free on-site walkthrough. IMPORTANT CHAT FORMAT: Keep every bubble short (1–2 brief sentences) and split your response into 2–3 separate short bubbles using `|||` instead of sending one long block of text.',
    },
  },
  services: [
    {
      id: 'land-clearing-mulching',
      number: '01',
      icon: 'trees',
      titleEn: 'Land Clearing & Forestry Mulching',
      titleEs: 'Limpieza de Terrenos y Triturado Forestal',
      summaryEn:
        'Reclaim overgrown residential lots and acreage quickly with selective land clearing and single-pass forestry mulching that turns thick palmetto and underbrush into an even, erosion-controlling organic layer.',
      summaryEs:
        'Recupera lotes residenciales y terrenos cubiertos de maleza con desmonte selectivo y triturado forestal en una sola pasada que convierte palmas y arbustos en una capa orgánica uniforme.',
      highlightsEn: [
        'Selective clearing that preserves mature live oaks',
        'No hauling or messy burn piles for mulched brush',
        'Saw palmetto, vines, briars & sapling clearing',
      ],
      highlightsEs: [
        'Limpieza selectiva conservando robles maduros',
        'Sin acarreo ni quemas para maleza triturada',
        'Palma enana, enredaderas, zarzas y brotes',
      ],
    },
    {
      id: 'demolition-services',
      number: '02',
      icon: 'wrench',
      titleEn: 'Demolition & Debris Removal',
      titleEs: 'Demolición y Retiro de Escombros',
      summaryEn:
        'Safe, controlled structural demolition for old sheds, barns, outbuildings, and unwanted site structures—leaving your property clean, sorted, and ready for what comes next.',
      summaryEs:
        'Demolición segura y controlada de cobertizos, galpones y estructuras antiguas, dejando tu propiedad limpia, ordenada y lista para tu próximo proyecto.',
      highlightsEn: [
        'Old sheds, barns & outbuilding teardowns',
        'Excavator precision sorting & loading',
        'Clean site finish ready for rebuild or grading',
      ],
      highlightsEs: [
        'Desmontaje de cobertizos y estructuras viejas',
        'Clasificación y carga precisa con excavadora',
        'Terreno limpio listo para construir o nivelar',
      ],
    },
    {
      id: 'site-prep-grading',
      number: '03',
      icon: 'layers',
      titleEn: 'Site Prep & Rough Grading',
      titleEs: 'Preparación de Sitios y Nivelación',
      summaryEn:
        'Thorough lot preparation for new home builds, garages, barns, and additions—shaping sandy North Florida soils for level pads and healthy drainage away from structures.',
      summaryEs:
        'Preparación completa de lotes para nuevas casas, garajes y galpones, dando forma a los suelos arenosos del Noreste de Florida para plataformas niveladas y buen drenaje.',
      highlightsEn: [
        'Building pad & homesite preparation',
        'Sandy fill spreading & rough contouring',
        'Positive surface drainage planning',
      ],
      highlightsEs: [
        'Preparación de plataformas para construcción',
        'Esparcimiento de arena y perfilado del terreno',
        'Planificación de drenaje superficial',
      ],
    },
    {
      id: 'driveways-access',
      number: '04',
      icon: 'shovel',
      titleEn: 'Driveway Cut-Ins & Access Paths',
      titleEs: 'Apertura de Entradas y Accesos',
      summaryEn:
        'Open clean driveways, construction access roads, and trail corridors winding neatly through your wooded property while safeguarding the shade trees you want to keep.',
      summaryEs:
        'Abrimos entradas limpias, caminos de acceso y senderos a través de tu terreno arbolado protegiendo los árboles de sombra que deseas conservar.',
      highlightsEn: [
        'Custom curving driveway corridors',
        'Limerock & gravel sub-base preparation',
        'Survey, utility & fence-line clearing',
      ],
      highlightsEs: [
        'Corredores de entrada personalizados',
        'Preparación de base para grava o piedra caliza',
        'Despeje de linderos, servicios y cercas',
      ],
    },
    {
      id: 'storm-stump-cleanup',
      number: '05',
      icon: 'cloud-lightning',
      titleEn: 'Storm Debris, Stump & Root Clearing',
      titleEs: 'Tormentas, Tocones y Limpieza de Raíces',
      summaryEn:
        'Clear storm-downed limbs, heavy brush piles, stubborn root systems, and leftover stumps to restore safe, walkable, buildable space on your property.',
      summaryEs:
        'Retiramos ramas caídas por tormentas, pilas de maleza, raíces difíciles y tocones para recuperar un espacio seguro, transitable y listo para construir.',
      highlightsEn: [
        'Downed tree & hurricane debris cleanup',
        'Stump & root ball extraction',
        'Neatly stacked clearing & brush piles',
      ],
      highlightsEs: [
        'Limpieza de árboles caídos y tormentas',
        'Extracción de tocones y raíces profundas',
        'Apilado limpio de restos vegetales',
      ],
    },
    {
      id: 'acreage-pasture',
      number: '06',
      icon: 'wheat',
      titleEn: 'Acreage, Boundary & Trail Clearing',
      titleEs: 'Terrenos Extensos, Cercas y Senderos',
      summaryEn:
        'Open overgrown multi-acre parcels, fence lines, pasture edges, and recreational trails across St. Johns County and surrounding Northeast Florida communities.',
      summaryEs:
        'Despejamos terrenos de múltiples acres, líneas de cerca, bordes de potreros y senderos recreativos en el Condado de St. Johns y alrededores.',
      highlightsEn: [
        'Multi-acre discount (5+ acres)',
        'Fence-line & property boundary access',
        'Overgrown pasture & trail reclamation',
      ],
      highlightsEs: [
        'Descuento por volumen (5+ acres)',
        'Acceso para cercas y linderos',
        'Recuperación de potreros y senderos',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'nflc-work-01',
      url: '/assets/nflc/work-01.jpg',
      titleEn: '43-Acre Clearing & Sitework Complete',
      titleEs: 'Desmonte de 43 Acres Listo Para Obra',
      locationEn: 'Northeast Florida',
      locationEs: 'Noreste de Florida',
      captionEn:
        '43 acres cleared, stacked, and leveled cleanly—ready for dirt work and full site development.',
      captionEs:
        '43 acres despejados y nivelados limpiamente, listos para movimiento de tierra y desarrollo del sitio.',
    },
    {
      id: 'nflc-work-02',
      url: '/assets/nflc/work-02.jpg',
      titleEn: '8.6-Acre Brush Clearing & Motorhome Disposal',
      titleEs: 'Desmonte de 8.6 Acres y Remoción de Motorhomes',
      locationEn: 'St. Johns Area, FL',
      locationEs: 'Área de St. Johns, FL',
      captionEn:
        'Heavy CAT excavator clearing overgrown acreage and disposing of 2 abandoned motorhomes cleanly.',
      captionEs:
        'Excavadora CAT despejando terreno con maleza densa y retirando 2 casas rodantes abandonadas.',
    },
    {
      id: 'nflc-work-03',
      url: '/assets/nflc/work-03.jpg',
      titleEn: 'Selective Clearing Under Mature Oaks',
      titleEs: 'Limpieza Selectiva Bajo Robles Maduros',
      locationEn: 'St. Johns County, FL',
      locationEs: 'Condado de St. Johns, FL',
      captionEn:
        'CAT excavator carefully thinning scrub and deadwood while keeping healthy mature trees untouched.',
      captionEs:
        'Excavadora CAT despejando maleza y ramas secas preservando los árboles maduros sanos.',
    },
    {
      id: 'nflc-work-04',
      url: '/assets/nflc/work-04.jpg',
      titleEn: 'Pond Bank & Shoreline Mulching',
      titleEs: 'Limpieza de Orilla y Vista al Estanque',
      locationEn: 'St. Johns County, FL',
      locationEs: 'Condado de St. Johns, FL',
      captionEn:
        'Customer wanted to see his pond again—thick brush cleared right down to the waterline with a clean mulch bed.',
      captionEs:
        'El cliente quería recuperar la vista al estanque: maleza despejada hasta la orilla con acabado limpio.',
    },
    {
      id: 'nflc-work-05',
      url: '/assets/nflc/work-05.jpg',
      titleEn: 'Residential Pad Rough Grading',
      titleEs: 'Nivelación de Terreno Residencial',
      locationEn: 'Northeast Florida',
      locationEs: 'Noreste de Florida',
      captionEn:
        'Freshly cleared and rough-graded site prepped for RV parking, equipment access, and future buildout.',
      captionEs:
        'Terreno recién despejado y nivelado, listo para acceso de equipos, RV y futura construcción.',
    },
    {
      id: 'nflc-work-06',
      url: '/assets/nflc/work-06.jpg',
      titleEn: 'Park-Like Forestry Mulching Finish',
      titleEs: 'Acabado de Triturado Tipo Parque',
      locationEn: 'Saint Johns, FL',
      locationEs: 'Saint Johns, FL',
      captionEn:
        'Dense Florida underbrush mulched evenly beneath Spanish-moss oaks without hauling or damaging topsoil.',
      captionEs:
        'Maleza densa triturada uniformemente bajo robles con musgo español sin acarreo ni daño al suelo.',
    },
    {
      id: 'nflc-work-07',
      url: '/assets/nflc/work-07.jpg',
      titleEn: 'Before & After Selective Mulching',
      titleEs: 'Antes y Después de Triturado Selectivo',
      locationEn: 'St. Johns County, FL',
      locationEs: 'Condado de St. Johns, FL',
      captionEn:
        'Side-by-side transformation turning thick overgrown brush into open, walkable shaded acreage.',
      captionEs:
        'Transformación comparativa convirtiendo maleza cerrada en terreno abierto y transitable.',
    },
    {
      id: 'nflc-work-08',
      url: '/assets/nflc/work-08.jpg',
      titleEn: 'Multi-Machine Commercial Clearing',
      titleEs: 'Limpieza Comercial con Flota Completa',
      locationEn: 'Northeast Florida',
      locationEs: 'Noreste de Florida',
      captionEn:
        'CASE excavators, wheel loader, and air-curtain burner working in tandem on large-scale site clearing.',
      captionEs:
        'Excavadoras CASE, cargador frontal y quemador de cortina de aire trabajando en conjunto.',
    },
    {
      id: 'nflc-work-09',
      url: '/assets/nflc/work-09.jpg',
      titleEn: 'Air-Curtain Burner Debris Disposal',
      titleEs: 'Eliminación Limpia con Cortina de Aire',
      locationEn: 'St. Johns Area, FL',
      locationEs: 'Área de St. Johns, FL',
      captionEn:
        'Controlled low-smoke burning trench handling heavy timber and stump debris quickly on-site.',
      captionEs:
        'Quema controlada de bajo humo eliminando troncos y tocones pesados directamente en el sitio.',
    },
    {
      id: 'nflc-work-10',
      url: '/assets/nflc/work-10.jpg',
      titleEn: 'Half-Acre Cleared & Stumps Pulled',
      titleEs: 'Medio Acre Despejado Sin Tocones',
      locationEn: 'Saint Johns, FL',
      locationEs: 'Saint Johns, FL',
      captionEn:
        'Half-acre residential lot with every stump pulled, brush cleared, and surface rough graded ready to build.',
      captionEs:
        'Lote residencial de medio acre con todos los tocones extraídos y nivelación preliminar completa.',
    },
    {
      id: 'nflc-work-11',
      url: '/assets/nflc/work-11.jpg',
      titleEn: 'Road-Front Lot Clearing',
      titleEs: 'Despeje de Lote Frente a Camino',
      locationEn: 'St. Johns County, FL',
      locationEs: 'Condado de St. Johns, FL',
      captionEn:
        'Overgrown roadside parcel opened up cleanly from curb to treeline while preserving privacy oaks.',
      captionEs:
        'Parcela despejada de principio a fin conservando la línea de robles para privacidad.',
    },
    {
      id: 'nflc-work-12',
      url: '/assets/nflc/work-12.jpg',
      titleEn: 'Millings & Crushed Concrete Driveway',
      titleEs: 'Entrada en Fresado y Concreto Triturado',
      locationEn: 'Jacksonville / St. Johns, FL',
      locationEs: 'Jacksonville / St. Johns, FL',
      captionEn:
        'Freshly laid and compacted crushed concrete / gravel driveway built for lasting drainage and curb appeal.',
      captionEs:
        'Entrada en concreto triturado y grava compactada para excelente drenaje y durabilidad.',
    },
  ],
  reviews: [
    {
      id: 'google-chuck-keller',
      author: 'Chuck Keller',
      location: 'Google Review · Local Guide',
      rating: 5,
      dateEn: 'Google · 1 year ago',
      dateEs: 'Google · Hace un año',
      textEn:
        'He did an awesome job clearing small area near our fence. Reasonable fast great communication. Highly recommend',
      textEs:
        'Hizo un trabajo increíble limpiando una zona pequeña cerca de nuestra cerca. Razonable, rápido y excelente comunicación. Muy recomendado.',
    },
    {
      id: 'google-kris-braddock',
      author: 'Kris Braddock',
      location: 'Google Review · Verified',
      rating: 5,
      dateEn: 'Google · 1 year ago',
      dateEs: 'Google · Hace un año',
      textEn:
        'Brothers came in with a great price estimate, showed up in 3 days, and did a great job for a fair price.',
      textEs:
        'Vinieron con un excelente estimado, llegaron en 3 días e hicieron un gran trabajo por un precio justo.',
    },
    {
      id: 'google-adalyn-peacock',
      author: 'Adalyn Peacock',
      location: 'Google Review · Verified',
      rating: 5,
      dateEn: 'Google · 1 year ago',
      dateEs: 'Google · Hace un año',
      textEn: 'they cleared my back yard. very good services',
      textEs: 'Limpiaron mi patio trasero. Muy buenos servicios.',
    },
    {
      id: 'google-jeb-ellenberger',
      author: 'jeb ellenberger',
      location: 'Google Review · Verified',
      rating: 5,
      dateEn: 'Google · 1 year ago',
      dateEs: 'Google · Hace un año',
      textEn: 'had them clear my 6 acre lot, came out great!!!',
      textEs: 'Les pedí limpiar mi terreno de 6 acres, ¡quedó genial!',
    },
    {
      id: 'google-lily-reed',
      author: 'Lily Reed',
      location: 'Google Review · Verified',
      rating: 5,
      dateEn: 'Google · 1 year ago',
      dateEs: 'Google · Hace un año',
      textEn: 'He’d them demolish 2 of my houses.you could never tell the were there.',
      textEs: 'Demolieron 2 de mis casas y ni se nota que alguna vez estuvieron ahí.',
    },
    {
      id: 'google-ashtyn-gibbs',
      author: 'Ashtyn Gibbs',
      location: 'Google Review · Verified',
      rating: 5,
      dateEn: 'Google · 1 year ago',
      dateEs: 'Google · Hace un año',
      textEn: 'the service is very good',
      textEs: 'El servicio es muy bueno.',
    },
    {
      id: 'fb-aj-megas',
      author: 'AJ Megas',
      location: 'Facebook Recommendation · Verified',
      rating: 5,
      dateEn: 'Facebook Review',
      dateEs: 'Reseña en Facebook',
      textEn:
        'North Florida Land Services cleared 2 of my lots and mulched another lot for me. They did it in a reasonable time and did quality work. I’ve used multiple companies for land clearing and mulching but I’ve never had a company leave it spotless like these guys. I will not use a different company again. These guys have my business every time.',
      textEs:
        'North Florida Land Services limpió 2 de mis lotes y trituró otro. Lo hicieron en un tiempo razonable y con gran calidad. He usado varias empresas y nunca habían dejado el terreno tan impecable. No volveré a contratar a otra compañía.',
    },
    {
      id: 'fb-pam-johnson',
      author: 'Pam Johnson',
      location: 'Facebook Recommendation · Verified',
      rating: 5,
      dateEn: 'Facebook Review',
      dateEs: 'Reseña en Facebook',
      textEn: 'They cleared my acre lot in 2 days and left It spotless.',
      textEs: 'Limpiaron mi lote de un acre en 2 días y lo dejaron impecable.',
    },
    {
      id: 'fb-lilly-ellenberger',
      author: 'Lilly Ellenberger',
      location: 'Facebook Recommendation · Verified',
      rating: 5,
      dateEn: 'Facebook Review',
      dateEs: 'Reseña en Facebook',
      textEn: 'Had them build me a gravel driveway, couldn’t be happier.',
      textEs: 'Me construyeron una entrada de grava y no podría estar más feliz con el resultado.',
    },
  ],
  faqs: [
    {
      id: 'faq-areas',
      questionEn: 'What areas does North Florida Land Services, LLC serve?',
      questionEs: '¿Qué zonas atiende North Florida Land Services, LLC?',
      answerEn:
        'We travel within 50 miles of Saint Johns, FL 32259 (and further depending on the job), serving St. Johns, Duval, Clay, Flagler, Putnam & Nassau Counties — including Jacksonville, St. Augustine, Nocatee, Ponte Vedra, Fruit Cove, and Green Cove Springs.',
      answerEs:
        'Nos trasladamos hasta 50 millas desde Saint Johns, FL 32259 (o más lejos según el proyecto), atendiendo los condados de St. Johns, Duval, Clay, Flagler, Putnam y Nassau.',
    },
    {
      id: 'faq-rates',
      questionEn: 'What are your standard rates and minimum charge?',
      questionEs: '¿Cuál es su tarifa estándar y el mínimo?',
      answerEn:
        'Our published standard hourly rate is $150/hr with a 3-hour minimum ($450 min). For larger acreage, clearing, demolition, or gravel driveways, call or text (904) 729-5362 for a free on-site quote.',
      answerEs:
        'Nuestra tarifa estándar publicada es de $150/hora con un mínimo de 3 horas ($450 mín.). Para proyectos grandes, demolición o entradas de grava, llama o envía texto al (904) 729-5362 para un estimado gratis en sitio.',
    },
    {
      id: 'faq-company',
      questionEn: 'Who owns and operates North Florida Land Services, LLC?',
      questionEs: '¿Quién opera North Florida Land Services, LLC?',
      answerEn:
        'North Florida Land Services, LLC is an active Florida Limited Liability Company (Sunbiz #L25000058557, filed February 2025) operated locally out of 2826 State Road 13 North, Saint Johns, FL 32259 by managing members Jackson Devane and Jeb Ellenberger.',
      answerEs:
        'North Florida Land Services, LLC es una compañía activa en Florida (Sunbiz #L25000058557, febrero de 2025) operada desde 2826 State Road 13 North, Saint Johns, FL 32259 por Jackson Devane y Jeb Ellenberger.',
    },
    {
      id: 'faq-services',
      questionEn: 'What types of land clearing and demolition work do you handle?',
      questionEs: '¿Qué tipos de limpieza de terrenos y demolición realizan?',
      answerEn:
        'We handle demolition (structures & motorhomes), large-scale land clearing (up to 43+ acres), air-curtain burning, forestry mulching, pond bank clearing, rough grading, stump pulling, and crushed concrete / millings driveways.',
      answerEs:
        'Realizamos demolición (estructuras y casas rodantes), limpieza de terrenos (hasta 43+ acres), quema con cortina de aire, triturado forestal, limpieza de estanques, nivelación, extracción de tocones y entradas de concreto triturado.',
    },
    {
      id: 'faq-estimate',
      questionEn: 'How do I schedule a free on-site estimate?',
      questionEs: '¿Cómo agendo una evaluación gratuita en sitio?',
      answerEn:
        'Call or text us anytime at (904) 729-5362, email northflandservices@gmail.com, use the live booking calendar above, or chat right here with Kristen.',
      answerEs:
        'Llama o envía texto al (904) 729-5362, escribe a northflandservices@gmail.com, usa el calendario en vivo arriba o chatea con Kristen.',
    },
  ],
};

export function createStarterTemplateCms(): SiteCmsData {
  const clone = structuredClone(defaultSiteCms);
  clone.updatedAt = new Date().toISOString();
  return clone;
}

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (safeAcres >= 5) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    const fixed = density.fixedRates[lot.id];
    if (lot.pricingMode === 'fixed' && fixed && lot.acres > 0 && lot.acres < 5) {
      anchors.push({ acres: lot.acres, range: [fixed[0], fixed[1]] });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  const fiveAcreAnchor: [number, number] = [
    Math.round(density.perAcreRange[0] * 5),
    Math.round(density.perAcreRange[1] * 5),
  ];

  if (anchors.length === 0) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const first = anchors[0];
  if (safeAcres <= first.acres) {
    if (Math.abs(safeAcres - first.acres) < 0.0001) {
      return [Math.max(minFee, first.range[0]), Math.max(minFee, first.range[1])];
    }
    const ratio = safeAcres / first.acres;
    const estMin = Math.max(minFee, Math.round(first.range[0] * ratio));
    const estMax = Math.max(estMin, Math.round(first.range[1] * ratio));
    return [estMin, estMax];
  }

  const allAnchors = [...anchors, { acres: 5, range: fiveAcreAnchor }];
  for (let i = 0; i < allAnchors.length - 1; i++) {
    const lo = allAnchors[i];
    const hi = allAnchors[i + 1];
    if (safeAcres <= hi.acres + 0.0001) {
      if (Math.abs(safeAcres - hi.acres) < 0.0001) {
        return [Math.max(minFee, hi.range[0]), Math.max(minFee, hi.range[1])];
      }
      const span = hi.acres - lo.acres;
      const t = span > 0 ? (safeAcres - lo.acres) / span : 0;
      const estMin = Math.max(minFee, Math.round(lo.range[0] + (hi.range[0] - lo.range[0]) * t));
      const estMax = Math.max(estMin, Math.round(lo.range[1] + (hi.range[1] - lo.range[1]) * t));
      return [estMin, estMax];
    }
  }

  const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
  const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
  return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (!density) {
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const [rawBaseMin, rawBaseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const baseMin = Math.max(minFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = safeAcres >= 5 && pricing.bulkDiscountRate > 0;
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(minFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: false,
    isPerAcreRate: safeAcres >= 5,
    perAcreRange: density.perAcreRange,
  };
}

export function getDensityPreviewForLot(
  density: CmsDensityOption,
  lot?: CmsLotSizeOption
): { min: number; max: number; isPerAcre: boolean } {
  if (!lot || lot.pricingMode === 'perAcre') {
    return {
      min: density.perAcreRange[0],
      max: density.perAcreRange[1],
      isPerAcre: true,
    };
  }

  const fixed = density.fixedRates[lot.id];
  if (fixed) {
    return {
      min: fixed[0],
      max: fixed[1],
      isPerAcre: false,
    };
  }

  return {
    min: Math.round(density.perAcreRange[0] * lot.acres),
    max: Math.round(density.perAcreRange[1] * lot.acres),
    isPerAcre: false,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const lot =
    pricing.lotSizes.find((item) => item.id === lotSizeId) ?? pricing.lotSizes[0];
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];

  if (!lot || !density) {
    const minFee = pricing.minimumMobilizationFee || 1100;
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const isPerAcreRate = lot.pricingMode === 'perAcre';
  const fixed = density.fixedRates[lot.id];
  const rawBaseMin = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[0] * lot.acres)
    : fixed[0];
  const rawBaseMax = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[1] * lot.acres)
    : fixed[1];

  const baseMin = Math.max(pricing.minimumMobilizationFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = Boolean(lot.isBulkDiscountEligible && pricing.bulkDiscountRate > 0);
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: Boolean(lot.isFivePlus),
    isPerAcreRate,
    perAcreRange: density.perAcreRange,
  };
}
