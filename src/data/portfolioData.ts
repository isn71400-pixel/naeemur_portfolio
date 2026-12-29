export const SITE_CONFIG = {
  brand: 'NAEEMUR.',
  fullName: 'Naeemur Rahman Naeem',
  identity: 'Aspiring Computer Science Student | Graphic Designer | Web Developer',
  location: 'Sylhet, Bangladesh',
  headline: 'Curious Mind. Creative Thinking. Building Through Technology.',
  intro:
    'I am an aspiring Computer Science undergraduate from Bangladesh, passionate about technology, creative problem-solving, and building meaningful digital experiences. My interests span software development, artificial intelligence, and cybersecurity.',
  email: 'naeemur.cs@gmail.com',
  emailNeedsConfirmation: true,
  cvFilePath: '', // Editable: set to e.g. '/documents/naeemur-cv.pdf' once uploaded
  cvPlaceholder: '[ADD_CV_FILE]',
  formspreeEndpoint: (import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined) || '',
  socials: {
    github: 'https://github.com/isn71400-pixel',
    linkedin: 'https://www.linkedin.com/in/naeemur-cs/',
    behance: 'https://www.behance.net/md_naeemur1145',
    instagram: 'https://www.instagram.com/nrnloop.0x/',
  },
  portraitSrc: '/assets/aistudio/Friendly_Studio_Portrait_of_a_Young_Man_eae1e274.png',
  studyDeskSrc: '/src/assets/images/editorial_study_desk_1798568249662.jpg',
} as const;

export const NAV_SECTIONS = [
  { id: 'home', label: 'Home', index: '01' },
  { id: 'about', label: 'About', index: '02' },
  { id: 'education', label: 'Education', index: '03' },
  { id: 'achievements', label: 'Achievements', index: '04' },
  { id: 'skills', label: 'Skills', index: '05' },
  { id: 'projects', label: 'Projects', index: '06' },
  { id: 'open-source', label: 'Open Source', index: '07' },
  { id: 'leadership', label: 'Leadership', index: '08' },
  { id: 'certifications', label: 'Certifications', index: '09' },
  { id: 'writing', label: 'Writing', index: '10' },
  { id: 'off-the-clock', label: 'Off the Clock', index: '11' },
  { id: 'testimonials', label: 'Testimonials', index: '12' },
  { id: 'contact', label: 'Contact', index: '13' },
] as const;

export const PRIMARY_NAV_IDS = [
  'about',
  'education',
  'projects',
  'writing',
  'off-the-clock',
] as const;

export interface EducationItem {
  id: string;
  degree: string;
  shortCode: string;
  institution: string;
  group: string;
  gpa: string;
  year: string;
  note: string;
  transcriptLink: string;
  certificateLink: string;
}

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'hsc-2024',
    shortCode: 'HSC',
    degree: 'Higher Secondary Certificate',
    institution: 'Sunamganj Government College',
    group: 'Science',
    gpa: '5.00 / 5.00',
    year: '2024',
    note: 'Completed higher secondary education in Science with full GPA, strengthening foundations in Mathematics, Physics, and analytical problem-solving.',
    transcriptLink: '', // Private by default — editable for approved admission portals
    certificateLink: '',
  },
  {
    id: 'ssc-2022',
    shortCode: 'SSC',
    degree: 'Secondary School Certificate',
    institution: 'Hajee Konu Miah High School & College',
    group: 'Science',
    gpa: '5.00 / 5.00',
    year: '2022',
    note: 'Completed secondary education in Science with full GPA, building early academic discipline and curiosity toward computing and quantitative reasoning.',
    transcriptLink: '',
    certificateLink: '',
  },
];

export type AchievementCategory =
  | 'All'
  | 'Academic Achievements'
  | 'Academic Distinctions'
  | 'Awards and Recognition'
  | 'Competitions'
  | 'Leadership Recognition'
  | 'Other Verified Accomplishments';

export interface AchievementItem {
  id: string;
  title: string;
  category: Exclude<AchievementCategory, 'All'>;
  organization: string;
  date: string;
  description: string;
  evidenceLabel: string;
  documentUrl: string;
  verified: boolean;
}

