export type BadgeTone = 'indigo' | 'blue' | 'lavender' | 'mint' | 'amber' | 'rose' | 'cyan';

export type SkillIconKey =
  | 'code'
  | 'smartphone'
  | 'sparkles'
  | 'terminal'
  | 'bot'
  | 'shield'
  | 'globe'
  | 'layers'
  | 'cloud'
  | 'cpu'
  | 'mail'
  | 'folder'
  | 'briefcase'
  | 'barChart'
  | 'compass'
  | 'wrench'
  | 'database'
  | 'zap';

export type SocialPlatform =
  | 'YouTube'
  | 'Instagram'
  | 'Telegram'
  | 'WhatsApp'
  | 'X'
  | 'LinkedIn'
  | 'GitHub';

export interface PortfolioMetric {
  value: string;
  label: string;
}

export interface PortfolioSkill {
  icon: SkillIconKey;
  tone: BadgeTone;
  title: string;
  description: string;
  stack: string;
}

export interface ProjectCategory {
  id: string;
  label: string;
}

export interface PortfolioProject {
  id: string;
  monogram: string;
  image?: string;
  category: string;
  categoryLabel: string;
  title: string;
  summary: string;
  details: string;
  stack: string[];
  tone: BadgeTone;
  featured?: boolean;
  link?: string;
  linkLabel?: string;
}

export interface JourneyMilestone {
  phase: string;
  title: string;
  description: string;
}

export interface EducationItem {
  title: string;
  institution: string;
  note?: string;
}

export interface ServiceItem {
  icon: SkillIconKey;
  tone: BadgeTone;
  title: string;
  description: string;
}

export interface CoreValue {
  number: string;
  title: string;
  description: string;
}

export interface SocialLink {
  platform: SocialPlatform;
  subtitle: string;
  url?: string;
}

export interface BansifySpotlight {
  headline: string;
  highlight: string;
  description: string;
  focusAreas: string[];
  ctaLabel: string;
  ctaUrl: string;
  showBrowserIcon?: boolean;
}

export interface Person {
  slug: string;
  handle: string;
  name: string;
  firstName: string;
  lastName: string;
  initials: string;
  role: string;
  shortRole: string;
  tone: BadgeTone;
  location: string;
  availability: string;
  focusSummary: string;
  taglineRoles: string[];
  heroBio: string;
  overviewTeaser: string;
  cardFocusLine: string;
  metrics: PortfolioMetric[];
  portraits?: {
    hero: string;
    about: string;
    outdoors?: string;
    heroAlt: string;
    aboutAlt: string;
    outdoorsAlt?: string;
  };
  bansifySpotlight: BansifySpotlight;
  aboutHeading: string;
  aboutSubtitle: string;
  aboutParagraphs: string[];
  traits: string[];
  skillsHeading: string;
  skillsSubtitle: string;
  skills: PortfolioSkill[];
  projectCategories: ProjectCategory[];
  projects: PortfolioProject[];
  journeySubtitle: string;
  journey: JourneyMilestone[];
  educationSubtitle: string;
  education: EducationItem[];
  servicesSubtitle: string;
  services: ServiceItem[];
  technologies: string[];
  valuesSubtitle: string;
  values: CoreValue[];
  lifestyleHeading: string;
  lifestyleHighlight: string;
  lifestyleCaption: string;
  socials: SocialLink[];
  inquiryOptions: string[];
  contactEmail?: string;
}

export const BANSIFY_LOGO = '/assets/aistudio/bansify-200x200_25efa895.png';
export const BANSIFY_BROWSER_ICON = '/assets/aistudio/icon_e0438ea1.png';

export const SITE = {
  name: 'Bansify',
  title: 'Bansify - Leadership & Builders',
  tagline: 'Consumer Cloud Software & Dual-Engine Browser',
  description:
    'Meet the six builders shaping Bansify - creators of Bansify Browser, Account, Mail, Drive, Notes, and AI.',
  url: 'https://leadership.bansify.com',
  orgUrl: 'https://www.bansify.com',
  githubUrl: 'https://github.com/Bansify',
  footerNote:
    'Bansify builds connected consumer cloud software - Bansify Browser, Account, Mail, Drive, Notes, and AI.',
};

export interface BrowserFeature {
  icon: SkillIconKey;
  tone: BadgeTone;
  title: string;
  description: string;
}

export const BANSIFY_BROWSER = {
  name: 'Bansify Browser',
  subtitle: 'Built 99% by Founder & CTO Pawan Kumar Meena',
  headline: 'One workspace. Two engines. Your entire cloud built in.',
  description:
    'Bansify Browser reimagines the modern web browser as a complete personal cloud hub - combining a dual-engine Firefox & Chrome core with native extensions, developer tools, cloud sync, file management, notes, custom email, Drive storage, and unified account controls.',
  icon: BANSIFY_BROWSER_ICON,
  builderSlug: 'founder',
  builderName: 'Pawan Kumar Meena',
  features: [
    {
      icon: 'globe',
      tone: 'indigo',
      title: 'Dual-Engine Core (Firefox & Chrome)',
      description:
        'Switch seamlessly between Gecko and Chromium rendering engines per tab for maximum web compatibility and speed.',
    },
    {
      icon: 'layers',
      tone: 'blue',
      title: 'Extensions & Add-ons',
      description:
        'Install and manage browser extensions for productivity, ad control, privacy, and custom workflows.',
    },
    {
      icon: 'terminal',
      tone: 'lavender',
      title: 'Built-in Developer Tools',
      description:
        'Inspect DOM trees, debug scripts, monitor network traffic, and profile rendering directly inside the browser.',
    },
    {
      icon: 'cloud',
      tone: 'cyan',
      title: 'Real-Time Cloud Sync',
      description:
        'Keep tabs, bookmarks, workspaces, extensions, and preferences synchronized seamlessly across devices.',
    },
    {
      icon: 'folder',
      tone: 'amber',
      title: 'Inbuilt File Manager',
      description:
        'Browse, preview, organize, and move local downloads and cloud files without leaving your browser window.',
    },
    {
      icon: 'wrench',
      tone: 'mint',
      title: 'Inbuilt Notes Workspace',
      description:
        'Capture quick thoughts, research clippings, and structured markdown notes synced straight to your Bansify profile.',
    },
    {
      icon: 'mail',
      tone: 'rose',
      title: 'Custom Email & Native Inbox',
      description:
        'Claim your custom @bansify.com address and read, organize, and reply to mail right from the integrated inbox.',
    },
    {
      icon: 'database',
      tone: 'blue',
      title: 'Bansify Drive + Free Storage Offer',
      description:
        'Store documents, backups, and media in built-in Bansify Drive with a generous free starter storage tier.',
    },
    {
      icon: 'shield',
      tone: 'mint',
      title: 'Unified Accounts Management',
      description:
        'Manage sign-in sessions, devices, recovery security, and cross-app identity from one central Bansify Account hub.',
    },
  ] as BrowserFeature[],
};

export const BANSIFY_SUITE = [
  {
    name: 'Bansify Browser',
    summary: 'Dual-engine Firefox & Chrome workspace with extensions, DevTools, and native cloud tools.',
    icon: 'globe' as SkillIconKey,
    tone: 'indigo' as BadgeTone,
  },
  {
    name: 'Bansify Account',
    summary: 'Unified sign-in, security checkup, device controls, and profile identity across every app.',
    icon: 'shield' as SkillIconKey,
    tone: 'blue' as BadgeTone,
  },
  {
    name: 'Bansify Mail',
    summary: 'Custom email addresses, fast thread inbox, smart filters, and clean composing built for daily clarity.',
    icon: 'mail' as SkillIconKey,
    tone: 'rose' as BadgeTone,
  },
  {
    name: 'Bansify Drive & Notes',
    summary: 'Free cloud storage offer, inbuilt file manager, and instant notes synced everywhere you sign in.',
    icon: 'cloud' as SkillIconKey,
    tone: 'mint' as BadgeTone,
  },
];

