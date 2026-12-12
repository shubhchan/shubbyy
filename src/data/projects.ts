import type { ImageMetadata } from 'astro';

export interface Metric {
  value: string;
  label: string;
}

export interface Project {
  slug: string;
  title: string;
  /** Platform, e.g. "Web + Mobile". */
  kind: string;
  /** Where the work was done: employer or "Personal". */
  context: string;
  tagline: string;
  summary: string[];
  highlights?: string[];
  stack?: string[];
  metrics?: Metric[];
  featured?: boolean;
  /** The first screenshot also serves as the project thumbnail. */
  screenshots?: { image: ImageMetadata; alt: string; caption: string }[];
}

const PROFESSIONAL = 'Professional project';
const PERSONAL = 'Personal project';

export const projects: Project[] = [
  {
    slug: 'legal-practice-platform',
    title: 'Legal Practice Platform',
    kind: 'Legal SaaS',
    context: PROFESSIONAL,
    tagline: 'Multi-tenant case, hearing, and document workspace for law firms.',
    summary: ['Multi-tenant workspace unifying client records, matters, hearings, tasks, and documents per firm.'],
    highlights: [
      'Client, matter, and hearing tracking',
      'Task and document workflows',
      'Firm-level permissions and audit logs',
    ],
    stack: ['React', 'FastAPI', 'Python', 'PostgreSQL'],
  },
  {
    slug: 'hospital-quality-platform',
    title: 'Hospital Quality & Compliance',
    kind: 'Healthcare SaaS',
    context: PROFESSIONAL,
    tagline: 'Audit, document control, and compliance tracking for hospitals.',
    summary: ['Multi-tenant compliance platform helping hospital quality teams run audits, document approvals, and follow-ups.'],
    highlights: [
      'Audit workflows and reporting',
      'Controlled document authoring and approvals',
      'Platform, reseller, and hospital admin tiers',
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'Python', 'PostgreSQL'],
  },
  {
    slug: 'sports-academy-crm',
    title: 'Sports Academy CRM',
    kind: 'SaaS CRM + Mobile',
    context: PROFESSIONAL,
    tagline: 'Multi-branch CRM and companion app for sports academies.',
    summary: ['Multi-tenant web CRM and mobile app covering enquiries, admissions, attendance, and billing across branches.'],
    highlights: [
      'Enquiries, admissions, and memberships',
      'Branch, program, and attendance tracking',
      'Invoicing, payments, and financial reports',
    ],
    stack: ['PHP', 'CodeIgniter'],
  },
  {
    slug: 'whatsapp-crm',
    title: 'WhatsApp CRM & AI Automation',
    kind: 'SaaS CRM',
    context: PROFESSIONAL,
    tagline: 'WhatsApp chatbot and AI auto-responder built into a SaaS CRM.',
    summary: ['Automated customer messaging on WhatsApp with chatbot flows and AI-generated replies inside the CRM.'],
    highlights: ['WhatsApp conversation chatbot', 'CRM-integrated AI auto-replies'],
    stack: ['WhatsApp', 'AI automation'],
  },
  {
    slug: 'offline-journaling-app',
    title: 'Calmly',
    kind: 'Mobile + PWA',
    context: PERSONAL,
    featured: true,
    tagline: 'Offline-first journal with a block editor and guided breathing.',
    summary: ['Mobile and installable web journal built for local-first writing, audio notes, sketches, and weekly reflections.'],
    highlights: [
      'Block editor with voice memos, sketches, and photos',
      'Box breathing and 5-4-3-2-1 grounding exercises',
      'Biometric lock and weekly reviews',
      'Offline storage with WatermelonDB and SQLite',
    ],
    stack: ['React Native', 'Expo', 'TypeScript', 'WatermelonDB', 'SQLite'],
  },
  {
    slug: 'enterprise-content-portal',
    title: 'Enterprise CMS & Dealer Portal',
    kind: 'Web + CMS',
    context: PROFESSIONAL,
    featured: true,
    tagline: 'React portal and headless CMS with dealer search.',
    summary: ['React web portal on a custom headless CMS letting editors publish news, manage SEO, and route inquiries directly.'],
    highlights: [
      'Page section, news, and SEO controls',
      'Careers and inquiry routing',
      'Location-based dealer finder',
    ],
    stack: ['React', 'CodeIgniter 4', 'MySQL', 'Tailwind CSS'],
  },
  {
    slug: 'hrms',
    title: 'HRMS & Employee App',
    kind: 'SaaS HRMS + Mobile',
    context: PROFESSIONAL,
    featured: true,
    tagline: 'Shift scheduling, attendance, and payroll for field teams.',
    summary: ['Human resources management system for construction and hospital teams, with a Flutter employee app that connects mobile check-ins to shift rosters, hours, and payroll.'],
    highlights: [
      'Face-recognition and GPS attendance',
      'Payroll processing and payslips',
      'Dynamic shift rosters and leave approvals',
      'Flutter employee self-service app',
    ],
    stack: ['PHP', 'CodeIgniter 4.6', 'Python', 'Flutter', 'Dart'],
  },
  {
    slug: 'field-billing-platform',
    title: 'Field Billing & Collections',
    kind: 'Web + Mobile',
    context: PROFESSIONAL,
    featured: true,
    tagline: 'On-site billing, printing, and collection sync for field agents.',
    summary: ['Connects office billing with a Flutter field app for customer registration, on-site bill printing, and payment sync.'],
    highlights: [
      'Zone and ward customer registration',
      'On-site bill generation and printing',
      'Synced collections and payment reports',
    ],
    stack: ['CodeIgniter 3', 'Flutter'],
  },
  {
    slug: 'library-management-system',
    title: 'Library Management System',
    kind: 'Web',
    context: PROFESSIONAL,
    featured: true,
    tagline: 'Legacy library catalog migration preserving 20,000+ records.',
    metrics: [
      { value: '20,000+', label: 'books migrated' },
      { value: '70%', label: 'smaller codebase' },
      { value: '4×', label: 'faster data loads' },
    ],
    summary: ['Modernized a catalog dating back to 2006, migrating 20,000+ books and barcodes while speeding up lookups.'],
    highlights: [
      'CSV and PDF catalog migration',
      'Preserved book, author, and barcode records',
      'Role-based access and staff reports',
    ],
    stack: ['CodeIgniter 4.6'],
  },
  {
    slug: 'android-home-screen-launcher',
    title: 'Ruthless Launcher',
    kind: 'Android',
    context: PERSONAL,
    featured: true,
    tagline: 'Customizable Android launcher with gestures, icon packs, and app vault.',
    metrics: [{ value: '100K+', label: 'Play Store downloads' }],
    summary: ['AOSP Launcher3-based Android home screen with theming, gestures, privacy tools, and community translations.'],
    highlights: [
      'Adaptive icons, icon packs, and themes',
      'Custom gestures, dock, and drawer layouts',
      'Hidden apps with biometric vault',
      'Community-maintained translations',
    ],
    stack: ['Android SDK', 'Java', 'AOSP Launcher3'],
  },
  {
    slug: 'task-expense-tracker',
    title: 'Task & Expense Tracker',
    kind: 'Mobile',
    context: PERSONAL,
    tagline: 'Offline-first Flutter tracker for tasks and category budgets.',
    summary: ['Offline-capable Flutter app backed by Hive CE with pending sync states, budget charts, and swipe-to-undo.'],
    highlights: [
      'Local-first storage with Hive CE',
      'Pending sync indicators and reconnection flow',
      'Category spending charts and undo delete',
    ],
    stack: ['Flutter', 'Dart', 'Hive CE', 'Provider'],
  },
  {
    slug: 'field-attendance-platform',
    title: 'Field Attendance Platform',
    kind: 'Web + Mobile',
    context: PROFESSIONAL,
    tagline: 'Geofenced face-recognition attendance for daily-wage teams.',
    summary: ['Flutter supervisor app for worker enrollment and site check-ins, paired with a web review and export dashboard.'],
    highlights: [
      'Mobile worker registration',
      'Face-recognition and geofenced check-ins',
      'Evidence review and report exports',
    ],
    stack: ['Laravel 12', 'Flutter'],
  },
  {
    slug: 'smart-city',
    title: 'Municipal Inspection App',
    kind: 'Mobile',
    context: PROFESSIONAL,
    tagline: 'Geotagged photo inspections and issue tracking.',
    summary: ['Four-photo inspection workflow capturing timestamps and coordinates, synced to an official resolution dashboard.'],
    highlights: [
      'Timestamped, geotagged photo capture',
      'Automated inspection reports',
      'Issue status tracking',
    ],
    stack: ['Flutter'],
  },
  {
    slug: 'crm-modules',
    title: 'Support & Employee Portal',
    kind: 'Web',
    context: PROFESSIONAL,
    tagline: 'Email ticketing, WhatsApp messaging, and staff records.',
    summary: ['Internal portal modules turning support emails into tickets alongside WhatsApp Business and employee records.'],
    highlights: [
      'Email-to-ticket automation',
      'WhatsApp Business API integration',
      'Employee document management',
    ],
    stack: ['PHP', 'WhatsApp Business API'],
  },
  {
    slug: 'outdoor-media-inspection',
    title: 'Outdoor Media Management & Inspection',
    kind: 'Management software + mobile app',
    context: PROFESSIONAL,
    tagline: 'Multi-city condition monitoring for digital and printed outdoor displays.',
    summary: ['Built management software and a companion app for field teams to inspect digital and printed banners across multiple cities.'],
    highlights: [
      'Location-restricted inspections with task assignment, notifications, and verification',
      'Inspection photos watermarked with the capture location',
      'Offline submission queue for unreliable connectivity',
      'Reports and PowerPoint presentations formatted to individual media agency standards',
    ],
  },
  {
    slug: 'media-publishing-platform',
    title: 'Media Publishing Platform',
    kind: 'Web + Mobile',
    context: PROFESSIONAL,
    tagline: 'Video uploads and photo collages across web and Flutter.',
    summary: ['Maintained web and Flutter publishing flows for video uploads, photo collages, and backend fixes.'],
    highlights: ['Video and vlog uploads', 'Photo collage builder', 'App and backend fixes'],
    stack: ['Laravel 12', 'Flutter'],
  },
  {
    slug: 'event-operations-platform',
    title: 'Event Operations Platform',
    kind: 'Web + Mobile',
    context: PROFESSIONAL,
    tagline: 'Event modules and media publishing on web and Flutter.',
    summary: ['Built new platform modules and updated event media workflows across the web portal and Flutter app.'],
    highlights: ['Event management modules', 'Video and collage publishing', 'Flutter event interactions'],
    stack: ['Laravel 12', 'Flutter'],
  },
  {
    slug: 'bakery-management',
    title: 'Bakery Management',
    kind: 'Mobile + Web',
    context: PERSONAL,
    tagline: 'Inventory, orders, and billing for bakeries.',
    summary: ['Cross-platform Flutter and Firebase app tracking bakery stock, orders, suppliers, and payments.'],
    highlights: [
      'Inventory and shelf tracking',
      'Order, supplier, and customer records',
      'Billing and payments on mobile and web',
    ],
    stack: ['Flutter', 'Firebase'],
  },
  {
    slug: 'invoice-generator',
    title: 'Invoice Generator',
    kind: 'Mobile',
    context: PERSONAL,
    tagline: 'Print-ready GST PDF invoices on mobile.',
    summary: ['Flutter app for generating branded GST invoices in five layouts for sharing or portable printing.'],
    highlights: ['Predefined GST rates', 'Five branded invoice layouts', 'Shareable, print-ready PDFs'],
    stack: ['Flutter'],
  },
  {
    slug: 'widget-app',
    title: 'iSearch Widget',
    kind: 'Android',
    context: PERSONAL,
    tagline: 'Customizable Android home-screen shortcut widgets.',
    summary: ['Android widget app with configurable layouts, custom app shortcuts, and tap actions.'],
    highlights: ['Google and iOS-inspired layouts', 'Custom app shortcuts', 'Configurable tap actions'],
    stack: ['Android SDK', 'Java'],
  },
];

const PERSONAL_ORDER = [
  'android-home-screen-launcher',
  'offline-journaling-app',
  'widget-app',
  'task-expense-tracker',
  'bakery-management',
  'invoice-generator',
];

export const professional = projects.filter((p) => p.context !== PERSONAL);
export const personal = projects
  .filter((p) => p.context === PERSONAL)
  .sort((a, b) => {
    const ai = PERSONAL_ORDER.indexOf(a.slug);
    const bi = PERSONAL_ORDER.indexOf(b.slug);
    return (ai === -1 ? Number.MAX_SAFE_INTEGER : ai) - (bi === -1 ? Number.MAX_SAFE_INTEGER : bi);
  });

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