export const ACHIEVEMENT_CATEGORIES: AchievementCategory[] = [
  'All',
  'Academic Achievements',
  'Academic Distinctions',
  'Awards and Recognition',
  'Competitions',
  'Leadership Recognition',
  'Other Verified Accomplishments',
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'hsc-gpa',
    title: 'GPA 5.00 in Higher Secondary Certificate (Science)',
    category: 'Academic Achievements',
    organization: 'Sunamganj Government College',
    date: '2024',
    description:
      'Achieved the highest grade point average of 5.00 out of 5.00 in the HSC Science examination.',
    evidenceLabel: 'Academic transcript available privately upon formal admission request',
    documentUrl: '',
    verified: true,
  },
  {
    id: 'ssc-gpa',
    title: 'GPA 5.00 in Secondary School Certificate (Science)',
    category: 'Academic Achievements',
    organization: 'Hajee Konu Miah High School & College',
    date: '2022',
    description:
      'Achieved the highest grade point average of 5.00 out of 5.00 in the SSC Science examination.',
    evidenceLabel: 'Academic transcript available privately upon formal admission request',
    documentUrl: '',
    verified: true,
  },
  {
    id: 'slot-distinction',
    title: '[ADD_ACADEMIC_DISTINCTION]',
    category: 'Academic Distinctions',
    organization: '[ISSUING_ORGANIZATION]',
    date: '[ADD_DATE]',
    description: 'Editable slot reserved for verified academic distinctions, scholarships, or honor rolls.',
    evidenceLabel: '[ADD_SUPPORTING_EVIDENCE]',
    documentUrl: '',
    verified: false,
  },
  {
    id: 'slot-award',
    title: '[ADD_AWARD_OR_RECOGNITION]',
    category: 'Awards and Recognition',
    organization: '[ISSUING_ORGANIZATION]',
    date: '[ADD_DATE]',
    description: 'Editable slot reserved for verified awards or institutional recognition.',
    evidenceLabel: '[ADD_CERTIFICATE_LINK]',
    documentUrl: '',
    verified: false,
  },
  {
    id: 'slot-competition',
    title: '[ADD_COMPETITION_RESULT]',
    category: 'Competitions',
    organization: '[ORGANIZING_BODY]',
    date: '[ADD_DATE]',
    description: 'Editable slot reserved for verified olympiad, design, or programming competition participation.',
    evidenceLabel: '[ADD_SUPPORTING_EVIDENCE]',
    documentUrl: '',
    verified: false,
  },
  {
    id: 'slot-leadership',
    title: '[ADD_LEADERSHIP_RECOGNITION]',
    category: 'Leadership Recognition',
    organization: 'Kishorkonto Pathok Forum, Sunamganj',
    date: '[ADD_DATE]',
    description: 'Editable slot reserved for verified letters of appreciation or organizational certificates.',
    evidenceLabel: '[ADD_LEADERSHIP_EVIDENCE_PDF]',
    documentUrl: '',
    verified: false,
  },
];

export type SkillVerification = 'Verified' | 'Active Focus' | 'Editable' | 'Exploring';

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  summary: string;
  items: {
    name: string;
    status: SkillVerification;
    note: string;
  }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend-development',
    index: '01',
    title: 'Frontend Development',
    summary: 'Building responsive and interactive web experiences.',
    items: [
      {
        name: 'HTML5',
        status: 'Verified',
        note: 'Semantic page structure across 4 live web builds',
      },
      {
        name: 'CSS3',
        status: 'Verified',
        note: 'Modern Grid, Flexbox, custom properties, and motion',
      },
      {
        name: 'JavaScript',
        status: 'Active Focus',
        note: 'DOM interactivity, state handling, and UI behaviour',
      },
      {
        name: 'Responsive Web Design',
        status: 'Verified',
        note: 'Fluid layouts adapted for desktop, tablet, and mobile',
      },
      {
        name: 'Frontend Development',
        status: 'Verified',
        note: 'End-to-end static and interactive site implementation',
      },
    ],
  },
  {
    id: 'graphic-brand-design',
    index: '02',
    title: 'Graphic & Brand Design',
    summary: 'Creating distinctive visual identities and digital brand experiences.',
    items: [
      {
        name: 'Logo Design',
        status: 'Verified',
        note: 'Geometric marks and memorable brand monograms',
      },
      {
        name: 'Brand Identity Design',
        status: 'Verified',
        note: 'Cohesive colour systems, typography, and identity boards',
      },
      {
        name: 'Graphic Design',
        status: 'Verified',
        note: 'Visual communication, composition, and collateral',
      },
      {
        name: 'Adobe Photoshop',
        status: 'Active Focus',
        note: 'Mockups, image compositing, and raster refinement',
      },
      {
        name: 'Adobe Illustrator',
        status: 'Active Focus',
        note: 'Vector logos, brand marks, and scalable identity assets',
      },
    ],
  },
  {
    id: 'web-ui-design',
    index: '03',
    title: 'Web & UI Design',
    summary: 'Designing modern, functional and user-friendly digital interfaces.',
    items: [
      {
        name: 'Web Design',
        status: 'Verified',
        note: 'Editorial multi-section websites and landing pages',
      },
      {
        name: 'UI Design',
        status: 'Active Focus',
        note: 'Structured component systems and readable hierarchies',
      },
      {
        name: 'Visual Design',
        status: 'Verified',
        note: 'Typography pairing, contrast balance, and colour discipline',
      },
      {
        name: 'Layout Design',
        status: 'Verified',
        note: 'Balanced grid proportions and deliberate whitespace',
      },
      {
        name: 'Interface Design',
        status: 'Active Focus',
        note: 'Intuitive navigation, states, and interactive feedback',
      },
    ],
  },
  {
    id: 'tools-technologies',
    index: '04',
    title: 'Tools & Technologies',
    summary: 'Tools supporting my creative and development workflow.',
    items: [
      {
        name: 'Git',
        status: 'Active Focus',
        note: 'Version control and project history tracking',
      },
      {
        name: 'GitHub',
        status: 'Verified',
        note: 'Repository hosting and open project workflows',
      },
      {
        name: 'Vercel',
        status: 'Verified',
        note: 'Deploying and hosting all 4 live web builds',
      },
      {
        name: 'Visual Studio Code',
        status: 'Active Focus',
        note: 'Primary editor for frontend and study coding',
      },
      {
        name: 'CapCut',
        status: 'Editable',
        note: 'Editable slot — confirm video editing usage if applicable',
      },
      {
        name: 'Microsoft Office',
        status: 'Active Focus',
        note: 'Academic documents, spreadsheets, and presentations',
      },
    ],
  },
];

