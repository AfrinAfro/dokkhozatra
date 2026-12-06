export interface PathwayStep {
  id: string;
  stepNumber: string;
  title: string;
  bnTitle: string;
  tagline: string;
  description: string;
  outcome: string;
  accent: 'emerald' | 'indigo' | 'amber' | 'rose';
}

export interface MissionPillar {
  id: number;
  number: string;
  title: string;
  bnTitle: string;
  category: 'learners' | 'career' | 'ecosystem';
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
  accent: string;
}

export interface InitiativeItem {
  id: string;
  tag: string;
  title: string;
  bnTag: string;
  summary: string;
  details: string;
  impactStat: string;
  location: string;
  image: string;
  featured?: boolean;
}

export const BRAND = {
  name: 'Dokkhozatra',
  bnName: 'দক্ষযাত্রা',
  sloganBn: 'আজকের শিক্ষা, আগামীর সক্ষমতা',
  sloganEn: "Today's Education, Tomorrow's Capability",
  subSloganBn: 'দক্ষতা থেকে কর্মসংস্থান',
  subSloganEn: 'Skills to Employment',
  pathwayBn: 'শিক্ষা থেকে দক্ষতা, দক্ষতা থেকে কর্মসংস্থান এবং কর্মসংস্থান থেকে আত্মনির্ভরশীলতা',
  website: 'https://www.dokkhozatra.com',
  websiteDisplay: 'www.dokkhozatra.com',
  email: 'dokkhozatra@gmail.com',
  instagramHandle: '@dokkhozatra.offical',
  instagramUrl: 'https://www.instagram.com/dokkhozatra.offical/',
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Our Pathway', href: '#pathway' },
  { label: '7 Pillars', href: '#pillars' },
  { label: 'Initiatives', href: '#initiatives' },
  { label: 'Partners', href: '#collaborate' },
  { label: 'Contact', href: '#contact' },
];

export const PATHWAY_STEPS: PathwayStep[] = [
  {
    id: 'education',
    stepNumber: '01',
    title: 'Education',
    bnTitle: 'শিক্ষা',
    tagline: 'Beyond rote memorization',
    description:
      'Reimagining institutional classrooms into interactive spaces where academic theory meets real-world problem solving.',
    outcome: 'Applied foundational knowledge',
    accent: 'indigo',
  },
  {
    id: 'skills',
    stepNumber: '02',
    title: 'Practical Skills',
    bnTitle: 'দক্ষতা',
    tagline: 'Hands-on digital & life skills',
    description:
      'Equipping youth, women, and students with market-relevant IT, communication, language, and project execution skills.',
    outcome: 'Portfolio-ready capability',
    accent: 'emerald',
  },
  {
    id: 'employment',
    stepNumber: '03',
    title: 'Employment',
    bnTitle: 'কর্মসংস্থান',
    tagline: 'Career & industry readiness',
    description:
      'Connecting trained talent with corporate mentors, industry simulations, internships, and real workplace expectations.',
    outcome: 'Day-one job readiness',
    accent: 'amber',
  },
  {
    id: 'self-reliance',
    stepNumber: '04',
    title: 'Self-Reliance',
    bnTitle: 'আত্মনির্ভরশীলতা',
    tagline: 'Entrepreneurs & changemakers',
    description:
      'Empowering confident graduates to launch ventures, lead social impact, and lift their communities sustainably.',
    outcome: 'Economic & social independence',
    accent: 'rose',
  },
];

export const CORE_VALUES = [
  {
    title: 'Practicality',
    bnTitle: 'বাস্তবমুখিতা',
    description: 'Every workshop and curriculum module is engineered for real-world execution—zero fluff, maximum application.',
    color: 'emerald',
  },
  {
    title: 'Inclusivity',
    bnTitle: 'অন্তর্ভুক্তি',
    description: 'Accessible learning designed for youth, women, and marginalized communities across urban and rural Bangladesh.',
    color: 'indigo',
  },
  {
    title: 'Youth Empowerment',
    bnTitle: 'যুব ক্ষমতায়ন',
    description: 'Built with Gen Z energy—turning passive degree holders into bold problem solvers, leaders, and builders.',
    color: 'rose',
  },
  {
    title: 'Social Impact',
    bnTitle: 'সামাজিক প্রভাব',
    description: 'Operating as a non-profit social enterprise where success is measured in livelihoods transformed, not tuition fees.',
    color: 'amber',
  },
];

