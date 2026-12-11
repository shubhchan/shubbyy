import type { ImageMetadata } from 'astro';
import calmlyToday from '../assets/projects/calmly-today.png';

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
  highlights: string[];
  stack: string[];
  metrics?: Metric[];
  featured?: boolean;
  /** Public repositories under the portfolio owner's GitHub account. */
  repositories?: { name: string; label: string }[];
  /** The first screenshot also serves as the project thumbnail. */
  screenshots?: { image: ImageMetadata; alt: string; caption: string }[];
}

const PROFESSIONAL = 'Professional project';
const PERSONAL = 'Personal project';

export const projects: Project[] = [
  {
    slug: 'calmly',
    title: 'Calmly',
    kind: 'Mobile + PWA',
    context: PERSONAL,
    featured: true,
    tagline: 'Offline-first journaling with a block editor, guided exercises, and weekly reflections.',
    summary: [
      'Calmly brings journaling and wellbeing tools into one app. It runs on mobile and as an installable web app, with local storage so entries can be written offline.',
      'I built the journal editor, the guided exercises, and the weekly review. Entries can combine writing, recordings, sketches, and photos.'
    ],
    highlights: [
      'Block editor with voice memos, video cards, freehand sketches, and photo grids',
      'Guided box breathing and 5-4-3-2-1 sensory grounding',
      'Weekly reflections and a biometric lock on supported devices',
      'Local persistence with WatermelonDB and SQLite',
      'Installable web app with deep links'
    ],
    stack: ['React Native', 'Expo', 'TypeScript', 'WatermelonDB', 'SQLite'],
    repositories: [{ name: 'calmly', label: 'Calmly on GitHub' }],
    screenshots: [
      { image: calmlyToday, alt: 'Calmly dashboard with a guided breathing exercise and journal navigation', caption: 'Today dashboard' }
    ]
  },
  {
    slug: 'rhl-profiles',
    title: 'Enterprise CMS & Dealer Portal',
    kind: 'Web portal + CMS',
    context: PROFESSIONAL,
    featured: true,
    tagline: 'Headless CMS and public portal that removed developer bottlenecks for content teams.',
    summary: [
      'Built a React web portal backed by a custom headless CMS so non-technical editors can publish news, update page sections, and manage SEO metadata directly without waiting on engineering releases.',
      'Streamlined recruitment, customer inquiries, and a location-based dealer locator so visitors can find nearby partners in seconds.'
    ],
    highlights: [
      'Self-serve CMS for page sections, SEO metadata, and news publishing — eliminating dev handoffs',
      'Structured content templates for press releases, interviews, and video',
      'Automated careers and customer inquiry routing workflows',
      'Location-based dealer search and partner onboarding'
    ],
    stack: ['React', 'CodeIgniter 4', 'MySQL', 'Tailwind CSS', 'REST APIs']
  },
  {
    slug: 'hrms',
    title: 'HRMS Platform',
    kind: 'Web + Mobile',
    context: PROFESSIONAL,
    featured: true,
    tagline: 'Attendance, leave, and payroll in a web portal and Flutter app.',
    summary: [
      'The HR platform connects employees’ mobile check-ins to the work-hour records, shift schedules, and payroll that HR teams manage in the web portal.',
      'Employees can clock in at approved locations, request leave, and view their shifts and payslips from the Flutter app.'
    ],
    highlights: [
      'Face-recognition attendance with location checks at designated sites',
      'Work-hour tracking, payroll processing, and payslip generation',
      'Leave approvals and workflows for advances, training, and travel',
      'Shift rosters, CSV imports, and role-based reporting',
      'Flutter app for check-ins, leave requests, notices, and employee documents'
    ],
    stack: ['PHP', 'Python', 'Flutter', 'Dart']
  },
  {
    slug: 'doortodoor',
    title: 'DoorToDoor',
    kind: 'Web + Mobile',
    context: PROFESSIONAL,
    featured: true,
    tagline: 'Field billing and payment collection, with on-site printing and central reporting.',
    summary: [
      'DoorToDoor connects the office’s billing records with the work field agents do on their rounds. Agents can register customers, generate bills, and record payments from the Flutter app.',
      'The web portal tracks monthly billing, customer payment history, and collections by employee as field records sync back to the office.'
    ],
    highlights: [
      'Customer registration by zone and ward',
      'On-site bill generation and printing',
      'Multiple payment methods and synced collection records',
      'Customer receipts, payment history, and financial reports'
    ],
    stack: ['CodeIgniter 3', 'Flutter']
  },
  {
    slug: 'aitd-library',
    title: 'AITD Library',
    kind: 'Web',
    context: PROFESSIONAL,
    featured: true,
    tagline: 'Modernized a legacy library catalog while preserving existing records and barcodes.',
    metrics: [
      { value: '20,000+', label: 'books migrated' },
      { value: '70%', label: 'smaller than the legacy system' },
      { value: '4×', label: 'data loading speed vs. the legacy system' }
    ],
    summary: [
      'I modernized a library management system with records dating back to 2006. The migration moved more than 20,000 books into the new system while preserving existing author records and barcodes.',
      'I also rewrote the slow data-loading paths and retained role-based access and reporting for library staff.'
    ],
    highlights: [
      'Migration of legacy catalog data from CSV and PDF files',
      'Preservation of existing book records, author records, and barcodes',
      'Faster catalog lookups and data loading',
      'Role-based access and operational reports'
    ],
    stack: ['CodeIgniter 4.6']
  },
  {
    slug: 'ruthless-launcher',
    title: 'Ruthless Launcher',
    kind: 'Android',
    context: PERSONAL,
    featured: true,
    tagline: 'A customizable Android home screen with icon packs, gestures, and app privacy controls.',
    metrics: [{ value: '100K+', label: 'Play Store downloads' }],
    summary: [
      'I developed and maintained Ruthless Launcher, an Android home-screen replacement built on Amir Zaidi’s AOSP-based launcher work. It reached more than 100,000 downloads on Google Play.',
      'My launcher work also includes experimenting with Launcher3 variants, working on icon loading, and maintaining the app’s community translation resources.'
    ],
    highlights: [
      'Adaptive icons, third-party icon packs, and home-screen themes',
      'Gesture shortcuts and options for the dock, app drawer, and home-screen layout',
      'Hidden apps and a vault with on-device biometric authentication',
      'Launcher3 experiments and Java-based icon-loading work',
      'Android string resources maintained with community translators'
    ],
    stack: ['Android SDK', 'Java', 'AOSP Launcher3'],
    repositories: [
      { name: 'Ruthless-Translation', label: 'Ruthless translations on GitHub' },
      { name: 'Launcher3', label: 'Launcher3 fork on GitHub' },
      { name: 'iconloder', label: 'Icon loader on GitHub' }
    ]
  },
  {
    slug: 'task-expense-tracker',
    title: 'Task & Expense Tracker',
    kind: 'Mobile',
    context: PERSONAL,
    tagline: 'A Flutter prototype for recording expenses offline and reviewing spending by category.',
    summary: [
      'I built this Flutter prototype so users can log tasks and expenses with or without a connection. Hive CE stores entries locally, and the list and budget dashboard share the same app state.',
      'Edits show a pending sync state. When connectivity returns, the prototype simulates a server acknowledgment so the full sync experience can be tested against a mock API.'
    ],
    highlights: [
      'Local reads and writes for the task and expense list',
      'Pending sync indicators and a simulated sync on reconnection',
      'Category spending charts, budget totals, and undo for swipe-to-delete',
      'Handwritten data adapters and tests for offline storage, sync, and state transitions'
    ],
    stack: ['Flutter', 'Dart', 'Hive CE', 'Provider', 'Dio'],
    repositories: [{ name: 'task_vnr', label: 'Task tracker on GitHub' }]
  },
  {
    slug: 'facehr',
    title: 'FaceHR',
    kind: 'Web + Mobile',
    context: PROFESSIONAL,
    tagline: 'A field attendance app and review dashboard for daily-wage teams.',
    summary: [
      'Supervisors use the Flutter app to register daily-wage workers and submit attendance from approved work sites. The web dashboard lets reviewers check submitted evidence and export attendance reports.'
    ],
    highlights: [
      'Worker registration and enrollment in the Flutter app',
      'Face-recognition check-ins with GPS and geofence validation',
      'Image review and downloadable reports in the web dashboard'
    ],
    stack: ['Laravel 12', 'Flutter']
  },
  {
    slug: 'smart-city',
    title: 'Smart City App',
    kind: 'Mobile',
    context: PROFESSIONAL,
    tagline: 'Track public restroom conditions with geotagged photos and follow-up reports.',
    summary: [
      'The app captures site conditions at public restrooms in a four-photo report. Each photo records when and where it was taken.',
      'Officials review submissions in a dashboard and track issues through resolution.'
    ],
    highlights: [
      'Four-photo capture flow with timestamps, coordinates, and addresses',
      'Generated reports for officials reviewing submissions',
      'Issue status and resolution tracking through the dashboard'
    ],
    stack: ['Flutter']
  },
  {
    slug: 'crm-modules',
    title: 'CRM & Employee Modules',
    kind: 'Web',
    context: PROFESSIONAL,
    tagline: 'Support ticketing, WhatsApp Business integration, and employee records.',
    summary: [
      'I built modules that bring customer communications and employee administration into an internal portal. Support emails become tickets that staff can track, and the portal integrates with WhatsApp Business for customer messaging.'
    ],
    highlights: [
      'Automatic ticket creation from incoming support emails',
      'WhatsApp Business API integration',
      'Employee profile, document, and credential management'
    ],
    stack: ['Core PHP', 'WhatsApp Business API']
  },
  {
    slug: 'utsavhaat',
    title: 'UtsavHaat',
    kind: 'Web + Mobile',
    context: PROFESSIONAL,
    tagline: 'Media publishing improvements across the web platform and Flutter app.',
    summary: [
      'I maintained UtsavHaat’s web platform and Flutter app, focusing on the flows people use to upload videos and assemble photo collages. I also fixed older issues in the app and its backend integration.'
    ],
    highlights: [
      'Video and vlog uploads',
      'Image collage creation and media handling',
      'Simpler publishing flows and fixes across the app and backend'
    ],
    stack: ['Laravel 12', 'Flutter']
  },
  {
    slug: 'iconevents',
    title: 'IconEvents',
    kind: 'Web + Mobile',
    context: PROFESSIONAL,
    tagline: 'Event management and media workflows across a web portal and Flutter app.',
    summary: [
      'I extended IconEvents with new modules and updated the workflows for publishing event media. I also maintained the web and mobile features used to manage and interact with events.'
    ],
    highlights: [
      'New modules and fixes across the event platform',
      'Video, vlog, and image collage publishing',
      'Updates to event interactions in the Flutter app'
    ],
    stack: ['Laravel 12', 'Flutter']
  },
  {
    slug: 'bakery-management',
    title: 'Bakery Management',
    kind: 'Mobile + Web',
    context: PERSONAL,
    tagline: 'Inventory, orders, and billing for bakeries in one Flutter app.',
    summary: [
      'I built a bakery operations app that keeps stock, customer orders, supplier records, and payments in one place. The same Flutter codebase runs on mobile and web with Firebase as the backend.'
    ],
    highlights: [
      'Inventory and shelf tracking',
      'Order, supplier, and customer records',
      'Billing and payment workflows',
      'Shared Flutter codebase for mobile and web'
    ],
    stack: ['Flutter', 'Firebase']
  },
  {
    slug: 'invoice-generator',
    title: 'Invoice Generator',
    kind: 'Mobile',
    context: PERSONAL,
    tagline: 'A mobile tool for generating GST invoices as shareable, print-ready PDFs.',
    summary: [
      'I built a Flutter invoicing tool for small businesses. Users can select a GST rate, choose one of five invoice layouts, add company branding, and generate a PDF for sharing or on-site printing.'
    ],
    highlights: [
      'GST rates selectable from a predefined list',
      'Five invoice layouts with company watermarks',
      'PDF output for sharing and portable printing'
    ],
    stack: ['Flutter']
  },
  {
    slug: 'widget-app',
    title: 'Home Screen Widgets',
    kind: 'Mobile',
    context: PERSONAL,
    tagline: 'Customizable widgets that put app shortcuts and actions on the home screen.',
    summary: ['I built a widget app with Google- and iOS-inspired layouts. Users choose the apps and actions a widget opens and adjust its appearance to fit their home screen.'],
    highlights: ['Configurable home-screen layouts', 'User-selected app shortcuts', 'Custom tap actions'],
    stack: ['Flutter']
  }
];

export const professional = projects.filter((p) => p.context !== PERSONAL);
export const personal = projects.filter((p) => p.context === PERSONAL);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