export const CURRENTLY_EXPLORING = [
  {
    name: 'Python',
    focus: 'Programming Fundamentals',
    description: 'Building structured logic, syntax fluency, and problem-solving habits ahead of undergraduate CS.',
  },
  {
    name: 'Cybersecurity',
    focus: 'Systems & Security Foundations',
    description: 'Learning core concepts around privacy, defensive thinking, and how resilient web systems stay protected.',
  },
];

export const FUTURE_LEARNING_INTERESTS = [
  {
    title: 'Artificial Intelligence',
    description: 'Exploring how algorithms, mathematics, and data combine to model intelligent behavior.',
  },
  {
    title: 'C Programming',
    focus: 'Foundational Study',
    description: 'Practicing structured programming concepts and memory-aware problem solving for CS readiness.',
  },
  {
    title: 'Software Engineering',
    description: 'Learning how to architect reliable, maintainable, and human-centered software at scale.',
  },
];

export type ProjectId =
  | 'pixelhub-design'
  | 'futuristic-software-design'
  | 'vyfit-design'
  | 'coffee-brand-design'
  | 'pixelhub-web'
  | 'nrnloop-web'
  | 'vyfit-web'
  | 'nexora-coffee-web';

export interface ProjectItem {
  id: ProjectId;
  discipline: 'design' | 'web';
  title: string;
  category: string;
  description: string;
  technologies: string[];
  palette: string[];
  primaryUrl: string;
  primaryLabel: string;
  repoUrl: string;
  inspectionNote: string;
  altText: string;
}

export const GRAPHIC_DESIGN_PROJECTS: ProjectItem[] = [
  {
    id: 'pixelhub-design',
    discipline: 'design',
    title: 'PIXELHUB',
    category: 'Brand Identity / Visual Branding',
    description:
      'Complete brand identity exploration for a multi-zone digital lounge bringing gaming, workspace, digital services, coffee, and community together.',
    technologies: ['Brand Identity', 'Visual System', 'Color Direction'],
    palette: ['#101828', '#38fadb', '#426bff', '#fc0ef5'],
    primaryUrl:
      'https://www.behance.net/gallery/260302905/PIXELHUB-Complete-Brand-Identity-Visual-Branding',
    primaryLabel: 'View on Behance',
    repoUrl: '',
    inspectionNote:
      'Behance gallery page returned HTTP 400 to automated inspection. Visual identity preview uses the verified color system (#101828, #38fadb, #426bff, #fc0ef5) and Space Grotesk typography directly confirmed on the live PIXELHUB website.',
    altText:
      'PIXELHUB brand identity board featuring deep navy surfaces, Space Grotesk wordmark, and cyan, electric blue, and magenta accent palette.',
  },
  {
    id: 'futuristic-software-design',
    discipline: 'design',
    title: 'Futuristic Software Technology',
    category: 'Technology Brand Identity',
    description:
      'Modern technology brand identity study emphasizing crisp architectural typography, dark neutral contrast, and high-visibility technical accents.',
    technologies: ['Technology Branding', 'Typography', 'Identity Grid'],
    palette: ['#101820', '#222e38', '#b6f23a', '#f4f7f5'],
    primaryUrl:
      'https://www.behance.net/gallery/260204831/Futuristic-Software-Technology-Brand-Identity',
    primaryLabel: 'View on Behance',
    repoUrl: '',
    inspectionNote:
      'Behance gallery page returned HTTP 400 to automated inspection. Preview reflects the verified software agency aesthetic (#101820, #222e38, #b6f23a) confirmed on the companion NRNLOOP deployment; replace with exported Behance slides when available.',
    altText:
      'Futuristic Software Technology brand identity preview with matte obsidian background, slate grid planes, and electric lime geometric markings.',
  },
  {
    id: 'vyfit-design',
    discipline: 'design',
    title: 'VYFIT',
    category: 'Fitness Club Branding',
    description:
      'Visual identity concept for a contemporary fitness club pairing deep botanical green with warm cream surfaces and disciplined amber highlights.',
    technologies: ['Logo Concept', 'Print Collateral', 'Visual Identity'],
    palette: ['#0B3D2E', '#F59E0B', '#F8F6ED', '#1F1F1F'],
    primaryUrl:
      'https://www.behance.net/gallery/260169183/VYFIT-Fitness-Club-Branding-Visual-Identity',
    primaryLabel: 'View on Behance',
    repoUrl: '',
    inspectionNote:
      'Behance gallery page returned HTTP 400 to automated inspection. Preview uses the verified palette (#0B3D2E, #F59E0B, #F8F6ED) and Montserrat typography extracted directly from the live VYFIT website.',
    altText:
      'VYFIT fitness club branding board combining deep forest green, warm cream stationery layout, and amber gold geometric highlights.',
  },
  {
    id: 'coffee-brand-design',
    discipline: 'design',
    title: 'Coffee Brand Identity',
    category: 'Branding / Packaging Design',
    description:
      'Packaging and visual identity exploration for a specialty coffee brand balancing calm off-white space with deep emerald-teal roast accents.',
    technologies: ['Packaging Design', 'Brand Identity', 'Label System'],
    palette: ['#0b3935', '#138d83', '#fafaf7', '#101714'],
    primaryUrl:
      'https://www.behance.net/gallery/260130989/Coffee-Brand-Identity-Packaging-Design',
    primaryLabel: 'View on Behance',
    repoUrl: '',
    inspectionNote:
      'Behance gallery page returned HTTP 400 to automated inspection. Preview uses the verified palette (#0b3935, #138d83, #fafaf7) and Manrope/DM Sans pairing confirmed on the live NEXORA COFFEE website.',
    altText:
      'Coffee brand packaging identity board showcasing deep teal-green sleeve design, warm ivory label composition, and minimal geometric marks.',
  },
];