export const MISSION_PILLARS: MissionPillar[] = [
  {
    id: 1,
    number: '01',
    title: 'Practical Education',
    bnTitle: 'বাস্তবমুখী শিক্ষা',
    category: 'learners',
    shortDesc: 'Connecting classroom learning directly with real-world workplace demands.',
    fullDesc:
      'We bridge the disconnect between textbook theory and modern workplace realities through project-based learning modules, case studies, and applied labs.',
    highlights: ['Project-based curricula', 'Real industry case simulations', 'Outcome-driven assessments'],
    accent: 'emerald',
  },
  {
    id: 2,
    number: '02',
    title: 'Skill Development',
    bnTitle: 'দক্ষতা উন্নয়ন',
    category: 'learners',
    shortDesc: 'Hands-on training for youth, women, and diverse communities across Bangladesh.',
    fullDesc:
      'From digital literacy and IT productivity to communication and language fluency, we run inclusive, hands-on bootcamps tailored for modern employability.',
    highlights: ['Digital & IT skills', 'Women & youth cohorts', 'Communication & language labs'],
    accent: 'indigo',
  },
  {
    id: 3,
    number: '03',
    title: 'Employment Readiness',
    bnTitle: 'কর্মসংস্থান প্রস্তুতি',
    category: 'career',
    shortDesc: 'Preparing students with real experience, portfolios, and career confidence.',
    fullDesc:
      'Students graduate with more than a certificate—they gain mock interviews, CV/portfolio clinics, workplace etiquette, and direct career guidance.',
    highlights: ['Portfolio & CV clinics', 'Mock interviews with mentors', 'Workplace readiness sprints'],
    accent: 'amber',
  },
  {
    id: 4,
    number: '04',
    title: 'Entrepreneurship Development',
    bnTitle: 'উদ্যোক্তা উন্নয়ন',
    category: 'career',
    shortDesc: 'Fostering creativity, innovation, and a resilient startup mindset.',
    fullDesc:
      'We nurture young builders to identify local problems and design sustainable ventures—supporting ideation, business modeling, and 3Zero social business principles.',
    highlights: ['Startup ideation labs', '3Zero social business ethos', 'Pitch & validation workshops'],
    accent: 'rose',
  },
  {
    id: 5,
    number: '05',
    title: 'Industry & Institutional Linkage',
    bnTitle: 'শিল্প ও প্রতিষ্ঠানের সঙ্গে সংযোগ',
    category: 'ecosystem',
    shortDesc: 'Collaborating with corporate leaders, universities, and domain experts.',
    fullDesc:
      'By uniting schools, colleges, universities, and forward-thinking companies, we co-create training pipelines that match real hiring needs.',
    highlights: ['Corporate keynote series', 'Campus-to-industry bridges', 'Expert mentorship network'],
    accent: 'cyan',
  },
  {
    id: 6,
    number: '06',
    title: 'Social Impact',
    bnTitle: 'সামাজিক প্রভাব সৃষ্টি',
    category: 'ecosystem',
    shortDesc: 'Creating equitable opportunities for underprivileged and marginalized communities.',
    fullDesc:
      'Talent is everywhere, even when opportunity is not. Our non-profit model brings practical training to underserved youth and communities at zero or minimal cost.',
    highlights: ['Underserved community drives', 'Women-focused digital inclusion', 'Grassroots outreach programs'],
    accent: 'violet',
  },
  {
    id: 7,
    number: '07',
    title: 'Teacher Development',
    bnTitle: 'শিক্ষক উন্নয়ন',
    category: 'ecosystem',
    shortDesc: 'Modernizing teaching methodologies for lasting practical impact.',
    fullDesc:
      'Transforming education starts with educators. We equip teachers with modern facilitation techniques, digital tools, and active-learning frameworks.',
    highlights: ['Modern pedagogy workshops', 'EdTech tool adoption', 'Faculty mentorship circles'],
    accent: 'teal',
  },
];

