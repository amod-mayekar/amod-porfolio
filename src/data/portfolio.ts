export interface ExpertiseItem {
  id: string;
  title: string;
  description: string;
  icon: 'smartphone' | 'scanner' | 'network';
}

export interface SkillGroup {
  id: string;
  title: string;
  spanWide?: boolean;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Mobile' | 'AI & Enterprise' | 'Real-Time & Tooling';
  summary: string;
  highlights: string[];
  tags: string[];
  relatedSkills: string[];
}

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
] as const;

export const MARQUEE_TECH = [
  'React Native',
  'Expo',
  'TypeScript',
  'React.js',
  'Vite',
  'FastAPI',
  'PostgreSQL',
  'Redux Toolkit',
  'PaddleOCR',
  'WebRTC',
] as const;

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    id: 'mobile',
    title: 'End-to-End Mobile Development',
    description:
      'React Native & Expo (SDK 53–57), App Store & Play Store deployment, Android App Bundle signing, and Xcode iOS builds.',
    icon: 'smartphone',
  },
  {
    id: 'ai-ocr',
    title: 'Enterprise & AI-OCR Solutions',
    description:
      'Digitization pipelines using PaddleOCR, OpenCV, Python FastAPI, and React.js for high-accuracy enterprise document workflows.',
    icon: 'scanner',
  },
  {
    id: 'realtime',
    title: 'Real-Time & Scalable Systems',
    description:
      'WebRTC video calling, Socket.io signaling, reusable NPM packages, and modern state management with Redux Toolkit and Zustand.',
    icon: 'network',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    items: ['C', 'C++', 'Java', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    items: [
      'HTML5',
      'CSS3',
      'Sass',
      'Bootstrap',
      'Tailwind CSS',
      'React.js',
      'Next.js',
      'Vue.js',
      'Vite',
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile Development',
    items: [
      'React Native',
      'Expo',
      'Expo Router',
      'Android',
      'SwiftUI',
      'Xcode',
      'NativeWind',
      'Reanimated',
      'Gesture Handler',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & AI',
    items: ['Python', 'FastAPI', 'PostgreSQL', 'PaddleOCR', 'OpenCV'],
  },
  {
    id: 'baas',
    title: 'Backend as a Service',
    items: ['Firebase', 'Supabase', 'Firestore', 'Firebase Auth'],
  },
  {
    id: 'state',
    title: 'State & Data',
    items: ['Redux Toolkit', 'RTK Query', 'Zustand', 'Axios'],
  },
  {
    id: 'apis',
    title: 'APIs & Integration',
    items: ['Postman', 'OpenAPI', 'GraphQL', 'JSON', 'XML', 'Swagger', 'MuleSoft'],
  },
  {
    id: 'vcs',
    title: 'Version Control',
    items: ['Git', 'GitHub', 'GitLab', 'Bitbucket'],
  },
  {
    id: 'tools',
    title: 'Development & Release Tools',
    spanWide: true,
    items: [
      'Android Studio',
      'VS Code',
      'IntelliJ IDEA',
      'Postman',
      'npm',
      'Yarn',
      'Google Play Store',
      'Apple App Store',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'groundwater-pump-monitoring',
    title: 'Groundwater Pump Monitoring App',
    category: 'Mobile',
    summary:
      'Enterprise borewell and pump monitoring mobile app with full development, testing, and store releases.',
    highlights: [
      'Built with React Native and Expo for cross-platform reliability.',
      'Managed Android App Bundle signing, Xcode iOS builds, and Play Store / App Store releases.',
      'Real-time pump telemetry status and field inspection workflows.',
    ],
    tags: ['React Native', 'Expo', 'Play Store & App Store'],
    relatedSkills: [
      'React Native',
      'Expo',
      'Expo Router',
      'TypeScript',
      'Google Play Store',
      'Apple App Store',
      'Xcode',
      'Axios',
    ],
  },
  {
    id: 'ai-ocr-digitization',
    title: 'AI-OCR & Document Digitization POC',
    category: 'AI & Enterprise',
    summary:
      'Enterprise document digitization Proof of Concept using PaddleOCR, FastAPI, OpenCV, and React.js.',
    highlights: [
      'Automated image pre-processing and deskewing pipeline with OpenCV.',
      'High-accuracy text extraction with PaddleOCR served via Python FastAPI.',
      'Interactive React.js verification and export interface.',
    ],
    tags: ['PaddleOCR', 'FastAPI', 'OpenCV', 'React.js'],
    relatedSkills: ['PaddleOCR', 'FastAPI', 'OpenCV', 'React.js', 'Python', 'Vite', 'Tailwind CSS', 'Axios'],
  },
  {
    id: 'jewelry-pos',
    title: 'Jewelry POS & Inventory Mobile App',
    category: 'Mobile',
    summary:
      'React Native POS featuring barcode scanning, tounch & labor cost tracking, and GTM/MTG transaction calculations.',
    highlights: [
      'Fast camera-based barcode scanning for instant inventory lookup.',
      'Precision calculation engine for tounch, labor charges, and GTM/MTG transactions.',
      'State management powered by Redux Toolkit.',
    ],
    tags: ['React Native', 'TypeScript', 'Redux Toolkit'],
    relatedSkills: [
      'React Native',
      'TypeScript',
      'Redux Toolkit',
      'RTK Query',
      'NativeWind',
      'Reanimated',
      'Gesture Handler',
    ],
  },
  {
    id: 'webrtc-video',
    title: 'Real-Time Video Calling App & NPM Package',
    category: 'Real-Time & Tooling',
    summary:
      'Zoom-style video calling app built with React Native, WebRTC, and Socket.io, packaged into a reusable NPM library.',
    highlights: [
      'Low-latency peer-to-peer and room-based video/audio streams via WebRTC.',
      'Real-time signaling and participant presence with Socket.io.',
      'Published modular SDK as a reusable NPM package for internal apps.',
    ],
    tags: ['WebRTC', 'Socket.io', 'NPM Package'],
    relatedSkills: ['React Native', 'TypeScript', 'Zustand', 'Reanimated', 'GitHub'],
  },
  {
    id: 'enterprise-portals',
    title: 'Enterprise Healthcare & Event Portals',
    category: 'AI & Enterprise',
    summary:
      'Production mobile and web portals for healthcare patients, event bookings, and legacy associations.',
    highlights: [
      'Patient appointment scheduling, records access, and notifications.',
      'Event ticketing and association member management dashboards.',
      'Backed by PostgreSQL and RESTful APIs.',
    ],
    tags: ['React.js', 'React Native', 'PostgreSQL'],
    relatedSkills: [
      'React.js',
      'React Native',
      'PostgreSQL',
      'Vite',
      'Tailwind CSS',
      'RTK Query',
      'Zustand',
      'Axios',
    ],
  },
  {
    id: 'ai-pr-reviewer',
    title: 'AI PR Code Reviewer',
    category: 'Real-Time & Tooling',
    summary:
      'Automated AI GitHub pull-request code reviewer introduced and co-presented for internal engineering workflows.',
    highlights: [
      'Automated PR diff analysis for code quality, security, and edge-case checks.',
      'Inline GitHub review comments integrated into team CI workflows.',
      'Co-presented adoption guidelines to engineering teams.',
    ],
    tags: ['GitHub', 'Python', 'AI Automation'],
    relatedSkills: ['GitHub', 'Python', 'FastAPI'],
  },
];