export const WEB_DEVELOPMENT_PROJECTS: ProjectItem[] = [
  {
    id: 'pixelhub-web',
    discipline: 'web',
    title: 'PIXELHUB',
    category: 'Multi-Section Brand Website',
    description:
      'Responsive website uniting gaming, console, workspace, digital services, cafe, and community sections with Space Grotesk display typography.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    palette: ['#101828', '#0b1220', '#38fadb', '#426bff'],
    primaryUrl: 'https://pixelhub-bynaeemur.vercel.app/',
    primaryLabel: 'Live Preview',
    repoUrl: '[EDITABLE_GITHUB_REPOSITORY_URL]',
    inspectionNote:
      'Verified live HTML/CSS/JS source: title "Where Digital Life Begins | PIXELHUB", nav items (Home, About, Gaming, Console, Workspace, Digital, Cafe), style.css, script.js, Space Grotesk & Inter.',
    altText:
      'Browser mockup of the live PIXELHUB homepage showing dark navy background, navigation links, and headline Where digital life begins.',
  },
  {
    id: 'nrnloop-web',
    discipline: 'web',
    title: 'NRNLOOP',
    category: 'Software Agency Website',
    description:
      'Clean technology agency website outlining web, mobile app, and custom software development services with sharp lime accents and mono labels.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    palette: ['#101820', '#222e38', '#b6f23a', '#f4f7f5'],
    primaryUrl: 'https://nrnloop.vercel.app/',
    primaryLabel: 'Live Preview',
    repoUrl: '[EDITABLE_GITHUB_REPOSITORY_URL]',
    inspectionNote:
      'Verified live HTML/CSS/JS source: title "We Engineer What\'s Next | NRNLOOP", services (Web, App, Software Development), css/style.css, js/main.js, Space Grotesk, Inter, DM Mono.',
    altText:
      'Browser mockup of the live NRNLOOP website displaying dark slate interface, lime accents, headline We engineer what\'s next, and three service rows.',
  },
  {
    id: 'vyfit-web',
    discipline: 'web',
    title: 'VYFIT',
    category: 'Fitness Club Website',
    description:
      'Multi-page fitness club site featuring dedicated Home, About, Membership, Classes, Trainers, and Contact pages built with forest green and cream contrast.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    palette: ['#0B3D2E', '#F8F6ED', '#F59E0B', '#1F1F1F'],
    primaryUrl: 'https://vyfit-naeemur.vercel.app/',
    primaryLabel: 'Live Preview',
    repoUrl: '[EDITABLE_GITHUB_REPOSITORY_URL]',
    inspectionNote:
      'Verified live HTML/CSS/JS source: title "Home | VYFIT Fitness Club", nav items (Home, About, Membership, Classes, Trainers, Contact), css/style.css, js/script.js, Montserrat & Poppins.',
    altText:
      'Browser mockup of the live VYFIT Fitness Club homepage featuring warm cream and deep green styling with headline Build your stronger self.',
  },
  {
    id: 'nexora-coffee-web',
    discipline: 'web',
    title: 'NEXORA COFFEE',
    category: 'Specialty Coffee Website',
    description:
      'Editorial specialty coffee storefront concept featuring an announcement bar, signature roast showcase, menu, shop, and about sections.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    palette: ['#fafaf7', '#0b3935', '#087d76', '#101714'],
    primaryUrl: 'https://nexora-caffee.vercel.app/',
    primaryLabel: 'Live Preview',
    repoUrl: '[EDITABLE_GITHUB_REPOSITORY_URL]',
    inspectionNote:
      'Verified live HTML/CSS/JS source: title "NEXORA COFFEE — Dream Bigger, Brew Better.", nav items (Home, Our Coffee, Menu, Shop, About, Contact), style.css, script.js, Manrope & DM Sans.',
    altText:
      'Browser mockup of the live NEXORA COFFEE homepage featuring off-white canvas, deep teal-green branding, announcement strip, and headline Dream Bigger, Brew Better.',
  },
];

export interface OpenSourceRepoSlot {
  id: string;
  name: string;
  description: string;
  languages: string;
  status: string;
  url: string;
  isPlaceholder: boolean;
}