export const IMPACT_METRICS = [
  { value: '45+', label: 'Practical Workshops & Seminars', bnLabel: 'কর্মশালা ও সেমিনার' },
  { value: '3,500+', label: 'Youth & Women Empowered', bnLabel: 'প্রশিক্ষিত তরুণ-তরুণী' },
  { value: '25+', label: 'Institutional & Community Partners', bnLabel: 'সহযোগী প্রতিষ্ঠান' },
  { value: '7', label: 'Core Transformation Pillars', bnLabel: 'মূল লক্ষ্য ও স্তম্ভ' },
];

export const INITIATIVES: InitiativeItem[] = [
  {
    id: 'techbridge',
    tag: 'Flagship Initiative',
    title: 'TechBridge: Digital Awareness & IT Skills Initiative',
    bnTag: 'ডিজিটাল দক্ষতা',
    summary:
      'Hands-on digital fluency, productivity tools, AI literacy, and safe internet workshops empowering students and women to thrive in the digital economy.',
    details:
      'TechBridge is Dokkhozatra’s flagship practical technology program designed to close Bangladesh’s digital divide. Participants work hands-on with modern workspace tools, cloud collaboration, digital safety, and foundational IT workflows—transforming digital consumers into capable digital creators.',
    impactStat: '1,200+ Learners Trained',
    location: 'Dhaka & Regional Campuses',
    image: '/images/techbridge.jpg',
    featured: true,
  },
  {
    id: 'youth-3zero',
    tag: 'Youth Leadership',
    title: 'Youth Keynote & 3Zero Gatherings',
    bnTag: 'যুব সম্মেলন',
    summary:
      'High-energy Gen Z forums sparking dialogue on Zero Poverty, Zero Unemployment, and Zero Net Carbon Emission through practical youth action.',
    details:
      'Bringing together student changemakers, industry leaders, and social innovators, our Youth Keynotes & 3Zero Gatherings turn big ideas into actionable campus commitments, peer networks, and community micro-projects.',
    impactStat: '15+ Campus Forums',
    location: 'Universities & Youth Hubs',
    image: '/images/youth-summit.jpg',
  },
  {
    id: 'career-labs',
    tag: 'Career & Skills',
    title: 'Career, Language & Practical Skill Workshops',
    bnTag: 'ক্যারিয়ার প্রস্তুতি',
    summary:
      'Interactive sprints covering professional English communication, CV architecture, interview confidence, and entrepreneurial problem solving.',
    details:
      'Designed specifically for university students and fresh graduates, these interactive labs replace boring lectures with live role-plays, peer critiques, real recruiter feedback, and actionable career roadmaps.',
    impactStat: '92% Readiness Boost',
    location: 'Colleges & Community Spaces',
    image: '/images/career-workshop.jpg',
  },
  {
    id: 'institutional-collab',
    tag: 'Educators & Schools',
    title: 'Institutional & Teacher Modernization Drives',
    bnTag: 'শিক্ষক উন্নয়ন',
    summary:
      'Partnering with schools and educators to introduce activity-based learning, practical assessments, and modern classroom facilitation.',
    details:
      'We collaborate directly with school leaders and teachers to embed practical learning inside everyday classrooms—ensuring sustainable, long-term systemic improvement for thousands of future students.',
    impactStat: '25+ Partner Institutions',
    location: 'Nationwide Outreach',
    image: '/images/community-impact.svg',
  },
];

export const COLLABORATION_TRACKS = [
  {
    title: 'Partnerships & Corporate Collaboration',
    description:
      'Co-design CSR-backed skill bootcamps, sponsor youth cohorts, or connect your hiring pipeline with trained, job-ready talent.',
    badge: 'For Corporates & CSR',
  },
  {
    title: 'Education & Training Programs',
    description:
      'Bring practical learning modules, TechBridge IT tracks, and teacher modernization directly to your school, college, or university.',
    badge: 'For Institutions',
  },
  {
    title: 'Workshops & Seminars',
    description:
      'Host a high-energy Dokkhozatra keynote, career sprint, or 3Zero youth gathering at your campus or community organization.',
    badge: 'Events & Speaking',
  },
  {
    title: 'Social Initiatives & Volunteer Support',
    description:
      'Mentor students, facilitate hands-on sessions, or champion grassroots digital inclusion for underserved communities.',
    badge: 'Mentors & Volunteers',
  },
];