export const PEOPLE: Person[] = [
  {
    slug: 'founder',
    handle: 'PAWAN.MEENA',
    name: 'Pawan Kumar Meena',
    firstName: 'Pawan',
    lastName: 'Kumar Meena',
    initials: 'PM',
    role: 'Founder & CTO',
    shortRole: 'Founder & CTO',
    tone: 'indigo',
    location: 'India',
    availability: 'Leading product architecture & Bansify Browser',
    focusSummary: 'Bansify Browser · Dual Engine · Cloud Suite · Architecture',
    taglineRoles: [
      'Founder & CTO.',
      'Browser Architect.',
      'Systems Engineer.',
      'Full-Stack Creator.',
      'Product Designer.',
    ],
    heroBio:
      'Founder and Chief Technology Officer of Bansify. I architected and built 99% of Bansify Browser - uniting dual Firefox & Chrome engines with extensions, DevTools, cloud sync, file manager, notes, custom email, Drive, and unified account management.',
    overviewTeaser:
      'Lead creator of Bansify Browser (99% engineered by Pawan) and chief architect across Bansify Account, Mail, Drive, and AI.',
    cardFocusLine: 'Bansify Browser · Dual Engine · Cloud Sync · Architecture',
    metrics: [
      { value: '99%', label: 'Bansify Browser engineered' },
      { value: '2', label: 'Web engines (Firefox & Chrome)' },
      { value: '9+', label: 'Inbuilt cloud workspace modules' },
    ],
    portraits: {
      hero: '/assets/aistudio/IMG_20261211_171806_107_6a69d166.jpg',
      about: '/assets/aistudio/IMG_20261211_171806_107_6a69d166.jpg',
      heroAlt: 'Pawan Kumar Meena - Founder and CTO of Bansify',
      aboutAlt: 'Pawan Kumar Meena portrait',
    },
    bansifySpotlight: {
      headline: 'Creator of Bansify Browser.',
      highlight: 'Architecting the Bansify cloud.',
      description:
        'As Founder & CTO at Bansify, Pawan drives the technical vision and builds core consumer software from the ground up - led by Bansify Browser, a unified dual-engine browser with cloud sync, file manager, notes, custom email inbox, Drive storage, and account management.',
      focusAreas: ['Founder & CTO', '99% Bansify Browser', 'Dual-Engine Systems', 'Cloud Suite'],
      ctaLabel: 'Visit Bansify.com',
      ctaUrl: 'https://www.bansify.com',
      showBrowserIcon: true,
    },
    aboutHeading: 'Building an entire cloud inside one browser',
    aboutSubtitle:
      'Focused on ambitious consumer software where speed, deep engineering, and everyday utility come together.',
    aboutParagraphs: [
      "I'm Pawan Kumar Meena, Founder and CTO of Bansify. My core obsession is building fast, cohesive consumer cloud software that replaces fragmented tools with one calm, powerful workspace.",
      'My flagship creation is Bansify Browser - engineered 99% end-to-end with a dual-engine architecture combining Firefox and Chrome compatibility, full extension support, developer tools, real-time cloud sync, an inbuilt file manager, native notes, a custom email inbox, Bansify Drive with free storage, and centralized account controls.',
      'Beyond the browser runtime, I design the shared visual language and core platform foundations powering Bansify Account, Bansify Mail, Bansify Drive, and Bansify AI so every product feels unmistakably unified.',
    ],
    traits: [
      'Browser architect',
      '99% hands-on builder',
      'Systems thinker',
      'Design-driven engineer',
      'Cloud innovator',
    ],
    skillsHeading: 'Engineering & architecture',
    skillsSubtitle:
      'Deep technical foundations across browser runtimes, cloud platforms, interface systems, and developer tooling.',
    skills: [
      {
        icon: 'globe',
        tone: 'indigo',
        title: 'Dual-Engine Browser Engineering',
        description:
          'Integrating Gecko (Firefox) and Chromium (Chrome) rendering workflows, tab isolation, extensions, and native developer tools.',
        stack: 'Firefox Engine · Chromium · Extensions · DevTools · Tab Sandboxing',
      },
      {
        icon: 'cloud',
        tone: 'blue',
        title: 'Cloud Sync & Storage Systems',
        description:
          'Designing seamless cross-device workspace sync, inbuilt file management, and Bansify Drive storage infrastructure.',
        stack: 'Cloud Sync · File Manager · Object Storage · Realtime State',
      },
      {
        icon: 'mail',
        tone: 'rose',
        title: 'Identity & Custom Mail Platforms',
        description:
          'Building unified Bansify Account authentication, session controls, and native custom-domain email inbox experiences.',
        stack: 'SSO · Account Security · Mail Inbox · Custom Addresses',
      },
      {
        icon: 'layers',
        tone: 'mint',
        title: 'Material 3 Expressive UI Systems',
        description:
          'Crafting cohesive dark and light design languages with responsive navigation shells, tactile geometry, and high readability.',
        stack: 'TypeScript · React · CSS Architecture · Design Tokens',
      },
      {
        icon: 'terminal',
        tone: 'lavender',
        title: 'Developer Experience & Tooling',
        description:
          'Shipping fast build pipelines, built-in browser DevTools, diagnostics, and reliable developer ergonomics.',
        stack: 'DevTools · Vite · Node.js · Performance Profiling',
      },
      {
        icon: 'sparkles',
        tone: 'amber',
        title: 'Applied AI & Productivity Tools',
        description:
          'Connecting Bansify AI directly with inbuilt Notes, Mail, and browsing workflows for practical everyday assistance.',
        stack: 'AI Workflows · Smart Notes · Context Assistants',
      },
    ],
    projectCategories: [
      { id: 'all', label: 'All projects' },
      { id: 'browser', label: 'Bansify Browser' },
      { id: 'cloud', label: 'Cloud suite' },
      { id: 'platform', label: 'Platform & UI' },
    ],
    projects: [
      {
        id: 'bansify-browser',
        monogram: 'BB',
        image: BANSIFY_BROWSER_ICON,
        category: 'browser',
        categoryLabel: 'Flagship · 99% Built by Pawan',
        title: 'Bansify Browser',
        summary:
          'Next-generation dual-engine browser (Firefox & Chrome) with extensions, DevTools, cloud sync, file manager, notes, custom email inbox, Drive storage, and accounts.',
        details:
          'Engineered 99% by Pawan Kumar Meena, Bansify Browser unifies browsing and personal cloud productivity in one application. Users can leverage dual Firefox & Chrome engines, run extensions, inspect pages with built-in Developer Tools, sync workspaces to the cloud, organize files with the inbuilt File Manager, take instant Notes, manage custom @bansify.com Email inboxes, store data on Bansify Drive with a free storage offer, and control everything through unified Accounts Management.',
        stack: ['Dual Engine', 'Firefox + Chrome', 'Extensions', 'DevTools', 'Cloud Sync'],
        tone: 'indigo',
        featured: true,
        link: 'https://www.bansify.com',
        linkLabel: 'Explore Bansify',
      },
      {
        id: 'browser-file-notes',
        monogram: 'FN',
        category: 'browser',
        categoryLabel: 'Inbuilt Workspace',
        title: 'Inbuilt File Manager & Notes',
        summary:
          'Native file explorer and fast markdown notes integrated directly inside Bansify Browser with automatic cloud sync.',
        details:
          'Eliminates context switching by letting users browse downloads, manage cloud Drive folders, preview documents, and capture synced research notes side-by-side with live web tabs.',
        stack: ['File Manager', 'Notes', 'Cloud Sync', 'Drive Integration'],
        tone: 'amber',
      },
      {
        id: 'bansify-mail',
        monogram: 'BM',
        category: 'cloud',
        categoryLabel: 'Communication',
        title: 'Bansify Mail & Custom Inbox',
        summary:
          'Integrated email client with custom @bansify.com addresses, fast inbox triage, and native browser notifications.',
        details:
          'Built to work both standalone and natively embedded inside Bansify Browser - giving every user a clean custom email address, organized folders, and instant search.',
        stack: ['Custom Email', 'Inbox UI', 'Cloud Mail', 'Realtime Sync'],
        tone: 'rose',
      },
      {
        id: 'bansify-drive',
        monogram: 'BD',
        category: 'cloud',
        categoryLabel: 'Cloud Storage',
        title: 'Bansify Drive (Free Storage Offer)',
        summary:
          'Personal cloud storage built into the Bansify ecosystem with a generous free starter offer and instant browser access.',
        details:
          'Connects seamlessly to the Bansify Browser File Manager so uploads, shared folders, backups, and media stay accessible anywhere with transparent storage quotas.',
        stack: ['Cloud Drive', 'Free Tier', 'File Sync', 'Storage Controls'],
        tone: 'cyan',
      },
      {
        id: 'bansify-account',
        monogram: 'BA',
        category: 'platform',
        categoryLabel: 'Identity Hub',
        title: 'Bansify Account Management',
        summary:
          'Centralized identity, security checkup, active device management, and profile controls across all Bansify products.',
        details:
          'One unified sign-in and account dashboard connecting Bansify Browser, Mail, Drive, Notes, and AI with modern security checkups and clean privacy settings.',
        stack: ['Identity', 'Security Checkup', 'Device Sync', 'Material 3 UI'],
        tone: 'blue',
      },
      {
        id: 'bansify-design-system',
        monogram: 'DS',
        category: 'platform',
        categoryLabel: 'Design System',
        title: 'Bansify Expressive UI System',
        summary:
          'Shared dark and light component language powering Account, Mail, Browser, and Leadership experiences.',
        details:
          'Combines calm dark slate surfaces, crisp light-mode counterparts, scalloped pastel geometry, pill navigation, and accessible typography across the entire Bansify suite.',
        stack: ['Design Tokens', 'Dark & Light', 'React', 'Accessibility'],
        tone: 'mint',
      },
    ],
    journeySubtitle: 'From early browser experiments to founding and architecting the Bansify cloud ecosystem.',
    journey: [
      {
        phase: 'Vision',
        title: 'Imagining a unified personal cloud',
        description:
          'Started with a simple question: why are browsing, email, files, notes, and accounts scattered across ten disconnected apps?',
      },
      {
        phase: 'Core R&D',
        title: 'Dual-engine browser exploration',
        description:
          'Prototyped combining Firefox and Chrome engine capabilities alongside extension workflows and developer tooling.',
      },
      {
        phase: 'Flagship Build',
        title: 'Engineering 99% of Bansify Browser',
        description:
          'Built Bansify Browser end-to-end with cloud sync, inbuilt file manager, notes, custom email inbox, Drive storage, and account management.',
      },
      {
        phase: 'Founding Bansify',
        title: 'Assembling the founding leadership team',
        description:
          'Brought together dedicated co-founders and founding engineers to scale Bansify Browser, Account, Mail, Drive, and AI.',
      },
      {
        phase: 'Today',
        title: 'Shipping the next wave of Bansify',
        description:
          'Refining performance, expanding free Drive storage experiences, and unifying every Bansify app under one expressive design system.',
      },
    ],
    educationSubtitle: 'Self-driven systems engineering paired with formal technical foundations (demo profile data).',
    education: [
      {
        title: 'Computer Systems & Software Engineering',
        institution: 'Independent Systems Research & Formal Studies',
        note: 'Browser Engines & Cloud Architecture',
      },
      {
        title: 'Web Platform & Full-Stack Architecture',
        institution: 'Hands-on Production Engineering',
        note: 'TypeScript · React · Distributed Systems',
      },
      {
        title: 'Human-Computer Interface & Design Systems',
        institution: 'Bansify Product Craft',
        note: 'Material 3 Expressive & Accessibility',
      },
      {
        title: 'Security & Cloud Infrastructure',
        institution: 'Continuous Applied Learning',
        note: 'Identity · Sync · Storage',
      },
    ],
    servicesSubtitle: 'Core focus areas across product architecture, browser engineering, and Bansify ecosystem leadership.',
    services: [
      {
        icon: 'globe',
        tone: 'indigo',
        title: 'Browser Architecture',
        description: 'Dual-engine runtime design, extension ecosystems, and integrated DevTools.',
      },
      {
        icon: 'cloud',
        tone: 'blue',
        title: 'Cloud Sync & Drive',
        description: 'Fast cross-device sync, file managers, and scalable consumer cloud storage.',
      },
      {
        icon: 'mail',
        tone: 'rose',
        title: 'Mail & Identity Suites',
        description: 'Custom email platforms and unified single sign-on account dashboards.',
      },
      {
        icon: 'layers',
        tone: 'mint',
        title: 'Product Design Systems',
        description: 'Cohesive multi-app UI libraries crafted for dark and light modes.',
      },
    ],
    technologies: [
      'TypeScript',
      'React',
      'Gecko / Firefox',
      'Chromium',
      'WebExtensions',
      'DevTools',
      'Node.js',
      'Cloud Sync',
      'REST APIs',
      'Mail Protocols',
      'Drive Storage',
      'CSS Architecture',
      'Vite',
      'Linux',
      'Git',
    ],
    valuesSubtitle: 'The engineering principles behind Bansify Browser and every product we ship.',
    values: [
      {
        number: '01',
        title: 'Unify',
        description:
          'Bring browsing, mail, files, notes, and identity together into one calm, cohesive workspace.',
      },
      {
        number: '02',
        title: 'Craft',
        description:
          'Sweat performance, visual clarity, and thoughtful details until the software feels effortless.',
      },
      {
        number: '03',
        title: 'Ship',
        description:
          'Turn ambitious ideas into real, working software people can open and use every day.',
      },
    ],
    lifestyleHeading: 'Great software should feel like',
    lifestyleHighlight: 'a quiet superpower.',
    lifestyleCaption:
      'Building consumer cloud tools from first principles - fast, unified, and designed for real people.',
    socials: [
      { platform: 'GitHub', subtitle: 'Bansify open-source & engineering', url: 'https://github.com/Bansify' },
      { platform: 'X', subtitle: 'Product & browser updates' },
      { platform: 'LinkedIn', subtitle: 'Founder profile & partnerships' },
      { platform: 'YouTube', subtitle: 'Bansify Browser demos & previews' },
    ],
    inquiryOptions: [
      'Bansify Browser feedback',
      'Technical partnership',
      'Product collaboration',
      'Engineering inquiry',
      'General message',
    ],
    contactEmail: 'founder@bansify.com',
  },
  {
    slug: 'cofounder',
    handle: 'VISHNU.MEENA',
    name: 'Vishnu Meena',
    firstName: 'Vishnu',
    lastName: 'Meena',
    initials: 'VM',
    role: 'Co-founder & COO',
    shortRole: 'Co-founder & COO',
    tone: 'mint',
    location: 'India',
    availability: 'Operations, product coordination & partnerships',
    focusSummary: 'Operations · Finance · Product Delivery · Partnerships',
    taglineRoles: [
      'Co-founder & COO.',
      'Operations Strategist.',
      'Product Coordinator.',
      'Ecosystem Builder.',
    ],
    heroBio:
      'Co-founder and Chief Operating Officer at Bansify. I turn ambitious product roadmaps into smooth day-to-day execution - aligning operations, finance, release planning, and partner coordination across the Bansify suite.',
    overviewTeaser:
      'Co-founder steering operations, release execution, vendor relationships, and day-to-day clarity across Bansify.',
    cardFocusLine: 'Operations · Finance · Product Coordination · Delivery',
    metrics: [
      { value: '6', label: 'Core team roles aligned' },
      { value: '100%', label: 'Operational focus on shipping' },
      { value: '4+', label: 'Active Bansify product lines' },
    ],
    portraits: {
      hero: '/assets/aistudio/IMG_20261211_171724_347_cc22abab.jpg',
      about: '/assets/aistudio/IMG_20261211_171724_347_cc22abab.jpg',
      heroAlt: 'Vishnu Meena - Co-founder and COO of Bansify',
      aboutAlt: 'Vishnu Meena portrait',
    },
    bansifySpotlight: {
      headline: 'Aligning the team.',
      highlight: 'Scaling the execution.',
      description:
        'As Co-founder & COO at Bansify, Vishnu ensures every product milestone - from Bansify Browser launches to Drive storage tiers and Mail onboarding - moves forward with operational discipline and financial clarity.',
      focusAreas: ['Co-founder & COO', 'Operations & Finance', 'Release Coordination'],
      ctaLabel: 'Explore Bansify.com',
      ctaUrl: 'https://www.bansify.com',
    },
    aboutHeading: 'Keeping momentum steady behind the scenes',
    aboutSubtitle:
      'Focused on operational excellence, team velocity, and turning early-stage vision into repeatable execution.',
    aboutParagraphs: [
      "I'm Vishnu Meena, Co-founder and COO of Bansify. Great software only reaches people when engineering creativity is matched by dependable operations, clear priorities, and strong coordination.",
      'I work closely with our founders and engineering team to plan product milestones, manage company accounts and operational vendors, refine onboarding workflows, and remove bottlenecks so builders stay focused on shipping.',
      'My approach is practical and structured: build lightweight operating systems that scale with Bansify as our user community grows across Browser, Account, Mail, and Drive.',
    ],
    traits: [
      'Execution focused',
      'Operational clarity',
      'Team connector',
      'Resource steward',
      'Structured planner',
    ],
    skillsHeading: 'Operations & leadership',
    skillsSubtitle:
      'Core strengths across startup operations, product roadmapping, financial planning, and partner coordination.',
    skills: [
      {
        icon: 'briefcase',
        tone: 'mint',
        title: 'Company Operations & Governance',
        description:
          'Building lean, transparent workflows for team rhythm, milestone tracking, and company administration.',
        stack: 'Operations · Sprint Cadence · Documentation · Governance',
      },
      {
        icon: 'barChart',
        tone: 'amber',
        title: 'Financial Planning & Resource Allocation',
        description:
          'Managing budgets, cloud infrastructure spend, vendor accounts, and sustainable growth runway.',
        stack: 'Budgeting · Vendor Ops · Cloud Cost Control · Reporting',
      },
      {
        icon: 'compass',
        tone: 'blue',
        title: 'Product Delivery & Release Coordination',
        description:
          'Coordinating engineering, QA, and launch timelines across Bansify Browser and cloud services.',
        stack: 'Roadmaps · Launch Checklists · Cross-Team Sync',
      },
      {
        icon: 'shield',
        tone: 'lavender',
        title: 'Vendor & Partner Management',
        description:
          'Establishing reliable relationships with infrastructure providers, domain partners, and service platforms.',
        stack: 'Partnerships · Procurement · SLA Oversight',
      },
      {
        icon: 'layers',
        tone: 'cyan',
        title: 'User Onboarding & Support Systems',
        description:
          'Designing clear feedback channels and responsive support playbooks for early adopters.',
        stack: 'User Feedback · Support Workflows · Quality Loops',
      },
      {
        icon: 'zap',
        tone: 'rose',
        title: 'Process Automation',
        description:
          'Replacing manual overhead with clean dashboards, automated trackers, and structured handoffs.',
        stack: 'Workflow Automation · Metrics · Internal Ops',
      },
    ],
    projectCategories: [
      { id: 'all', label: 'All initiatives' },
      { id: 'ops', label: 'Operations' },
      { id: 'launch', label: 'Launches' },
      { id: 'growth', label: 'Ecosystem' },
    ],
    projects: [
      {
        id: 'bansify-launch-ops',
        monogram: 'LO',
        category: 'launch',
        categoryLabel: 'Release Program',
        title: 'Bansify Browser Launch Playbook',
        summary:
          'End-to-end launch coordination covering beta rollouts, user feedback loops, and release readiness.',
        details:
          'Coordinates milestone checkpoints, tester onboarding, documentation readiness, and post-launch issue triage so every Bansify Browser update ships smoothly.',
        stack: ['Release Ops', 'Beta Programs', 'User Feedback'],
        tone: 'mint',
        featured: true,
      },
      {
        id: 'cloud-ops-hub',
        monogram: 'CO',
        category: 'ops',
        categoryLabel: 'Internal Systems',
        title: 'Startup Operating Cadence',
        summary:
          'Lightweight weekly planning, responsibility mapping, and milestone tracking tailored for a fast 6-person team.',
        details:
          'Keeps founders and founding engineers aligned on priorities without bureaucratic meetings, giving clear visibility into every active product track.',
        stack: ['Team Rhythm', 'Milestone Tracking', 'Documentation'],
        tone: 'blue',
      },
      {
        id: 'drive-storage-ops',
        monogram: 'DS',
        category: 'growth',
        categoryLabel: 'Cloud Economics',
        title: 'Free Drive Storage Tier Operations',
        summary:
          'Structuring sustainable cloud infrastructure and storage economics behind Bansify Drive free offers.',
        details:
          'Balances generous free cloud storage for new Bansify users with smart capacity planning and reliable storage vendor partnerships.',
        stack: ['Cloud Economics', 'Storage Tiers', 'Vendor Ops'],
        tone: 'amber',
      },
      {
        id: 'support-desk',
        monogram: 'SD',
        category: 'ops',
        categoryLabel: 'Customer Success',
        title: 'Early Adopter Feedback Loop',
        summary:
          'Structured channel turning community bug reports and feature requests into actionable engineering tasks.',
        details:
          'Captures real user stories from Bansify Account, Mail, and Browser users so the team prioritizes improvements with the highest everyday impact.',
        stack: ['Community', 'Triage', 'Product Loops'],
        tone: 'lavender',
      },
    ],
    journeySubtitle: 'Building operational rigor alongside the founding story of Bansify (demo timeline).',
    journey: [
      {
        phase: 'Foundation',
        title: 'Co-founding Bansify',
        description:
          'Partnered at day zero to build a consumer cloud company centered on practical, everyday software.',
      },
      {
        phase: 'Systems',
        title: 'Establishing team & vendor operations',
        description:
          'Put clean operating rhythms, accounts, and delivery workflows in place for the founding team.',
      },
      {
        phase: 'Coordination',
        title: 'Scaling across Browser, Mail & Drive',
        description:
          'Aligned multi-product release planning as Bansify expanded from identity into a full browser and cloud suite.',
      },
      {
        phase: 'Today',
        title: 'Driving sustainable execution',
        description:
          'Leading day-to-day operations, partner readiness, and team velocity for Bansify’s next milestones.',
      },
    ],
    educationSubtitle: 'Business operations and management background (demo profile data).',
    education: [
      {
        title: 'Business Operations & Management',
        institution: 'Higher Studies & Startup Practice',
        note: 'Operations & Finance',
      },
      {
        title: 'Product Delivery & Agile Coordination',
        institution: 'Applied Startup Leadership',
        note: 'Roadmaps & Execution',
      },
    ],
    servicesSubtitle: 'Key areas of operational leadership and external collaboration.',
    services: [
      {
        icon: 'briefcase',
        tone: 'mint',
        title: 'Startup Operations',
        description: 'Lean workflows, team coordination, and reliable daily execution systems.',
      },
      {
        icon: 'barChart',
        tone: 'amber',
        title: 'Financial & Vendor Ops',
        description: 'Budget clarity, infrastructure planning, and partner onboarding.',
      },
      {
        icon: 'compass',
        tone: 'blue',
        title: 'Release Management',
        description: 'Coordinating launch readiness across web, desktop, and mobile apps.',
      },
      {
        icon: 'layers',
        tone: 'cyan',
        title: 'Partner Relations',
        description: 'Building dependable ecosystems with service and distribution partners.',
      },
    ],
    technologies: [
      'Operations Systems',
      'Notion',
      'Linear',
      'GitHub Projects',
      'Analytics',
      'Financial Modeling',
      'Cloud Budgeting',
      'Release Ops',
      'Documentation',
      'CRM Workflows',
    ],
    valuesSubtitle: 'How operations empower great engineering at Bansify.',
    values: [
      {
        number: '01',
        title: 'Clarity',
        description: 'Make priorities, ownership, and next steps unmistakable for everyone on the team.',
      },
      {
        number: '02',
        title: 'Reliability',
        description: 'Follow through on commitments to teammates, partners, and every user.',
      },
      {
        number: '03',
        title: 'Momentum',
        description: 'Keep friction low so great product ideas reach real people quickly.',
      },
    ],
    lifestyleHeading: 'Strong execution turns bold ideas into',
    lifestyleHighlight: 'lasting products.',
    lifestyleCaption:
      'Focused on steady habits, clear teamwork, and building a company people can depend on.',
    socials: [
      { platform: 'LinkedIn', subtitle: 'Operations & co-founder profile' },
      { platform: 'X', subtitle: 'Startup & team updates' },
      { platform: 'GitHub', subtitle: 'Bansify organization', url: 'https://github.com/Bansify' },
      { platform: 'Telegram', subtitle: 'Community & partner updates' },
    ],
    inquiryOptions: [
      'Business operations inquiry',
      'Partnership discussion',
      'Vendor & supplier contact',
      'Press or company info',
    ],
    contactEmail: 'ops@bansify.com',
  },
  {
    slug: 'ceo',
    handle: 'KRISHNA.NAMDEV',
    name: 'Krishna Namdev',
    firstName: 'Krishna',
    lastName: 'Namdev',
    initials: 'KN',
    role: 'CEO & Founding Engineer',
    shortRole: 'CEO & Founding Eng',
    tone: 'blue',
    location: 'India',
    availability: 'Company leadership, partnerships & systems engineering',
    focusSummary: 'Strategy · Cloud Backend · Security · Partnerships',
    taglineRoles: [
      'Chief Executive Officer.',
      'Founding Engineer.',
      'Backend Architect.',
      'Platform Strategist.',
    ],
    heroBio:
      'CEO and Founding Engineer at Bansify. I combine executive direction with hands-on systems engineering - representing Bansify externally while building reliable cloud backend services, security foundations, and store-ready platform infrastructure.',
    overviewTeaser:
      'CEO & Founding Engineer bridging company strategy, store & legal presence, and resilient cloud backend engineering.',
    cardFocusLine: 'Executive Strategy · Cloud Backend · Security · Store Identity',
    metrics: [
      { value: '24/7', label: 'Focus on platform reliability' },
      { value: '6', label: 'Builders united under one mission' },
      { value: '100%', label: 'Engineer-led company leadership' },
    ],
    bansifySpotlight: {
      headline: 'Leading the mission.',
      highlight: 'Engineering the backbone.',
      description:
        'As CEO & Founding Engineer at Bansify, Krishna leads strategic direction, publisher and legal compliance, external partnerships, and core backend engineering across Bansify Account, Mail, Drive, and AI.',
      focusAreas: ['CEO', 'Founding Engineer', 'Cloud Infrastructure', 'Partnerships'],
      ctaLabel: 'Explore Bansify.com',
      ctaUrl: 'https://www.bansify.com',
    },
    aboutHeading: 'An engineer-CEO built for the earliest stage',
    aboutSubtitle:
      'Combining executive accountability with real backend engineering and security-first thinking.',
    aboutParagraphs: [
      "I'm Krishna Namdev, CEO and Founding Engineer at Bansify. At a young consumer software company, leadership means both representing the company clearly to the outside world and writing dependable production code alongside the team.",
      'On the strategic side, I steward Bansify’s long-term vision, app store & publisher verification, legal readiness, and external partnerships. On the engineering side, I focus on scalable APIs, authentication security, database reliability, and cloud backend services.',
      'My goal is to make Bansify a trusted household name for consumer cloud software - built with honesty, speed, and deep technical craftsmanship.',
    ],
    traits: [
      'Engineer-CEO',
      'Systems thinker',
      'Security minded',
      'Long-term strategist',
      'Hands-on leader',
    ],
    skillsHeading: 'Leadership & backend engineering',
    skillsSubtitle:
      'Bridging executive company building with reliable server-side architecture and cloud security.',
    skills: [
      {
        icon: 'shield',
        tone: 'blue',
        title: 'Executive Strategy & Governance',
        description:
          'Guiding company direction, publisher compliance, store identity, and high-trust external partnerships.',
        stack: 'Strategy · Compliance · Store Identity · Partnerships',
      },
      {
        icon: 'database',
        tone: 'indigo',
        title: 'Backend & API Architecture',
        description:
          'Designing low-latency APIs, data models, and fault-tolerant services for consumer cloud apps.',
        stack: 'Node.js · TypeScript · PostgreSQL · REST APIs',
      },
      {
        icon: 'cloud',
        tone: 'cyan',
        title: 'Cloud Infrastructure & Reliability',
        description:
          'Deploying resilient cloud environments, uptime monitoring, and secure traffic routing.',
        stack: 'Cloud Infra · Edge Routing · Scaling · Observability',
      },
      {
        icon: 'cpu',
        tone: 'lavender',
        title: 'Authentication & Data Privacy',
        description:
          'Hardening sign-in flows, encrypted sessions, and privacy-respecting user account storage.',
        stack: 'OAuth · JWT · Encryption · Access Control',
      },
      {
        icon: 'briefcase',
        tone: 'mint',
        title: 'Ecosystem & Investor Readiness',
        description:
          'Communicating Bansify’s product roadmap clearly to partners, early backers, and developer communities.',
        stack: 'Product Narrative · Partnerships · Ecosystem Growth',
      },
      {
        icon: 'code',
        tone: 'amber',
        title: 'Full-Stack Shipping',
        description:
          'Jumping directly into web apps, tooling, and critical bug fixes whenever the product needs momentum.',
        stack: 'React · TypeScript · CI/CD · Code Reviews',
      },
    ],
    projectCategories: [
      { id: 'all', label: 'All work' },
      { id: 'infra', label: 'Infrastructure' },
      { id: 'platform', label: 'Company & Platform' },
      { id: 'security', label: 'Security' },
    ],
    projects: [
      {
        id: 'bansify-cloud-core',
        monogram: 'CC',
        category: 'infra',
        categoryLabel: 'Cloud Backend',
        title: 'Bansify Cloud API Core',
        summary:
          'Unified backend gateway connecting Bansify Account, Mail, Drive, and Browser cloud sync endpoints.',
        details:
          'Provides consistent authentication, rate protection, and reliable data routing across Bansify’s consumer cloud services with low latency and clean observability.',
        stack: ['Node.js', 'TypeScript', 'API Gateway', 'Cloud'],
        tone: 'blue',
        featured: true,
      },
      {
        id: 'publisher-identity',
        monogram: 'PI',
        category: 'platform',
        categoryLabel: 'Trust & Stores',
        title: 'Bansify Store & Trust Framework',
        summary:
          'Establishing verified publisher identity, privacy standards, and transparent policies across app platforms.',
        details:
          'Ensures Bansify apps meet modern platform guidelines, transparent user privacy expectations, and verified organization standards from day one.',
        stack: ['Publisher Trust', 'Privacy', 'App Stores'],
        tone: 'mint',
      },
      {
        id: 'session-shield',
        monogram: 'SS',
        category: 'security',
        categoryLabel: 'Account Security',
        title: 'Multi-Device Session Security',
        summary:
          'Token lifecycle, device activity tracking, and recovery guardrails for Bansify Account users.',
        details:
          'Protects user accounts across web and Bansify Browser sessions with clear device listings, instant sign-out controls, and hardened authentication flows.',
        stack: ['Auth Security', 'Device Logs', 'Zero Trust'],
        tone: 'indigo',
      },
      {
        id: 'partner-portal',
        monogram: 'PP',
        category: 'platform',
        categoryLabel: 'Partnerships',
        title: 'Bansify Ecosystem Strategy',
        summary:
          'Long-term product positioning uniting Browser, Account, Mail, Drive, and AI into one cohesive suite.',
        details:
          'Aligns product roadmap priorities with clear consumer value so users immediately feel the benefit of an integrated Bansify account.',
        stack: ['Strategy', 'Roadmap', 'Consumer Cloud'],
        tone: 'amber',
      },
    ],
    journeySubtitle: 'From writing backend code to leading Bansify as CEO & Founding Engineer (demo timeline).',
    journey: [
      {
        phase: 'Engineering',
        title: 'Deep dive into backend & web systems',
        description:
          'Built full-stack web apps, APIs, and cloud services with a focus on clean architecture and security.',
      },
      {
        phase: 'Founding Team',
        title: 'Joining Bansify as Founding Engineer',
        description:
          'Helped architect core services and reliability standards for Bansify’s consumer cloud software.',
      },
      {
        phase: 'Leadership',
        title: 'Stepping in as CEO & Founding Engineer',
        description:
          'Took ownership of company strategy, external representation, and platform trust while continuing to ship code.',
      },
      {
        phase: 'Today',
        title: 'Scaling Bansify’s vision & infrastructure',
        description:
          'Guiding the company’s next chapter across Bansify Browser, Account, Mail, Drive, and AI.',
      },
    ],
    educationSubtitle: 'Technical computer science and leadership foundations (demo profile data).',
    education: [
      {
        title: 'Computer Science & Software Engineering',
        institution: 'Higher Technical Studies',
        note: 'Systems & Cloud Engineering',
      },
      {
        title: 'Startup Leadership & Platform Strategy',
        institution: 'Hands-on Executive Execution',
        note: 'Governance & Partnerships',
      },
    ],
    servicesSubtitle: 'Core focus areas across executive partnerships and backend systems.',
    services: [
      {
        icon: 'shield',
        tone: 'blue',
        title: 'Strategic Partnerships',
        description: 'Collaborating with ecosystem, cloud, and distribution partners.',
      },
      {
        icon: 'database',
        tone: 'indigo',
        title: 'Backend Architecture',
        description: 'Scalable APIs, cloud databases, and reliable service orchestration.',
      },
      {
        icon: 'cpu',
        tone: 'lavender',
        title: 'Security Engineering',
        description: 'Auth hardening, session safety, and privacy-first data systems.',
      },
      {
        icon: 'briefcase',
        tone: 'mint',
        title: 'Product Strategy',
        description: 'Aligning long-term company direction with high-craft software delivery.',
      },
    ],
    technologies: [
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'REST APIs',
      'Cloud Infrastructure',
      'OAuth & Auth',
      'Docker',
      'Linux',
      'React',
      'GitHub Actions',
      'Security',
    ],
    valuesSubtitle: 'Principles that guide company leadership and engineering decisions.',
    values: [
      {
        number: '01',
        title: 'Trust',
        description: 'Earn user confidence through transparent privacy, reliability, and honest communication.',
      },
      {
        number: '02',
        title: 'Ownership',
        description: 'Lead from the front - both in strategic decisions and in the codebase.',
      },
      {
        number: '03',
        title: 'Focus',
        description: 'Say no to distractions so Bansify’s core products become truly extraordinary.',
      },
    ],
    lifestyleHeading: 'Build with integrity, and let',
    lifestyleHighlight: 'the product speak.',
    lifestyleCaption:
      'Committed to long-term company building, dependable engineering, and serving everyday users.',
    socials: [
      { platform: 'LinkedIn', subtitle: 'CEO & engineering profile' },
      { platform: 'X', subtitle: 'Company vision & announcements' },
      { platform: 'GitHub', subtitle: 'Bansify engineering', url: 'https://github.com/Bansify' },
      { platform: 'Telegram', subtitle: 'Direct community updates' },
    ],
    inquiryOptions: [
      'Strategic partnership',
      'Press & leadership inquiry',
      'Platform or store compliance',
      'Engineering collaboration',
    ],
    contactEmail: 'ceo@bansify.com',
  },
  {
    slug: 'cmo',
    handle: 'DEV.JASWANT',
    name: 'Jaswant Dehariya',
    firstName: 'Jaswant',
    lastName: 'Dehariya',
    initials: 'JD',
    role: 'Founding Engineer & Chief Marketing Officer',
    shortRole: 'CMO & Founding Eng',
    tone: 'rose',
    location: 'Madhya Pradesh, India',
    availability: 'Discussions & selected projects',
    focusSummary: 'Web · Apps · AI · Automation',
    taglineRoles: [
      'Developer.',
      'Creator.',
      'Technology Explorer.',
      'AI Builder.',
      'App Maker.',
    ],
    heroBio:
      'I build digital experiences, web applications, Android apps, AI-powered tools and automation systems. I enjoy turning ambitious ideas into practical technology.',
    overviewTeaser:
      'Founding Engineer & CMO from Madhya Pradesh building web apps, Android APKs, AI assistants, bots, and creative developer tools.',
    cardFocusLine: 'Web · Android Apps · AI Systems · Bots & Growth',
    metrics: [
      { value: '9+', label: 'Projects & experiments' },
      { value: '15+', label: 'Technologies' },
      { value: '8', label: 'Services offered' },
    ],
    portraits: {
      hero: '/assets/jaswant-hero.webp',
      about: '/assets/jaswant-about.webp',
      outdoors: '/assets/jaswant-outdoors.webp',
      heroAlt: 'Jaswant Dehariya - outdoor profile portrait',
      aboutAlt: 'Jaswant Dehariya portrait artwork',
      outdoorsAlt: 'Jaswant Dehariya outdoors, enjoying a moment beyond coding',
    },
    bansifySpotlight: {
      headline: 'Engineering the product.',
      highlight: 'Shaping the growth.',
      description:
        'I work with Bansify as Founding Engineer and Chief Marketing Officer, bringing product thinking, technical execution and growth strategy together.',
      focusAreas: ['Founding Engineer', 'Chief Marketing Officer', 'Product & Growth'],
      ctaLabel: 'Explore Bansify',
      ctaUrl: 'https://www.bansify.com',
    },
    aboutHeading: 'The person behind the code',
    aboutSubtitle:
      'A curious builder with a strong interest in software, artificial intelligence and solving real-world problems through technology.',
    aboutParagraphs: [
      "I'm Jaswant Dehariya, a developer and technology enthusiast from Madhya Pradesh, India. I enjoy exploring how software works and creating useful digital products, from websites and Android applications to AI assistants, bots and custom developer tools.",
      'My work is driven by curiosity, experimentation and continuous learning. I have explored projects involving natural voice assistants, AI-powered study experiences, coding environments, document readers, automation and interactive games.',
      'Alongside building projects, I am continuing my education and strengthening my foundations in programming, application development and computer technology. I believe every project is an opportunity to learn something new and make an idea more useful.',
    ],
    traits: [
      'Problem solver',
      'Creative builder',
      'AI explorer',
      'Continuous learner',
      'Tech enthusiast',
    ],
    skillsHeading: 'Skills & capabilities',
    skillsSubtitle:
      'A growing toolkit across development, AI, programming, automation and cybersecurity fundamentals.',
    skills: [
      {
        icon: 'code',
        tone: 'blue',
        title: 'Web development',
        description:
          'Building responsive, interactive web experiences with attention to structure, usability and visual detail.',
        stack: 'HTML · CSS · JavaScript · Responsive UI · Web interfaces',
      },
      {
        icon: 'smartphone',
        tone: 'mint',
        title: 'App & APK development',
        description:
          'Exploring Android application development, app interfaces, features and build workflows.',
        stack: 'Android apps · APK builds · App UI · Testing',
      },
      {
        icon: 'sparkles',
        tone: 'lavender',
        title: 'AI engineering',
        description:
          'Creating and experimenting with AI-powered assistants, agents, voice experiences and creative tools.',
        stack: 'AI integration · Assistants · Agents · Generative AI',
      },
      {
        icon: 'terminal',
        tone: 'amber',
        title: 'Python & scripting',
        description:
          'Writing scripts, utilities and small tools to automate tasks and explore technical ideas.',
        stack: 'Python · Automation · Scripts · Utilities',
      },
      {
        icon: 'bot',
        tone: 'cyan',
        title: 'Bots & APIs',
        description:
          'Developing Telegram bot concepts, automation workflows and API-connected applications.',
        stack: 'Telegram bots · REST APIs · Integrations',
      },
      {
        icon: 'shield',
        tone: 'rose',
        title: 'Cybersecurity & OSINT',
        description:
          'Learning ethical security practices, open-source intelligence methods and responsible research.',
        stack: 'OSINT · Security fundamentals · Web security · Research',
      },
    ],
    projectCategories: [
      { id: 'all', label: 'All projects' },
      { id: 'ai', label: 'AI systems' },
      { id: 'apps', label: 'Apps & readers' },
      { id: 'tools', label: 'Developer tools' },
      { id: 'labs', label: 'Labs & games' },
    ],
    projects: [
      {
        id: 'jex-ai',
        monogram: 'JX',
        category: 'ai',
        categoryLabel: 'AI assistant',
        title: 'JEX AI',
        summary:
          'A personal AI assistant concept focused on natural voice interaction and a human-friendly conversational experience.',
        details:
          'Designed to make voice-driven AI feel approachable and responsive, exploring natural conversational turns, smart prompts, and a clean assistant interface.',
        stack: ['AI', 'Voice UI', 'Assistant'],
        tone: 'indigo',
        featured: true,
      },
      {
        id: 'studysutra-ai',
        monogram: 'SS',
        category: 'ai',
        categoryLabel: 'EdTech / AI',
        title: 'StudySutra AI',
        summary:
          'An AI-powered learning concept designed to help students understand study material, questions and academic topics.',
        details:
          'Helps learners break down complex subjects into clear explanations, revision summaries, and interactive Q&A study sessions.',
        stack: ['AI learning', 'Education', 'Study tools'],
        tone: 'blue',
      },
      {
        id: 'brainx-ai',
        monogram: 'BX',
        category: 'ai',
        categoryLabel: 'AI agent',
        title: 'BrainX AI',
        summary:
          'An ambitious AI agent project exploring coding assistance, multi-step tasks and creative media workflows.',
        details:
          'Experiments with structured agent workflows that plan tasks, assist with programming challenges, and connect creative media tools.',
        stack: ['AI agent', 'Coding', 'Automation'],
        tone: 'lavender',
      },
      {
        id: 'jarvis',
        monogram: 'JV',
        category: 'ai',
        categoryLabel: 'Voice agent',
        title: 'JARVIS',
        summary:
          'A voice-agent experiment exploring hands-free interaction and assistant-style command experiences.',
        details:
          'Focuses on fast voice triggers, spoken feedback, and command automation inspired by hands-free desktop and mobile assistants.',
        stack: ['Voice', 'Automation', 'Assistant'],
        tone: 'cyan',
      },
      {
        id: 'speech-with-abhi',
        monogram: 'SA',
        category: 'apps',
        categoryLabel: 'Speech / reader',
        title: 'Speech With Abhi',
        summary:
          'A document and text reader concept focused on natural-sounding speech, reading controls and supported file content.',
        details:
          'Transforms text and documents into smooth audio playback with intuitive speed, pause, and section navigation controls.',
        stack: ['TTS', 'Documents', 'Voice'],
        tone: 'mint',
      },
      {
        id: 'soya-ai',
        monogram: 'SY',
        category: 'ai',
        categoryLabel: 'Web assistant',
        title: 'SOYA AI',
        summary:
          'An AI-powered web assistant experiment exploring conversational features in a browser-based interface.',
        details:
          'A lightweight browser assistant concept focused on quick conversational answers, clean UI, and accessible web interactions.',
        stack: ['AI', 'Web', 'Assistant'],
        tone: 'rose',
      },
      {
        id: 'python-compiler',
        monogram: 'Py',
        category: 'tools',
        categoryLabel: 'Developer tool',
        title: 'Python Compiler',
        summary:
          'A browser-oriented coding tool concept for writing and experimenting with Python code.',
        details:
          'Built for quick scripting experiments and learning Python syntax directly in a focused, distraction-free web code editor.',
        stack: ['Python', 'Editor UI', 'Code'],
        tone: 'amber',
      },
      {
        id: 'html-playground',
        monogram: '</>',
        category: 'tools',
        categoryLabel: 'Developer tool',
        title: 'HTML Playground',
        summary:
          'A coding environment concept for experimenting with HTML, CSS and JavaScript in one place.',
        details:
          'Provides an immediate live preview workflow for testing layout ideas, styling snippets, and interactive JavaScript prototypes.',
        stack: ['HTML', 'CSS', 'JavaScript'],
        tone: 'blue',
      },
      {
        id: 'games-mini-projects',
        monogram: '✦',
        category: 'labs',
        categoryLabel: 'Interactive',
        title: 'Games & Mini Projects',
        summary:
          'A collection of small browser games, interface experiments and creative coding explorations.',
        details:
          'A playful sandbox of micro-interactions, canvas experiments, and browser games created to sharpen front-end craft and creative logic.',
        stack: ['JavaScript', 'Games', 'Experiments'],
        tone: 'lavender',
      },
    ],
    journeySubtitle: 'Learning by doing, one concept, one experiment and one project at a time.',
    journey: [
      {
        phase: 'The beginning',
        title: 'Discovering computers & technology',
        description:
          'Building curiosity around computers, digital tools and how technology can solve everyday problems.',
      },
      {
        phase: 'Learning foundations',
        title: 'Computer applications & programming',
        description:
          'Developing computer application knowledge and exploring programming, web technologies and software tools.',
      },
      {
        phase: 'Building phase',
        title: 'Websites, apps & developer tools',
        description:
          'Turning ideas into practical projects, experimenting with interfaces, Android apps, scripts and coding tools.',
      },
      {
        phase: 'Exploration',
        title: 'AI, voice & automation',
        description:
          'Exploring AI assistants, agent workflows, natural voice experiences, document reading and automation.',
      },
      {
        phase: 'Currently',
        title: 'Learning, improving & creating',
        description:
          'Continuing B.Sc. studies while improving technical foundations and developing new ideas.',
      },
    ],
    educationSubtitle: 'My academic journey, from school education to current higher studies.',
    education: [
      {
        title: 'Primary education · Classes 1-5',
        institution: 'Govt. Primary School Kharsaru',
      },
      {
        title: 'Middle school · Classes 6-8',
        institution: 'Govt. Middle School Kharsaru',
      },
      {
        title: 'High school · Classes 9-10',
        institution: 'Govt. High School Kharsaru',
        note: 'Class 10 · 81.6%',
      },
      {
        title: 'Higher secondary · Classes 11-12',
        institution: 'Govt. C.M. Rise School Keolari · Biology stream',
        note: 'Class 12 · 76.6%',
      },
      {
        title: 'Diploma in Computer Applications (DCA)',
        institution: 'Sanskar Institute of Keolari (MSU)',
        note: 'Currently completing',
      },
      {
        title: 'Bachelor of Science (B.Sc.)',
        institution: 'Government Commerce & Arts College, Keolari',
        note: 'Currently pursuing',
      },
    ],
    servicesSubtitle:
      "Have an idea? Let's discuss the requirements and find a practical way to bring it to life.",
    services: [
      {
        icon: 'code',
        tone: 'blue',
        title: 'Website development',
        description: 'Personal, business and interactive websites.',
      },
      {
        icon: 'smartphone',
        tone: 'mint',
        title: 'Android app development',
        description: 'Custom app concepts and Android experiences.',
      },
      {
        icon: 'sparkles',
        tone: 'lavender',
        title: 'AI assistant solutions',
        description: 'AI-powered assistants and workflow concepts.',
      },
      {
        icon: 'bot',
        tone: 'cyan',
        title: 'Telegram bot development',
        description: 'Useful bots, integrations and automation.',
      },
      {
        icon: 'terminal',
        tone: 'amber',
        title: 'Python scripts & tools',
        description: 'Custom utilities and task automation.',
      },
      {
        icon: 'layers',
        tone: 'indigo',
        title: 'API integration',
        description: 'Connecting services and application features.',
      },
      {
        icon: 'shield',
        tone: 'rose',
        title: 'OSINT & security research',
        description: 'Responsible, authorized research and learning tools.',
      },
      {
        icon: 'zap',
        tone: 'blue',
        title: 'Creative web experiences',
        description: 'Interactive interfaces and browser experiments.',
      },
    ],
    technologies: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'Python',
      'Git',
      'GitHub',
      'Android',
      'Firebase',
      'Supabase',
      'REST APIs',
      'AI APIs',
      'Termux',
      'Linux',
      'JSON',
      'WebGL',
    ],
    valuesSubtitle: 'The mindset behind every project, experiment, and growth campaign.',
    values: [
      {
        number: '01',
        title: 'Build',
        description: 'Turn ideas into real software, tools, and interactive experiences people can try.',
      },
      {
        number: '02',
        title: 'Explore',
        description: 'Stay curious across AI, voice interfaces, bots, security, and emerging web tech.',
      },
      {
        number: '03',
        title: 'Improve',
        description: 'Keep strengthening core foundations and refining every release a little further.',
      },
    ],
    lifestyleHeading: "Curiosity doesn't",
    lifestyleHighlight: 'stop at the screen.',
    lifestyleCaption:
      'Different experiences, fresh perspectives and the energy to keep creating.',
    socials: [
      {
        platform: 'YouTube',
        subtitle: 'Videos & tech showcases',
        url: 'https://youtube.com/@nvgprzy?si=fWVi2B27ov2SDUdV',
      },
      {
        platform: 'Instagram',
        subtitle: 'Updates & behind the scenes',
        url: 'https://www.instagram.com/bests_1338/',
      },
      {
        platform: 'Telegram',
        subtitle: 'Community & updates',
        url: 'https://t.me/bests_1339_cyber_bot',
      },
      { platform: 'WhatsApp', subtitle: 'Direct contact' },
      { platform: 'X', subtitle: 'Thoughts & updates' },
      { platform: 'LinkedIn', subtitle: 'Professional profile' },
      { platform: 'GitHub', subtitle: 'Code & repositories' },
    ],
    inquiryOptions: [
      'Website development',
      'Android app / APK',
      'AI assistant / agent',
      'Telegram bot / automation',
      'Python tool / script',
      'Other collaboration',
    ],
  },
  {
    slug: 'engineering',
    handle: 'YUVKESH.MEENA',
    name: 'Yuvkesh Meena',
    firstName: 'Yuvkesh',
    lastName: 'Meena',
    initials: 'YM',
    role: 'Founding Engineer',
    shortRole: 'Founding Engineer',
    tone: 'amber',
    location: 'India',
    availability: 'Core engineering, AI systems & release automation',
    focusSummary: 'Core Systems · Bansify AI · CI/CD · Mobile & Web',
    taglineRoles: [
      'Founding Engineer.',
      'AI Systems Builder.',
      'Automation Engineer.',
      'Full-Stack Developer.',
    ],
    heroBio:
      'Founding Engineer at Bansify focused on core software architecture, Bansify AI capabilities, automated release pipelines, and dependable web & Android engineering across our product suite.',
    overviewTeaser:
      'Founding Engineer building Bansify AI integrations, CI/CD release automation, and dependable cross-platform software.',
    cardFocusLine: 'Core Engineering · Bansify AI · CI/CD · Cross-Platform',
    metrics: [
      { value: '6+', label: 'Core engineering modules' },
      { value: '12+', label: 'Languages & cloud tools' },
      { value: '99.9%', label: 'Build & release focus' },
    ],
    portraits: {
      hero: '/assets/aistudio/IMG_20261211_171727_224_b86208fe.jpg',
      about: '/assets/aistudio/IMG_20261211_171727_224_b86208fe.jpg',
      heroAlt: 'Yuvkesh Meena - Founding Engineer at Bansify',
      aboutAlt: 'Yuvkesh Meena portrait',
    },
    bansifySpotlight: {
      headline: 'Engineering intelligence.',
      highlight: 'Automating reliability.',
      description:
        'As Founding Engineer at Bansify, Yuvkesh builds core features across Bansify AI and web/mobile apps while maintaining fast CI/CD workflows, code quality standards, and clean developer documentation.',
      focusAreas: ['Founding Engineer', 'Bansify AI', 'CI/CD & Automation'],
      ctaLabel: 'Explore Bansify.com',
      ctaUrl: 'https://www.bansify.com',
    },
    aboutHeading: 'Clean code, resilient systems, smart AI',
    aboutSubtitle:
      'Passionate about turning complex technical problems into reliable, maintainable software.',
    aboutParagraphs: [
      "I'm Yuvkesh Meena, a Founding Engineer at Bansify. I love building rock-solid software systems - from intelligent AI workflows and backend services to smooth web and mobile interfaces.",
      'A big part of my focus is engineering velocity: designing automated build pipelines, keeping codebases clean through thorough reviews, and making sure every Bansify release is fast, tested, and ready for real users.',
      'Whether wiring up Bansify AI capabilities or optimizing cross-platform performance, I aim for clarity, speed, and thoughtful engineering in every commit.',
    ],
    traits: [
      'Systems builder',
      'AI integrator',
      'Automation advocate',
      'Clean code craft',
      'Collaborative reviewer',
    ],
    skillsHeading: 'Engineering toolkit',
    skillsSubtitle:
      'Focused on applied AI, full-stack web & mobile apps, and automated developer workflows.',
    skills: [
      {
        icon: 'sparkles',
        tone: 'amber',
        title: 'AI & LLM Integration',
        description:
          'Building fast, grounded Bansify AI assistants, smart summarization, and productivity helpers.',
        stack: 'AI APIs · Prompt Systems · Streaming UI · Evaluation',
      },
      {
        icon: 'code',
        tone: 'blue',
        title: 'Full-Stack Web Engineering',
        description:
          'Developing modular React & TypeScript interfaces backed by clean API layers.',
        stack: 'React · TypeScript · Vite · Node.js',
      },
      {
        icon: 'wrench',
        tone: 'mint',
        title: 'CI/CD & Release Automation',
        description:
          'Automating linting, builds, deployments, and versioned app releases across environments.',
        stack: 'GitHub Actions · Build Pipelines · Static Prerendering',
      },
      {
        icon: 'smartphone',
        tone: 'lavender',
        title: 'Android & Cross-Platform Apps',
        description:
          'Shipping responsive mobile experiences tuned for smooth everyday performance.',
        stack: 'Android · Responsive Web · PWAs · Performance',
      },
      {
        icon: 'database',
        tone: 'cyan',
        title: 'Data & API Design',
        description:
          'Structuring clean schemas, caching strategies, and dependable backend integrations.',
        stack: 'REST APIs · SQL · Caching · Schema Design',
      },
      {
        icon: 'terminal',
        tone: 'rose',
        title: 'Developer Documentation & Standards',
        description:
          'Writing practical technical guides, architecture notes, and repeatable templates for the team.',
        stack: 'Docs · Code Reviews · Type Safety · Testing',
      },
    ],
    projectCategories: [
      { id: 'all', label: 'All projects' },
      { id: 'ai', label: 'Bansify AI' },
      { id: 'infra', label: 'CI/CD & Tooling' },
      { id: 'apps', label: 'Apps' },
    ],
    projects: [
      {
        id: 'bansify-ai-core',
        monogram: 'AI',
        category: 'ai',
        categoryLabel: 'Applied AI',
        title: 'Bansify AI Assistant Core',
        summary:
          'Streaming conversational engine built to assist users across Bansify Mail, Notes, and Browser tabs.',
        details:
          'Combines responsive streaming UI, contextual writing assistance, and clean safety boundaries to bring helpful AI into daily Bansify workflows.',
        stack: ['AI APIs', 'Streaming', 'TypeScript', 'React'],
        tone: 'amber',
        featured: true,
      },
      {
        id: 'release-pipeline',
        monogram: 'CI',
        category: 'infra',
        categoryLabel: 'Automation',
        title: 'Zero-Friction Release Pipeline',
        summary:
          'Automated lint, build, prerender, and deployment pipeline keeping Bansify web properties fast and healthy.',
        details:
          'Catches type regressions early and ensures every route builds cleanly with reproducible artifacts and instant previews.',
        stack: ['GitHub Actions', 'Vite', 'TypeScript', 'Node.js'],
        tone: 'mint',
      },
      {
        id: 'mail-smart-compose',
        monogram: 'SC',
        category: 'ai',
        categoryLabel: 'Productivity',
        title: 'Smart Mail Drafts & Summaries',
        summary:
          'Lightweight AI helpers for summarizing long email threads and drafting clear replies faster.',
        details:
          'Designed to stay unobtrusive while saving time on daily email triage inside Bansify Mail.',
        stack: ['NLP', 'Mail UX', 'API Integration'],
        tone: 'blue',
      },
      {
        id: 'dev-kit',
        monogram: 'DK',
        category: 'apps',
        categoryLabel: 'Developer Tools',
        title: 'Bansify Shared UI & SDK Kit',
        summary:
          'Reusable hooks, typed API clients, and utility libraries shared across Bansify engineering repos.',
        details:
          'Reduces duplicate boilerplate and keeps authentication, theming, and error handling consistent across products.',
        stack: ['TypeScript', 'SDK', 'React Hooks'],
        tone: 'lavender',
      },
    ],
    journeySubtitle: 'Growing through hands-on engineering and building core systems at Bansify (demo timeline).',
    journey: [
      {
        phase: 'Foundations',
        title: 'Learning programming & web internals',
        description:
          'Built strong fundamentals in JavaScript, TypeScript, Python, and software problem solving.',
      },
      {
        phase: 'Engineering',
        title: 'Full-stack apps & developer automation',
        description:
          'Moved into end-to-end product engineering, API design, and automated testing workflows.',
      },
      {
        phase: 'Bansify',
        title: 'Founding Engineer on Bansify AI & core systems',
        description:
          'Joined the founding engineering team to build Bansify AI features and dependable release systems.',
      },
      {
        phase: 'Today',
        title: 'Shipping scalable consumer software',
        description:
          'Continuously improving performance, AI usefulness, and engineering quality across Bansify.',
      },
    ],
    educationSubtitle: 'Technical computer science and continuous engineering studies (demo profile data).',
    education: [
      {
        title: 'Computer Science & Engineering Studies',
        institution: 'Technical Degree & Applied Labs',
        note: 'Software Systems & AI',
      },
      {
        title: 'Cloud & DevOps Practice',
        institution: 'Hands-on Production Engineering',
        note: 'CI/CD · TypeScript · APIs',
      },
    ],
    servicesSubtitle: 'Core areas of engineering contribution and technical collaboration.',
    services: [
      {
        icon: 'sparkles',
        tone: 'amber',
        title: 'AI Feature Engineering',
        description: 'Practical AI assistants, streaming chat, and smart workflow helpers.',
      },
      {
        icon: 'code',
        tone: 'blue',
        title: 'Full-Stack Web Apps',
        description: 'Fast, type-safe React and Node.js applications built to scale.',
      },
      {
        icon: 'wrench',
        tone: 'mint',
        title: 'CI/CD & Automation',
        description: 'Automated testing, build checks, and smooth deployment pipelines.',
      },
      {
        icon: 'database',
        tone: 'cyan',
        title: 'API & Backend Services',
        description: 'Clean, resilient endpoints and structured data modeling.',
      },
    ],
    technologies: [
      'TypeScript',
      'React',
      'Node.js',
      'Python',
      'AI APIs',
      'Vite',
      'GitHub Actions',
      'REST APIs',
      'SQL',
      'Linux',
      'Git',
      'Android',
    ],
    valuesSubtitle: 'What guides every architectural choice and pull request.',
    values: [
      {
        number: '01',
        title: 'Simplicity',
        description: 'Prefer clear, readable architecture over unnecessary complexity.',
      },
      {
        number: '02',
        title: 'Quality',
        description: 'Automate checks and catch edge cases before users ever see them.',
      },
      {
        number: '03',
        title: 'Curiosity',
        description: 'Keep learning new tools and AI capabilities that genuinely help people.',
      },
    ],
    lifestyleHeading: 'Good engineering makes complex things feel',
    lifestyleHighlight: 'effortlessly simple.',
    lifestyleCaption:
      'Focused on calm craftsmanship, continuous learning, and building reliable software.',
    socials: [
      { platform: 'GitHub', subtitle: 'Code & engineering repos', url: 'https://github.com/Bansify' },
      { platform: 'LinkedIn', subtitle: 'Engineering profile' },
      { platform: 'X', subtitle: 'Dev notes & updates' },
      { platform: 'Telegram', subtitle: 'Tech discussions' },
    ],
    inquiryOptions: [
      'Engineering collaboration',
      'AI feature discussion',
      'Open-source & tooling',
      'General message',
    ],
    contactEmail: 'engineering@bansify.com',
  },
  {
    slug: 'gaurav',
    handle: 'DEV.GAURAV',
    name: 'Gaurav',
    firstName: 'Gaurav',
    lastName: '',
    initials: 'GV',
    role: 'Founding Engineer',
    shortRole: 'Founding Engineer',
    tone: 'cyan',
    location: 'India',
    availability: 'Product engineering, UI polish & performance',
    focusSummary: 'Product Engineering · UI Craft · QA · Performance',
    taglineRoles: [
      'Founding Engineer.',
      'Frontend Specialist.',
      'Product Builder.',
      'Performance Optimizer.',
    ],
    heroBio:
      'Founding Engineer at Bansify dedicated to crisp user interfaces, full-stack feature delivery, thorough QA testing, and making every interaction across Bansify Browser and our web apps feel responsive and polished.',
    overviewTeaser:
      'Founding Engineer crafting polished full-stack product features, responsive UI components, and rock-solid QA across Bansify.',
    cardFocusLine: 'Full-Stack UI · Feature Delivery · QA & Performance',
    metrics: [
      { value: '10+', label: 'UI modules & features shipped' },
      { value: '100%', label: 'Focus on smooth UX polish' },
      { value: '60fps', label: 'Interaction performance target' },
    ],
    bansifySpotlight: {
      headline: 'Crafting the interface.',
      highlight: 'Polishing every detail.',
      description:
        'As Founding Engineer at Bansify, Gaurav focuses purely on engineering excellence - building responsive interfaces, shipping product features, verifying cross-device quality, and optimizing runtime performance.',
      focusAreas: ['Founding Engineer', 'UI & Frontend Craft', 'QA & Performance'],
      ctaLabel: 'Explore Bansify.com',
      ctaUrl: 'https://www.bansify.com',
    },
    aboutHeading: 'Focused on engineering that users immediately feel',
    aboutSubtitle:
      'Dedicated to clean UI architecture, fast load times, and reliable product features across desktop and mobile.',
    aboutParagraphs: [
      "I'm Gaurav, a Founding Engineer at Bansify. My focus is completely on product engineering - translating design concepts into responsive, accessible, and ultra-smooth software experiences.",
      'I work across our web interfaces and cloud features to refine layouts, test edge cases across screen sizes, eliminate visual rough edges, and keep bundle sizes and runtime speed lean.',
      'Great consumer products win through consistency and polish. Every button state, keyboard shortcut, and smooth transition matters to the people using Bansify every day.',
    ],
    traits: [
      'Detail oriented',
      'Frontend craftsman',
      'Performance focused',
      'Quality guardian',
      'Fast learner',
    ],
    skillsHeading: 'Engineering & UI craft',
    skillsSubtitle:
      'Specialized in responsive web engineering, component architecture, testing, and speed optimization.',
    skills: [
      {
        icon: 'code',
        tone: 'cyan',
        title: 'Frontend & Component Engineering',
        description:
          'Building modular, accessible React and TypeScript components that adapt seamlessly from mobile to desktop.',
        stack: 'React · TypeScript · Semantic HTML · Modern CSS',
      },
      {
        icon: 'zap',
        tone: 'amber',
        title: 'Web Performance & Optimization',
        description:
          'Profiling rendering performance, minimizing layout shift, and keeping interactions snappy.',
        stack: 'Core Web Vitals · Bundle Tuning · Lazy Loading',
      },
      {
        icon: 'layers',
        tone: 'indigo',
        title: 'Responsive Design Implementation',
        description:
          'Translating dark and light theme tokens into crisp, consistent layouts across every screen size.',
        stack: 'Dark & Light Themes · CSS Grid · Flexbox · Mobile-First',
      },
      {
        icon: 'shield',
        tone: 'mint',
        title: 'Quality Assurance & Testing',
        description:
          'Catching edge cases, keyboard accessibility gaps, and cross-browser quirks before launch.',
        stack: 'Cross-Browser QA · Accessibility · Regression Checks',
      },
      {
        icon: 'terminal',
        tone: 'lavender',
        title: 'Full-Stack Feature Integration',
        description:
          'Connecting clean frontend interfaces with cloud APIs, state management, and real-time feedback.',
        stack: 'REST APIs · State Flows · Form Validation',
      },
      {
        icon: 'wrench',
        tone: 'blue',
        title: 'Browser & Extension Testing',
        description:
          'Validating web compatibility, developer tools ergonomics, and user flows inside Bansify Browser.',
        stack: 'Browser QA · DevTools · Compatibility Testing',
      },
    ],
    projectCategories: [
      { id: 'all', label: 'All projects' },
      { id: 'ui', label: 'UI & Frontend' },
      { id: 'features', label: 'Product Features' },
      { id: 'qa', label: 'Performance & QA' },
    ],
    projects: [
      {
        id: 'adaptive-shell',
        monogram: 'AS',
        category: 'ui',
        categoryLabel: 'UI Architecture',
        title: 'Adaptive Workspace Shell',
        summary:
          'Responsive navigation drawer, search palette, and theme switching crafted for desktop and mobile clarity.',
        details:
          'Ensures effortless navigation across Bansify web apps with keyboard shortcuts, accessible focus traps, and instant dark/light transitions.',
        stack: ['React', 'CSS Grid', 'Accessibility', 'Themes'],
        tone: 'cyan',
        featured: true,
      },
      {
        id: 'notes-editor-ui',
        monogram: 'NE',
        category: 'features',
        categoryLabel: 'Workspace Module',
        title: 'Fast Notes & Quick Capture UI',
        summary:
          'Distraction-free note editing interface designed for instant capture and keyboard-first organization.',
        details:
          'Focuses on zero-lag typing, clean typography, and smooth sync states inside the Bansify workspace.',
        stack: ['TypeScript', 'Editor UX', 'State Sync'],
        tone: 'mint',
      },
      {
        id: 'cross-device-qa',
        monogram: 'QA',
        category: 'qa',
        categoryLabel: 'Reliability',
        title: 'Cross-Device Compatibility Suite',
        summary:
          'Structured QA checklists verifying layout stability, touch targets, and contrast across Android & desktop browsers.',
        details:
          'Helps the Bansify team ship updates confidently across Gecko, Chromium, and mobile viewports.',
        stack: ['QA Engineering', 'WCAG AA', 'Mobile Web'],
        tone: 'blue',
      },
      {
        id: 'perf-audit',
        monogram: 'PF',
        category: 'qa',
        categoryLabel: 'Speed',
        title: 'Core Web Vitals Optimization',
        summary:
          'Image optimization, asset preloading, and render-path cleanup keeping Bansify pages fast on every network.',
        details:
          'Improves first contentful paint and interaction responsiveness so pages feel instant even on mobile connections.',
        stack: ['Performance', 'WebP', 'Vite', 'Profiling'],
        tone: 'amber',
      },
    ],
    journeySubtitle: 'Sharpening frontend craft and shipping real features as Founding Engineer (demo timeline).',
    journey: [
      {
        phase: 'Starting Out',
        title: 'Exploring web design & JavaScript',
        description:
          'Discovered the joy of turning blank screens into interactive, responsive websites.',
      },
      {
        phase: 'Skill Building',
        title: 'Modern React, TypeScript & UI systems',
        description:
          'Focused deeply on component architecture, accessibility, and clean CSS layout systems.',
      },
      {
        phase: 'Bansify',
        title: 'Founding Engineer focused on product craft',
        description:
          'Dedicated fully to engineering features, UI polish, and quality across the Bansify suite.',
      },
      {
        phase: 'Today',
        title: 'Elevating speed & everyday user experience',
        description:
          'Building crisp product interfaces and refining performance for every new Bansify launch.',
      },
    ],
    educationSubtitle: 'Computer applications and self-driven frontend engineering studies (demo profile data).',
    education: [
      {
        title: 'Computer Applications & Software Development',
        institution: 'Higher Studies & Practical Projects',
        note: 'Web & UI Engineering',
      },
      {
        title: 'Modern Frontend & Accessibility Craft',
        institution: 'Continuous Hands-on Practice',
        note: 'React · TypeScript · Performance',
      },
    ],
    servicesSubtitle: 'Core product engineering strengths across frontend, UI systems, and quality.',
    services: [
      {
        icon: 'code',
        tone: 'cyan',
        title: 'Responsive Web UI',
        description: 'Pixel-clean, accessible interfaces tailored for both dark and light themes.',
      },
      {
        icon: 'zap',
        tone: 'amber',
        title: 'Performance Tuning',
        description: 'Faster load times, smooth animations, and lean bundle footprints.',
      },
      {
        icon: 'shield',
        tone: 'mint',
        title: 'QA & Polish',
        description: 'Thorough cross-device testing and visual edge-case resolution.',
      },
      {
        icon: 'layers',
        tone: 'indigo',
        title: 'Design System Components',
        description: 'Reusable React components built with clear tokens and strong ergonomics.',
      },
    ],
    technologies: [
      'React',
      'TypeScript',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Vite',
      'Git',
      'GitHub',
      'REST APIs',
      'Web Performance',
      'Accessibility',
      'DevTools',
    ],
    valuesSubtitle: 'The engineering habits behind smooth, dependable interfaces.',
    values: [
      {
        number: '01',
        title: 'Precision',
        description: 'Care about spacing, typography, contrast, and responsive behavior on every viewport.',
      },
      {
        number: '02',
        title: 'Speed',
        description: 'Respect users’ time and devices by keeping every page light and immediate.',
      },
      {
        number: '03',
        title: 'Consistency',
        description: 'Make every screen feel like part of one cohesive, familiar Bansify product.',
      },
    ],
    lifestyleHeading: 'Small interface details create',
    lifestyleHighlight: 'unforgettable software.',
    lifestyleCaption:
      'Focused on steady craftsmanship, clean code, and building software that feels great to use.',
    socials: [
      { platform: 'GitHub', subtitle: 'Frontend & product code', url: 'https://github.com/Bansify' },
      { platform: 'LinkedIn', subtitle: 'Engineering profile' },
      { platform: 'X', subtitle: 'UI & build notes' },
      { platform: 'Instagram', subtitle: 'Behind the builds' },
    ],
    inquiryOptions: [
      'Frontend engineering',
      'UI & design systems',
      'Performance & QA feedback',
      'General collaboration',
    ],
    contactEmail: 'gaurav@bansify.com',
  },
];

export const personBySlug = (slug: string): Person | undefined =>
  PEOPLE.find((person) => person.slug === slug);