export const OPEN_SOURCE_REPOS: OpenSourceRepoSlot[] = [
  {
    id: 'repo-slot-1',
    name: '[ADD_REPOSITORY_NAME_1]',
    description: 'Editable slot for a published GitHub repository once made public (e.g., PIXELHUB or NRNLOOP source code).',
    languages: 'HTML5 · CSS3 · JavaScript',
    status: 'Awaiting Public Link',
    url: '',
    isPlaceholder: true,
  },
  {
    id: 'repo-slot-2',
    name: '[ADD_REPOSITORY_NAME_2]',
    description: 'Editable slot for Python or C foundational programming exercises and study notebooks.',
    languages: 'Python · C',
    status: 'Planned Study Archive',
    url: '',
    isPlaceholder: true,
  },
  {
    id: 'repo-slot-3',
    name: '[ADD_REPOSITORY_NAME_3]',
    description: 'Editable slot for reusable responsive front-end layout templates and accessibility practice.',
    languages: 'HTML5 · CSS3 · JavaScript',
    status: 'Planned Open Practice',
    url: '',
    isPlaceholder: true,
  },
];

export const LEADERSHIP_DATA = {
  organization: 'Kishorkonto Pathok Forum, Sunamganj',
  role: 'Core Member / Organizer',
  period: '[ADD_ACTIVE_PERIOD]',
  summary:
    'Contributing to community-led educational initiatives aimed at supporting young learners across Sunamganj through organized scholarship programme operations.',
  responsibilities: [
    'Supporting scholarship programme activities for students in classes 1–10.',
    'Assisting with question preparation and academic material coordination.',
    'Coordinating programme activities alongside fellow organizers and volunteers.',
    'Supporting examination-related processes to maintain fair, organized sessions.',
    'Assisting with result-related activities and timely record organization.',
    'Contributing to accessible educational opportunities for students in the community.',
  ],
  pdfDocument: {
    title: 'Leadership & Community Contribution Evidence',
    description:
      'Supporting verification document (letter, certificate, or programme summary) confirming involvement with Kishorkonto Pathok Forum, Sunamganj.',
    filePath: '', // Editable: set e.g. '/documents/leadership-evidence.pdf'
    placeholderPath: '[ADD_LEADERSHIP_EVIDENCE_PDF]',
  },
};

export type CertificationCategory =
  | 'All'
  | 'Programming Certifications'
  | 'Web Development Courses'
  | 'Technical Workshops'
  | 'English Language Proficiency'
  | 'Online Learning Programmes'
  | 'Other Verified Courses';

export interface CertificationItem {
  id: string;
  title: string;
  category: Exclude<CertificationCategory, 'All'>;
  organization: string;
  date: string;
  description: string;
  credentialUrl: string;
  verified: boolean;
}

export const CERTIFICATION_CATEGORIES: CertificationCategory[] = [
  'All',
  'Programming Certifications',
  'Web Development Courses',
  'Technical Workshops',
  'English Language Proficiency',
  'Online Learning Programmes',
  'Other Verified Courses',
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-prog',
    title: '[ADD_PROGRAMMING_CERTIFICATE]',
    category: 'Programming Certifications',
    organization: '[ISSUING_ORGANIZATION]',
    date: '[ADD_COMPLETION_DATE]',
    description: 'Placeholder for a verified Python, C, or foundational Computer Science course certificate.',
    credentialUrl: '',
    verified: false,
  },
  {
    id: 'cert-web',
    title: '[ADD_WEB_DEVELOPMENT_COURSE]',
    category: 'Web Development Courses',
    organization: '[ISSUING_ORGANIZATION]',
    date: '[ADD_COMPLETION_DATE]',
    description: 'Placeholder for a completed HTML, CSS, JavaScript, or front-end curriculum certificate.',
    credentialUrl: '',
    verified: false,
  },
  {
    id: 'cert-english',
    title: '[ADD_ENGLISH_PROFICIENCY_TEST]',
    category: 'English Language Proficiency',
    organization: '[TEST_PROVIDER_E.G._IELTS]',
    date: '[ADD_COMPLETION_DATE]',
    description: 'Placeholder for official English proficiency score report or certification for international applications.',
    credentialUrl: '',
    verified: false,
  },
  {
    id: 'cert-workshop',
    title: '[ADD_TECHNICAL_WORKSHOP]',
    category: 'Technical Workshops',
    organization: '[HOST_INSTITUTION]',
    date: '[ADD_COMPLETION_DATE]',
    description: 'Placeholder for verified attendance in coding workshops, design seminars, or cybersecurity sessions.',
    credentialUrl: '',
    verified: false,
  },
];

export const LITERARY_CONTRIBUTION = {
  type: 'Existing Literary Contribution',
  title: 'Original Poem — College Annual Publication',
  publicationContext: 'Published in the annual publication of my college.',
  publicationLink: '', // Editable: [PUBLICATION_LINK]
  placeholderLabel: '[PUBLICATION_LINK]',
  note: 'Poem title, exact publication date, and archived issue link can be added here once confirmed from the printed college edition.',
};

export interface PersonalMomentItem {
  id: string;
  category: string;
  title: string;
  caption: string;
  locationOrDate: string;
  imageSrc: string; // Editable: supply real personal photo path
  altText: string;
  aspectClass: string;
}

