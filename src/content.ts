/**
 * Values still starting with this marker are treated as unset: helpers below
 * filter them out so no broken link ever renders.
 */
const TODO = 'TODO'

export const links = {
  github: 'https://github.com/malipatilabhi1',
  linkedin: 'https://www.linkedin.com/in/abhishek-patil-676393187',
  /** Plain address (no "mailto:"). */
  email: 'abhishekpatil12128@gmail.com',
  /** File in public/. Prefix with "TODO: " to hide every resume link. */
  resume: '/Abhishek_Patil_Resume.pdf',
} as const

export type LinkKey = keyof typeof links

export function isPlaceholder(value: string) {
  return value.trim().startsWith(TODO)
}

/** The configured value for a link, or null while it is still a TODO placeholder. */
export function getLink(key: LinkKey): string | null {
  const value = links[key]
  return isPlaceholder(value) ? null : value
}

export type SocialLink = {
  key: 'github' | 'linkedin' | 'email'
  label: string
  href: string
  external: boolean
}

/** Social links ready to render (href resolved, placeholders removed). */
export function getSocialLinks(): SocialLink[] {
  const email = getLink('email')
  const candidates: (SocialLink | null)[] = [
    toExternal('github', 'GitHub'),
    toExternal('linkedin', 'LinkedIn'),
    email ? { key: 'email', label: `Email ${email}`, href: `mailto:${email}`, external: false } : null,
  ]
  return candidates.filter((item): item is SocialLink => item !== null)
}

function toExternal(key: 'github' | 'linkedin', label: string): SocialLink | null {
  const href = getLink(key)
  return href ? { key, label, href, external: true } : null
}

export const site = {
  /** Public address, no trailing slash. Used for canonical links, social previews, sitemap.xml and robots.txt. */
  url: 'https://abhishekpatil-tau.vercel.app',
  tagline: 'Full stack engineer building fast, accessible interfaces and the services behind them.',
  credit: 'Built with React, TypeScript & Three.js',
} as const

export const notFound = {
  title: 'Page not found',
  message: "This page wandered off. Let's get you back on track.",
} as const

/** "YYYY-MM", e.g. "2021-08". */
export type YearMonth = `${number}-${number}`

/** Single source of truth for the profile card and the hero role line. */
export const profile = {
  fullName: 'Abhishek Patil',
  role: 'Full Stack Engineer',
  location: 'Bengaluru, India',
  /** IANA zone, usable with Intl.DateTimeFormat for a live local-time display. */
  timeZone: 'Asia/Kolkata',
  careerStart: '2021-08' satisfies YearMonth,
  /** Publish only a notice period confirmed for public display. */
  noticePeriod: 'two months',
  /** `short` labels keep the profile.ts card narrow (no line over ~32 characters). */
  stack: [
    { name: 'React', short: 'React' },
    { name: 'TypeScript', short: 'TS' },
    { name: 'Node.js', short: 'Node' },
  ],
  available: true,
} as const

function parseYearMonth(value: YearMonth) {
  const [year = 0, month = 1] = value.split('-').map(Number)
  return { year, month }
}

/** Whole years since profile.careerStart, so copy like "5+ years" stays current on its own. */
export function yearsOfExperience(now: Date = new Date()): number {
  const { year, month } = parseYearMonth(profile.careerStart)
  const months = (now.getFullYear() - year) * 12 + (now.getMonth() + 1 - month)
  return Math.max(0, Math.floor(months / 12))
}