export const OFF_THE_CLOCK_DATA = {
  heading: 'Off the Clock',
  subheading: 'Beyond the Screen.',
  intro:
    'A quiet corner for creative observations, everyday interests, and things I enjoy outside coursework and technical projects. All personal photos, music, and notes remain editable so only genuine moments appear here.',
  moments: [
    {
      id: 'moment-nature',
      category: 'Nature Photography',
      title: '[ADD_PERSONAL_PHOTO_01]',
      caption: 'Reserved for an original photograph from outdoors or quiet scenery around Sylhet.',
      locationOrDate: '[ADD_LOCATION_OR_DATE]',
      imageSrc: '',
      altText: 'Editable slot for a personal nature photograph.',
      aspectClass: 'md:col-span-7 aspect-[16/10]',
    },
    {
      id: 'moment-everyday',
      category: 'Everyday Observations',
      title: '[ADD_PERSONAL_PHOTO_02]',
      caption: 'Reserved for light, architecture, books, or everyday moments worth remembering.',
      locationOrDate: '[ADD_LOCATION_OR_DATE]',
      imageSrc: '',
      altText: 'Editable slot for an everyday observation photograph.',
      aspectClass: 'md:col-span-5 aspect-[4/5] md:aspect-auto md:h-full',
    },
    {
      id: 'moment-travel',
      category: 'Travel Moments',
      title: '[ADD_PERSONAL_PHOTO_03]',
      caption: 'Reserved for personal trips, places visited, or memorable stops.',
      locationOrDate: '[ADD_LOCATION_OR_DATE]',
      imageSrc: '',
      altText: 'Editable slot for a travel moment photograph.',
      aspectClass: 'md:col-span-5 aspect-[4/3]',
    },
    {
      id: 'moment-creative',
      category: 'Creative Visual Experiments',
      title: '[ADD_PERSONAL_PHOTO_04]',
      caption: 'Reserved for sketches, typography studies, or visual drafts made for curiosity.',
      locationOrDate: '[ADD_DATE]',
      imageSrc: '',
      altText: 'Editable slot for a creative visual experiment.',
      aspectClass: 'md:col-span-7 aspect-[16/10]',
    },
  ] as PersonalMomentItem[],
  enjoyments: [
    {
      title: 'Creative Exploration',
      note: 'Experimenting with visual branding, typography, and layout composition.',
      verified: true,
    },
    {
      title: 'Continuous Learning',
      note: 'Exploring new ideas across science, mathematics, and digital craft.',
      verified: true,
    },
    {
      title: 'Technology Discovery',
      note: 'Following how modern web tools, AI, and security concepts shape everyday software.',
      verified: true,
    },
    {
      title: '[ADD_PERSONAL_HOBBY]',
      note: 'Editable slot for a confirmed reading habit, sport, or personal pastime.',
      verified: false,
    },
  ],
  musicSlots: [
    {
      id: 'music-1',
      label: 'Favourite Album',
      value: '[ADD_FAVOURITE_ALBUM]',
      meta: '[ADD_ARTIST_OR_YEAR]',
    },
    {
      id: 'music-2',
      label: 'Favourite Artist',
      value: '[ADD_FAVOURITE_ARTIST]',
      meta: '[ADD_GENRE]',
    },
    {
      id: 'music-3',
      label: 'Current Listening Discovery',
      value: '[ADD_RECENT_TRACK_OR_PLAYLIST]',
      meta: '[ADD_DISCOVERY_NOTE]',
    },
  ],
  curiosityNotes: [
    {
      id: 'curiosity-1',
      label: '01 · Exploring',
      title: '[ADD_CURIOSITY_TOPIC_01]',
      note: 'A flexible note for an interesting article, book chapter, or concept discovered outside Computer Science.',
    },
    {
      id: 'curiosity-2',
      label: '02 · Experiment',
      title: '[ADD_CURIOSITY_TOPIC_02]',
      note: 'Space for a small creative sketch, side observation, or visual study.',
    },
    {
      id: 'curiosity-3',
      label: '03 · Observation',
      title: '[ADD_CURIOSITY_TOPIC_03]',
      note: 'Space for a thoughtful personal reflection you want to share with readers.',
    },
  ],
};

export interface CreativeVaultItem {
  id: 'design' | 'code' | 'notes' | 'experiments';
  title: string;
  description: string;
  url: string; // Configurable destination URL; leave empty to hide link action
  linkLabel: string;
  placeholderLabel?: string;
}

export const CREATIVE_VAULT_ITEMS: CreativeVaultItem[] = [
  {
    id: 'design',
    title: 'Design Resources',
    description: 'Creative experiments, brand identity explorations, and visual design work.',
    url: 'https://www.behance.net/md_naeemur1145',
    linkLabel: 'Explore on Behance',
  },
  {
    id: 'code',
    title: 'Code & Projects',
    description: 'Development projects, front-end builds, and technical explorations.',
    url: 'https://github.com/isn71400-pixel',
    linkLabel: 'Visit GitHub',
  },
  {
    id: 'notes',
    title: 'Learning Notes',
    description: 'Programming, Computer Science fundamentals, and personal study drafts.',
    url: '#writing',
    linkLabel: 'Read Drafts',
  },
  {
    id: 'experiments',
    title: 'Experiments',
    description: 'Ideas, early prototypes, and creative concepts currently being explored.',
    url: '', // Editable: add URL when published
    linkLabel: '',
    placeholderLabel: '[ADD_EXPERIMENTS_URL]',
  },
];

export type TestimonialCategoryId =
  | 'graphic-design-clients'
  | 'website-clients'
  | 'project-collaborators';

export type TestimonialFilter = 'all' | TestimonialCategoryId;

export interface TestimonialCategoryMeta {
  id: TestimonialCategoryId;
  index: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  accentHex: string;
  accentDarkHex: string;
}

export interface TestimonialItem {
  id: string;
  categoryId: TestimonialCategoryId;
  initials: string;
  name: string;
  role: string;
  organization: string;
  country: string;
  quote: string;
  serviceOrProject: string;
  avatarSrc: string; // Editable: add approved client/collaborator portrait URL when available
  isDemo: boolean;
}

export const TESTIMONIAL_CATEGORY_META: TestimonialCategoryMeta[] = [
  {
    id: 'graphic-design-clients',
    index: '01',
    title: 'Graphic Design Clients',
    shortTitle: 'Graphic Design',
    subtitle:
      'Editable demonstration profiles for logo design, brand identity, social media, and visual communication engagements.',
    accentHex: '#0F766E',
    accentDarkHex: '#2DD4BF',
  },
  {
    id: 'website-clients',
    index: '02',
    title: 'Website Clients',
    shortTitle: 'Website Clients',
    subtitle:
      'Editable demonstration profiles for website design, frontend development, responsive builds, and UI customisation.',
    accentHex: '#2563EB',
    accentDarkHex: '#60A5FA',
  },
  {
    id: 'project-collaborators',
    index: '03',
    title: 'Project Collaborators',
    shortTitle: 'Collaborators',
    subtitle:
      'Editable demonstration profiles for creative, technical, and organisational teamwork reflections.',
    accentHex: '#6D28D9',
    accentDarkHex: '#A78BFA',
  },
];

/**
 * 15 FICTIONAL / EDITABLE DEMONSTRATION TESTIMONIAL ENTRIES.
 * IMPORTANT: None of the names, roles, companies, countries, or quotes below
 * represent real clients, employers, or genuine endorsements. Replace every
 * entry marked `isDemo: true` with verified, approved feedback before
 * publishing this section as live social proof.
 */