/** e.g. "5+ years". */
export function experienceLabel(now?: Date): string {
  return `${yearsOfExperience(now)}+ years`
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const

function formatYearMonth(value: YearMonth): string {
  const { year, month } = parseYearMonth(value)
  return `${MONTHS[month - 1] ?? ''} ${year}`.trim()
}

/** "Aug 2021 – Jul 2025", or "Aug 2025 – Present" when end is null. */
export function formatPeriod(start: YearMonth, end: YearMonth | null): string {
  return `${formatYearMonth(start)} – ${end ? formatYearMonth(end) : 'Present'}`
}

export type Experience = {
  company: string
  role: string
  focus: string
  location: string
  start: YearMonth
  /** null while this is the current role. */
  end: YearMonth | null
  highlights: readonly string[]
  tech: readonly string[]
}

/** Newest first. */
export const experience: readonly Experience[] = [
  {
    company: 'Finonyx Software Solutions',
    role: 'Staff Developer',
    focus: 'Full Stack Development',
    location: 'Bengaluru',
    start: '2025-08',
    end: null,
    highlights: [
      'Build the QuantumBus frontend, including permission-based navigation and maker-checker administration.',
      'Deliver cross-border payments and reconciliation features, from interface and API changes through database work.',
      'Support client teams onsite through UAT, defect fixes and production rollout. Trace API and messaging failures through logs and database queries, then verify the fixes.',
      'Package and deploy banking applications on Linux, using pull requests and release tags to track changes.',
      'Delivered UI changes across 8+ in-house products, including the AMS redesign, and built 6+ proofs of concept for new products and demos.',
      'Mentor junior frontend developers on reusable components, TypeScript and Git workflows.',
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'Redux Toolkit', 'Oracle', 'Material UI', 'IBM MQ', 'Docker', 'NGINX'],
  },
  {
    company: 'JK Tech',
    role: 'Associate Consultant',
    focus: 'Frontend Development',
    location: 'Bengaluru',
    start: '2021-08',
    end: '2025-07',
    highlights: [
      'Built enterprise interfaces in React and Angular with TypeScript, Material UI and Angular Material.',
      'Created reusable components, dynamic forms, routing, search and pagination.',
      'Managed state and data flow with React Hooks, Context API, Angular services and RxJS.',
      'Integrated REST APIs and WebSocket updates alongside backend teams.',
      'Delivered features for a knowledge-graph platform and a recruitment application.',
    ],
    tech: ['React', 'Angular', 'TypeScript', 'RxJS', 'Material UI', 'REST APIs', 'MySQL'],
  },
]

export type ProjectKind = 'Professional' | 'Personal'
export type ProjectCategory = 'Banking' | 'Enterprise' | 'Personal'

export type ProjectLinks = {
  live?: string
  code?: string
}

export type Project = {
  slug: string
  title: string
  subtitle: string
  /** Employer or client; omitted for personal projects. */
  org?: string
  kind: ProjectKind
  /** Used by the Work page filters. */
  category: ProjectCategory
  /** One sentence. */
  summary: string
  /** Problem or context for the case study. */
  overview?: string
  /** When I worked on it; shown on the case study via formatPeriod(). end is null while ongoing. */
  period: { start: YearMonth; end: YearMonth | null }
  /** Letter on the generated project artwork; defaults to the title's first letter. */
  monogram?: string
  /** Artwork motif; defaults to the category's (see ProjectVisual.tsx). */
  motif?: 'gateway'
  contributions: readonly { title: string; text: string }[]
  inProgress?: string
  outcome?: { title: string; text: string }
  workflow?: { title: string; steps: readonly string[] }
  tech: readonly string[]
  featured: boolean
  /** Client work under NDA: no screenshots, code or live links. */
  confidential: boolean
  /** The employer's own product rather than client work. */
  inHouse?: boolean
  links: ProjectLinks
}

export const mtmxChapters = [
  {
    id: 'conversion',
    title: 'Conversion workflows',
    explanation: 'A cross-border payment message may need to move between SWIFT MT and ISO 20022 MX / CBPR+ as it is processed.',
    contribution: 'I enhanced MT/MX and CBPR+ conversion and processing workflows across regional configurations.',
    flow: ['SWIFT MT', 'ISO 20022 MX / CBPR+'],
    flowDescription: 'Conversion links the SWIFT MT and ISO 20022 MX / CBPR+ message formats.',
  },
  {
    id: 'mapping',
    title: 'Mapping and validation',
    explanation: 'Moving between formats requires matching individual message fields and checking that the XML conforms to its schema.',
    contribution: 'I worked on payment-message field mapping and XML schema validation.',
    flow: ['Message fields', 'Field mapping', 'XML schema validation'],
    flowDescription: 'Message fields connect to field mapping and XML schema validation.',
  },
  {
    id: 'returns',
    title: 'Return-reference linking',
    explanation: 'A return message needs a way to point back to the payment it refers to.',
    contribution: 'I linked the return message back to the original payment reference so the return could be traced to the payment it refers to.',
    flow: ['Return message', 'Original payment reference'],
    flowDescription: 'A return message points back to the original payment reference.',
  },
] as const

export const projects: readonly Project[] = [
  {
    slug: 'quantumbus',
    title: 'QuantumBus',
    subtitle: 'Banking API management & monitoring',
    org: 'Finonyx',
    kind: 'Professional',
    category: 'Banking',
    summary: 'I built permission-based navigation and approval workflows for user and role administration in a banking API portal.',
    overview: "QuantumBus is Finonyx's in-house middleware for connecting applications such as digital banking to bank services. I build the portal frontend, including the administration tools that control who can access each workspace and approve changes.",
    period: { start: '2025-09', end: null },
    monogram: 'Q',
    motif: 'gateway',
    contributions: [
      { title: 'Navigation and route guards', text: 'I used permissions to decide which navigation items to display and added route guards for direct navigation. The guards separate the IT administration workspace from the application workspace.' },
      { title: 'Maker-checker review', text: 'I built user and role management with review states. The frontend blocks self-approval and limits actions based on record ownership.' },
      { title: 'API User records and history', text: 'I integrated the frontend with the API User services, mapped backend statuses to the UI and displayed backend record versions. The UI refreshes records before sensitive actions and keeps the draft if creation fails, so users can try again without re-entering their work.' },
    ],
    workflow: { title: 'Conceptual maker-checker flow', steps: ['Maker submits change', 'Eligible checker reviews', 'Checker can approve'] },
    inProgress: 'I’m building transaction monitoring views to trace API requests and show where they failed, alongside configuration screens for requests-per-minute limits.',
    tech: ['React', 'TypeScript', 'Redux Toolkit', 'Material UI', 'React Router', 'Axios', 'Vite'],
    featured: true,
    confidential: true,
    inHouse: true,
    links: {},
  },
  {
    slug: 'kuber',
    title: 'Kuber',
    subtitle: 'Banking messaging platform',
    org: 'Finonyx',
    kind: 'Professional',
    category: 'Banking',
    summary: 'I built a report that helps bank operations teams compare reported message totals with actual processing counts.',
    overview: 'Bank operations teams use Kuber to manage messages and approvals. During reconciliation, they need to check whether reported message totals match the messages the system actually processed.',
    period: { start: '2025-12', end: null },
    contributions: [
      { title: 'Reconciliation reporting', text: 'I built the report that compares reported message counts with actual counts derived from recorded inward and outward processing events.' },
      { title: 'Messaging and approvals', text: 'I implemented GHUB messaging workflows and built frontend and API changes for BIC mapping, maker-checker approvals and 2FA/OTP.' },
    ],
    workflow: { title: 'Conceptual reconciliation flow', steps: ['Record inward and outward events', 'Count processed messages', 'Compare actual and reported counts'] },
    outcome: { title: 'How operations uses it', text: 'The comparison gives operations teams a way to check whether totals match and spot discrepancies to investigate.' },
    tech: ['React', 'TypeScript', 'Node.js', 'Oracle', 'Material UI'],
    featured: true,
    confidential: true,
    links: {},
  },
  {
    slug: 'jiva',
    title: 'JIVA',
    subtitle: 'Knowledge graph application',
    org: 'JK Tech',
    kind: 'Professional',
    category: 'Enterprise',
    summary: 'I built searchable data tables and file tools for exploring a knowledge graph, with live updates over WebSockets.',
    overview: 'JIVA is a knowledge-graph application at JK Tech for exploring structured and unstructured data. Users needed a way to find and browse records and work with files from the interface.',
    period: { start: '2021-08', end: '2025-07' },
    contributions: [
      { title: 'Search and pagination', text: 'I built the data tables, search and pagination. Users could narrow the results with a search and page through the matching records in the table.' },
      { title: 'Files and live updates', text: 'I built file upload and download interactions, integrated REST APIs and WebSocket updates, and developed responsive Next.js interfaces.' },
    ],
    tech: ['React', 'Angular', 'Next.js', 'TypeScript', 'WebSockets'],
    featured: true,
    confidential: true,
    links: {},
  },
  {
    slug: 'mtmx',
    title: 'MTMX',
    subtitle: 'SWIFT MT/MX & CBPR+ messaging',
    org: 'Finonyx',
    kind: 'Professional',
    category: 'Banking',
    summary: 'I worked on SWIFT message mapping and validation, and linked cross-border payment returns to their original references.',
    overview: 'Cross-border payment messages move between SWIFT MT and ISO 20022 MX / CBPR+ formats. MTMX handles conversion and processing across regional configurations.',
    period: { start: '2025-09', end: null },
    contributions: [],
    outcome: {
      title: 'Release and support',
      text: 'I spent 2.5 months onsite supporting UAT, fixes and go-live for the Phase 1 production release. I delivered Phase 2 development and release and continue to support the product in production.',
    },
    tech: ['Node.js', 'Oracle', 'IBM MQ', 'XML Schema'],
    featured: true,
    confidential: true,
    links: {},
  },
  {
    slug: 'recruitment',
    title: 'Recruitment Platform',
    subtitle: 'Hiring workflow application',
    org: 'JK Tech',
    kind: 'Professional',
    category: 'Enterprise',
    summary: 'I built Angular modules and validated forms for job postings, candidate screening, profiles and interviews.',
    overview: 'JK Tech’s recruitment application covers hiring from job posting through interview. Each stage needed an interface for its own tasks and data entry.',
    period: { start: '2021-08', end: '2025-07' },
    contributions: [
      { title: 'Hiring modules', text: 'I built Angular modules for job postings, candidate screening, candidate profiles and interviews.' },
      { title: 'Dynamic forms and validation', text: 'I built dynamic forms for the hiring modules, added input validation and integrated the application with Node.js services and MySQL data operations.' },
    ],
    tech: ['Angular', 'TypeScript', 'RxJS', 'Node.js', 'MySQL'],
    featured: false,
    confidential: true,
    links: {},
  },
  {
    slug: 'portfolio',
    title: 'This Portfolio',
    subtitle: '3D, motion-rich personal site',
    kind: 'Personal',
    category: 'Personal',
    summary: 'A personal site with a deferred 3D hero, two themes and dedicated project routes.',
    overview: 'I designed and built this site with AI-assisted tooling to share my work and experience. The introduction and project links are independent of the decorative 3D hero.',
    period: { start: '2026-11', end: null },
    monogram: 'P',
    contributions: [
      { title: 'Deferred scene and fallback', text: 'The hero starts with a static monogram. On wider screens, an in-view scene loads on interaction or after the page settles, then renders on demand. The monogram stays in place on phones and if WebGL cannot render.' },
      { title: 'Themes and reduced motion', text: 'A script sets the stored or system theme before the app renders. With reduced motion enabled, the hero uses the static graphic and skips scrolling reveals and decorative animations.' },
      { title: 'Routing and sharing', text: 'Routes load their page code when needed. The build generates route-specific HTML metadata for sharing, while React handles navigation between pages.' },
      { title: 'Portfolio assistant', text: 'The browser handles common questions and links readers to case studies, experience details and the CV. When enabled, a serverless function answers open-ended questions with AI using public portfolio and CV facts.' },
    ],
    tech: ['React', 'TypeScript', 'Three.js', 'Motion', 'Vite'],
    featured: false,
    confidential: false,
    links: { code: 'https://github.com/malipatilabhi1/abhishek-patil-portfolio' },
  },
]

/** A project's links with TODO placeholders removed (same rule as getLink). */
export function getProjectLinks(project: Project): ProjectLinks {
  const resolved: ProjectLinks = {}
  if (project.links.live && !isPlaceholder(project.links.live)) resolved.live = project.links.live
  if (project.links.code && !isPlaceholder(project.links.code)) resolved.code = project.links.code
  return resolved
}

export type SkillGroup = {
  name: string
  items: readonly string[]
}

export const skills: readonly SkillGroup[] = [
  { name: 'Languages', items: ['JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'SQL'] },
  { name: 'Frontend', items: ['React', 'Angular', 'Next.js', 'Material UI', 'Angular Material', 'Redux Toolkit', 'React Router', 'Axios', 'RxJS'] },
  { name: 'Backend & data', items: ['Node.js', 'Express', 'REST APIs', 'WebSockets', 'Oracle', 'MySQL'] },
  { name: 'Banking & messaging', items: ['IBM MQ', 'SWIFT MT/MX', 'CBPR+', 'GHUB'] },
  { name: 'Delivery & tools', items: ['Docker', 'NGINX', 'PM2', 'Linux', 'Git', 'Bitbucket', 'Postman'] },
]

export type Education = {
  degree: string
  school: string
  start: number
  end: number
}

export const education: Education = {
  degree: 'B.E. in Computer Science',
  school: 'Sir M. Visvesvaraya College of Engineering, Raichur',
  start: 2016,
  end: 2020,
}

export type Recognition = {
  title: string
  org: string
  year: number
}

export const recognition: readonly Recognition[] = [
  { title: 'Q2 Spot Award', org: 'Finonyx', year: 2026 },
]

export const spokenLanguages: readonly string[] = ['English', 'Hindi', 'Kannada', 'Telugu']

// Defined after `profile`: the Experience intro calls experienceLabel(), which reads it.
export const chapters = [
  {
    path: '/work',
    title: 'Work',
    eyebrow: 'Selected work',
    intro: `${experienceLabel()} building enterprise and banking software. Client projects are described without code or data; this portfolio is open to explore.`,
  },
  {
    path: '/about',
    title: 'About',
    eyebrow: 'About me',
    intro: 'Full stack engineer in Bengaluru. I like building interfaces people enjoy using, and making sure the systems behind them hold up.',
  },
  {
    path: '/experience',
    title: 'Experience',
    eyebrow: 'Experience',
    intro: `${experienceLabel()} building and supporting enterprise web applications, from React interfaces to Node.js services, Oracle and IBM MQ.`,
  },
  { path: '/contact', title: 'Contact', eyebrow: 'Get in touch', intro: 'Have a role, a project or a question? I usually reply within a day.' },
] as const

export type AboutPhoto = {
  /** Path under public/, e.g. "/abhishek.webp". */
  src: string
  /** Intrinsic size, so the browser reserves space and nothing shifts. */
  width: number
  height: number
  alt: string
}

export type AboutService = {
  icon: 'frontend' | 'backend' | 'delivery'
  title: string
  text: string
}

export const about = {
  /** Set to null to show the monogram card instead. */
  photo: {
    src: '/abhishek.webp',
    width: 880,
    height: 1173,
    alt: 'Portrait of Abhishek Patil in a navy blazer and white shirt',
  } as AboutPhoto | null,
  story: [
    'I started in frontend development at JK Tech, where I built interfaces for exploring knowledge-graph data and managing hiring workflows.',
    'At Finonyx I began working across the stack on banking products. During the first MTMX release, I worked onsite with the client through user acceptance testing, fixes and go-live.',
    'I like making complex workflows easier to use and leaving code the next developer can follow. I mentor junior developers on reusable frontend components and Git workflows.',
  ],
  languagesLabel: 'Languages I speak',
  services: [
    { icon: 'frontend', title: 'Frontend', text: 'React, Angular and TypeScript interfaces with reusable components, forms and data-heavy views.' },
    { icon: 'backend', title: 'Backend & data', text: 'Node.js and Express services, REST APIs and Oracle/MySQL behind them.' },
    { icon: 'delivery', title: 'Delivery', text: 'Docker, NGINX and PM2 on Linux, UAT with clients, and production troubleshooting.' },
  ] satisfies AboutService[],
  toolboxTitle: 'Toolbox',
  learningTitle: 'Currently learning',
  // Edit this list as your focus changes; the page renders whatever is here.
  learning: [
    '3D on the web with React Three Fiber',
    'Motion design and micro-interactions',
    'Web performance and Core Web Vitals',
  ],
  cta: {
    title: "Let's build something",
    text: "Have a product that needs a fast, accessible interface and solid services behind it? Let's talk.",
  },
} as const

export const contact = {
  /**
   * A form backend URL (e.g. Formspree) that accepts a JSON POST. While null, submitting
   * opens the visitor's email app with the message pre-filled (mailto: to links.email).
   */
  formEndpoint: null as string | null,
  formTitle: 'Send a message',
  subjects: ['Job opportunity', 'Freelance project', 'Just saying hi'],
  messageMin: 20,
  messageMax: 2000,
  labels: {
    name: 'Name',
    email: 'Email',
    subject: 'Subject',
    message: 'Message',
    submit: 'Send message',
    submitMailto: 'Open in email app',
    sending: 'Sending…',
  },
  errors: {
    name: 'Please enter your name.',
    email: 'Please enter a valid email address, like name@example.com.',
    message: 'Your message needs at least 20 characters.',
  },
  mailtoNote: 'This form prepares a draft in your email app. You’ll send the message from there.',
  status: {
    mailto: 'Opening a draft in your email app. Send the message from there.',
    sent: 'Message sent. Thank you!',
    failed: "Something went wrong and your message wasn't sent.",
  },
  success: {
    title: 'Thanks, your message is on its way.',
    text: "Thanks for reaching out. I'll get back to you within a day.",
    again: 'Send another',
  },
  fallbackLead: 'You can also email me directly at',
  emailTitle: 'Email me directly',
  copy: { idle: 'Copy email', done: 'Copied!', announce: 'Email address copied to clipboard.', selected: 'Email address selected. Press Ctrl+C to copy.' },
  socialTitle: 'Elsewhere',
  timeTitle: 'Local time',
  /** IST working hours: [start, end) in 24h. */
  workingHours: { start: 9, end: 19 },
  timeStatus: {
    working: "Working hours, I'll reply soon",
    outside: "Outside working hours, I'll reply tomorrow",
  },
  availableText: 'Available for work',
  resumeLabel: 'Download Resume',
} as const

export type HeadlineWord = { text: string; highlight?: boolean }

export const home = {
  name: 'Abhishek',
  greeting: "Hi, I'm Abhishek Patil",
  role: `${profile.role} · ${profile.location}`,
  headline: [
    [{ text: 'Banking' }, { text: 'software', highlight: true }],
    [{ text: 'from' }, { text: 'UI' }, { text: 'to' }, { text: 'production.', highlight: true }],
  ] satisfies HeadlineWord[][],
  description:
    'At Finonyx, I build React and TypeScript interfaces and Node.js services for banking teams working on API administration, payments and reconciliation.',
} as const

/** Copy for the sections below the hero on Home. Titles render `title` then `highlight` in the accent gradient. */
export const homeSections = {
  stats: {
    label: 'At a glance',
  },
  about: {
    eyebrow: 'About me',
    title: 'Software that',
    highlight: 'holds up.',
    text: 'I started in frontend development and now work across the stack on banking products, from building interfaces to supporting releases with client teams.',
    more: 'More about me',
  },
  services: {
    eyebrow: 'What I do',
    title: 'From interface',
    highlight: 'to infrastructure.',
  },
  work: {
    eyebrow: 'Selected work',
    title: 'Featured',
    highlight: 'projects.',
    all: 'View all work',
  },
  journey: {
    eyebrow: 'Journey',
    title: 'Where I have',
    highlight: 'been.',
    education: 'Education',
    all: 'Full experience',
  },
  contact: {
    eyebrow: 'Get in touch',
    title: "Let's build something",
    highlight: 'great together.',
    text: "Have a role, a project or a question? I usually reply within a day.",
    primary: 'Get in touch',
  },
  resume: 'Download CV',
} as const