export const TESTIMONIALS: TestimonialItem[] = [
  // ---------------- CATEGORY 01 — GRAPHIC DESIGN CLIENTS (5) ----------------
  {
    id: 'gd-01',
    categoryId: 'graphic-design-clients',
    initials: 'D1',
    name: '[Demo Profile 01 — Logo Client]',
    role: '[Role / Designation]',
    organization: '[Sample Brand / Company]',
    country: '[Country Placeholder]',
    quote:
      'Demonstration placeholder text: Replace with real client feedback describing clarity, originality, and responsiveness during a logo design commission.',
    serviceOrProject: 'Logo Design',
    avatarSrc: '',
    isDemo: true,
  },
  {
    id: 'gd-02',
    categoryId: 'graphic-design-clients',
    initials: 'D2',
    name: '[Demo Profile 02 — Brand Client]',
    role: '[Role / Designation]',
    organization: '[Sample Brand / Studio]',
    country: '[Country Placeholder]',
    quote:
      'Demonstration placeholder text: Add genuine remarks about how colour direction, typography, and visual guidelines brought consistency to a brand identity.',
    serviceOrProject: 'Brand Identity',
    avatarSrc: '',
    isDemo: true,
  },
  {
    id: 'gd-03',
    categoryId: 'graphic-design-clients',
    initials: 'D3',
    name: '[Demo Profile 03 — Graphic Client]',
    role: '[Role / Designation]',
    organization: '[Sample Organisation]',
    country: '[Country Placeholder]',
    quote:
      'Demonstration placeholder text: Share approved feedback regarding layout quality, attention to brief, and final print or digital graphics delivery.',
    serviceOrProject: 'Graphic Design',
    avatarSrc: '',
    isDemo: true,
  },
  {
    id: 'gd-04',
    categoryId: 'graphic-design-clients',
    initials: 'D4',
    name: '[Demo Profile 04 — Social Media Client]',
    role: '[Role / Designation]',
    organization: '[Sample Creator / Team]',
    country: '[Country Placeholder]',
    quote:
      'Demonstration placeholder text: Reserve for honest client feedback about social media visual consistency, turnaround, and campaign templates.',
    serviceOrProject: 'Social Media Design',
    avatarSrc: '',
    isDemo: true,
  },
  {
    id: 'gd-05',
    categoryId: 'graphic-design-clients',
    initials: 'D5',
    name: '[Demo Profile 05 — Visual Comm. Client]',
    role: '[Role / Designation]',
    organization: '[Sample Initiative / Firm]',
    country: '[Country Placeholder]',
    quote:
      'Demonstration placeholder text: Replace with a real statement explaining how visual communication assets simplified complex ideas for an audience.',
    serviceOrProject: 'Visual Communication',
    avatarSrc: '',
    isDemo: true,
  },

  // ---------------- CATEGORY 02 — WEBSITE CLIENTS (5) ----------------
  {
    id: 'web-01',
    categoryId: 'website-clients',
    initials: 'W1',
    name: '[Demo Profile 06 — Web Design Client]',
    role: '[Role / Designation]',
    organization: '[Sample Business / Brand]',
    country: '[Country Placeholder]',
    quote:
      'Demonstration placeholder text: Replace with verified feedback describing layout structure, visual hierarchy, and collaboration on a website design.',
    serviceOrProject: 'Website Design',
    avatarSrc: '',
    isDemo: true,
  },
  {
    id: 'web-02',
    categoryId: 'website-clients',
    initials: 'W2',
    name: '[Demo Profile 07 — Frontend Client]',
    role: '[Role / Designation]',
    organization: '[Sample Startup / Team]',
    country: '[Country Placeholder]',
    quote:
      'Demonstration placeholder text: Add genuine commentary about clean HTML/CSS/JavaScript implementation, interaction smoothness, and delivery reliability.',
    serviceOrProject: 'Frontend Development',
    avatarSrc: '',
    isDemo: true,
  },
  {
    id: 'web-03',
    categoryId: 'website-clients',
    initials: 'W3',
    name: '[Demo Profile 08 — Responsive Web Client]',
    role: '[Role / Designation]',
    organization: '[Sample Organisation]',
    country: '[Country Placeholder]',
    quote:
      'Demonstration placeholder text: Share approved feedback on how seamlessly the finished site adapted across mobile phones, tablets, and desktops.',
    serviceOrProject: 'Responsive Web Design',
    avatarSrc: '',
    isDemo: true,
  },
  {
    id: 'web-04',
    categoryId: 'website-clients',
    initials: 'W4',
    name: '[Demo Profile 09 — UI Client]',
    role: '[Role / Designation]',
    organization: '[Sample Product / Studio]',
    country: '[Country Placeholder]',
    quote:
      'Demonstration placeholder text: Replace with real reflections on interface clarity, component consistency, typography, and usability refinements.',
    serviceOrProject: 'UI Design',
    avatarSrc: '',
    isDemo: true,
  },
  {
    id: 'web-05',
    categoryId: 'website-clients',
    initials: 'W5',
    name: '[Demo Profile 10 — Customisation Client]',
    role: '[Role / Designation]',
    organization: '[Sample Small Business]',
    country: '[Country Placeholder]',
    quote:
      'Demonstration placeholder text: Reserve for honest client remarks about quick website updates, section refinements, and clear handoff support.',
    serviceOrProject: 'Website Customisation',
    avatarSrc: '',
    isDemo: true,
  },

  // ---------------- CATEGORY 03 — PROJECT COLLABORATORS (5) ----------------
  {
    id: 'col-01',
    categoryId: 'project-collaborators',
    initials: 'C1',
    name: '[Demo Profile 11 — Creative Partner]',
    role: '[Role / Designation]',
    organization: '[Sample Project / Collective]',
    country: '[Country Placeholder]',
    quote:
      'Demonstration placeholder text: Replace with genuine peer feedback highlighting idea exchange, openness to critique, and creative partnership.',
    serviceOrProject: 'Creative Collaboration',
    avatarSrc: '',
    isDemo: true,
  },
  {
    id: 'col-02',
    categoryId: 'project-collaborators',
    initials: 'C2',
    name: '[Demo Profile 12 — Team Member]',
    role: '[Role / Designation]',
    organization: '[Sample Student / Tech Team]',
    country: '[Country Placeholder]',
    quote:
      'Demonstration placeholder text: Add approved reflections on dependability, supporting teammates, and contributing constructively under shared goals.',
    serviceOrProject: 'Teamwork',
    avatarSrc: '',
    isDemo: true,
  },
  {
    id: 'col-03',
    categoryId: 'project-collaborators',
    initials: 'C3',
    name: '[Demo Profile 13 — Programme Co-organiser]',
    role: '[Role / Designation]',
    organization: '[Sample Forum / Organisation]',
    country: '[Country Placeholder]',
    quote:
      'Demonstration placeholder text: Share real commentary on organising tasks, tracking schedules, and keeping collaborative initiatives moving smoothly.',
    serviceOrProject: 'Project Coordination',
    avatarSrc: '',
    isDemo: true,
  },
  {
    id: 'col-04',
    categoryId: 'project-collaborators',
    initials: 'C4',
    name: '[Demo Profile 14 — Collaboration Peer]',
    role: '[Role / Designation]',
    organization: '[Sample Studio / Institution]',
    country: '[Country Placeholder]',
    quote:
      'Demonstration placeholder text: Replace with authentic remarks about clear written updates, active listening, and timely project communication.',
    serviceOrProject: 'Communication',
    avatarSrc: '',
    isDemo: true,
  },
  {
    id: 'col-05',
    categoryId: 'project-collaborators',
    initials: 'C5',
    name: '[Demo Profile 15 — Technical Collaborator]',
    role: '[Role / Designation]',
    organization: '[Sample Study / Dev Group]',
    country: '[Country Placeholder]',
    quote:
      'Demonstration placeholder text: Add genuine notes describing how structured thinking and calm troubleshooting helped resolve a project challenge.',
    serviceOrProject: 'Problem Solving',
    avatarSrc: '',
    isDemo: true,
  },
];
