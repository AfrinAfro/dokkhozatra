import { SITE_MEDIA } from './siteMedia.js';

export const BRAND_INFO = {
  name: 'Dokkhozatra',
  bnName: 'দক্ষযাত্রা',
  sloganBn: 'আজকের শিক্ষা, আগামীর সক্ষমতা',
  sloganEn: "Today's Education, Tomorrow's Capability",
  subSloganBn: 'দক্ষতা থেকে কর্মসংস্থান',
  subSloganEn: 'Skills to Employment',
  pathwayBn: 'শিক্ষা থেকে দক্ষতা, দক্ষতা থেকে কর্মসংস্থান এবং কর্মসংস্থান থেকে আত্মনির্ভরশীলতা',
  tagline: "Bangladesh's First Practical Learning Education System",
  enterpriseNote: 'Non-Profit Social Enterprise • Bangladesh',
  website: 'https://www.dokkhozatra.com',
  websiteDisplay: 'www.dokkhozatra.com',
  email: 'dokkhozatra@gmail.com',
  whatsappDisplay: '+880 1347-140455',
  whatsappUrl: 'https://wa.me/8801347140455',
  instagramHandle: '@dokkhozatra.offical',
  instagramUrl: 'https://www.instagram.com/dokkhozatra.offical/',
  facebookLabel: 'Dokkhozatra',
  supportHours: 'Saturday – Thursday · 10:00 AM – 8:00 PM',
  location: 'Available Across Bangladesh',
};

export const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Vision', href: '#vision' },
  { label: 'Pillars', href: '#features' },
  { label: 'Programs', href: '#courses' },
  { label: 'Stories', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_STATS = [
  { value: '12k+', label: 'Active Learners' },
  { value: '150+', label: 'Industry Mentors' },
  { value: '4.9★', label: 'Learner Rating' },
];

export const HERO_SKILL_CHIPS = [
  'Debate',
  'Leadership',
  'Communication',
  'Entrepreneurship',
  'Public Speaking',
  'Coding',
  'AI',
  'Teamwork',
];

export const PATHWAY_STAGES = [
  {
    num: '01',
    title: 'Education',
    bn: 'শিক্ষা',
    short: 'Applied classroom foundations',
    headline: 'Re-engineering academic foundations',
    detail:
      'Transforming textbook theory into active inquiry, critical thinking, and applied problem-solving across schools and universities.',
    accent: '#121212',
  },
  {
    num: '02',
    title: 'Practical Skills',
    bn: 'দক্ষতা',
    short: 'Hands-on digital & human skills',
    headline: 'Building real-world capability',
    detail:
      'Hands-on sprints in debate, communication, IT literacy, AI tools, design, and project execution—guided by industry practitioners.',
    accent: '#CCFF00',
  },
  {
    num: '03',
    title: 'Employment',
    bn: 'কর্মসংস্থান',
    short: 'Day-one career readiness',
    headline: 'From campus to confident career',
    detail:
      'Real portfolio artifacts, live mentor reviews, mock interviews, and direct bridges to internships and forward-thinking teams.',
    accent: '#FF5E3A',
  },
  {
    num: '04',
    title: 'Self-Reliance',
    bn: 'আত্মনির্ভরশীলতা',
    short: 'Founders & changemakers',
    headline: 'Independent builders & leaders',
    detail:
      'Empowering youth and women to launch resilient ventures, champion 3Zero impact, and lead sustainable economic independence.',
    accent: '#10B981',
  },
];

export const CORE_VALUES = [
  { title: 'Practicality', bn: 'বাস্তবমুখিতা' },
  { title: 'Inclusivity', bn: 'অন্তর্ভুক্তি' },
  { title: 'Youth Empowerment', bn: 'যুব ক্ষমতায়ন' },
  { title: 'Social Impact', bn: 'সামাজিক প্রভাব' },
];

export const LEADERSHIP_TEAM = [
  {
    index: '01',
    name: 'Mumtahina Nuha',
    badge: 'CEO',
    focus: 'Vision & Strategy',
    role: 'Founder & CEO',
    media: SITE_MEDIA.leadership.nuha,
    accent: 'bg-[#CCFF00] text-[#121212]',
  },
  {
    index: '02',
    name: 'Shahriar Ahmed Mridul',
    badge: 'MD',
    focus: 'Growth & Innovation',
    role: 'Co-Founder & Managing Director',
    media: SITE_MEDIA.leadership.mridul,
    accent: 'bg-[#FF5E3A] text-white',
  },
  {
    index: '03',
    name: 'Afshana Antor',
    badge: 'COO',
    focus: 'Operations Excellence',
    role: 'Co-Founder & COO',
    media: SITE_MEDIA.leadership.antor,
    accent: 'bg-[#121212] text-[#CCFF00]',
  },
  {
    index: '04',
    name: 'Mubasshir Rahman',
    badge: 'CMO',
    focus: 'Marketing & Brand Growth',
    role: 'Co-Founder & CMO',
    media: SITE_MEDIA.leadership.mubasshir,
    accent: 'bg-white text-[#121212]',
  },
];

export const LEADERSHIP_VALUES = [
  'Youth Empowerment',
  'Future Leadership',
  'Innovation Driven',
  'Impact Focused',
];

export const SEVEN_PILLARS = [
  {
    num: '01',
    title: 'Practical Education',
    bn: 'বাস্তবমুখী শিক্ষা',
    tag: 'Learn by Building',
    summary: 'Connecting classroom learning directly with real-world workplace demands.',
    detail:
      'Learn by building real-world projects instead of memorizing theory—every cohort replaces passive slides with live sprints, community briefs, and tangible deliverables.',
    accentColor: '#CCFF00',
    highlights: ['Project-based curricula', 'Real case simulations', 'Outcome-driven assessments'],
  },
  {
    num: '02',
    title: 'Skill Development',
    bn: 'দক্ষতা উন্নয়ন',
    tag: 'Hands-On Mastery',
    summary: 'Hands-on training for youth, women, and diverse communities across Bangladesh.',
    detail:
      'From digital literacy, AI workflows, and IT skills to debate and communication fluency—inclusive bootcamps tailored for modern employability.',
    accentColor: '#FF5E3A',
    highlights: ['Digital & IT skills', 'Debate & communication', 'Youth & women cohorts'],
  },
  {
    num: '03',
    title: 'Employment Readiness',
    bn: 'কর্মসংস্থান প্রস্তুতি',
    tag: 'Career Launch',
    summary: 'Preparing students with real portfolios, mentorship, and career confidence.',
    detail:
      'Develop job-ready skills and prepare for internships and employment through portfolio teardowns, mock interviews, and direct guidance from 150+ industry mentors.',
    accentColor: '#10B981',
    highlights: ['Portfolio & CV clinics', '150+ industry mentors', 'Mock recruiter interviews'],
  },
  {
    num: '04',
    title: 'Entrepreneurship Development',
    bn: 'উদ্যোক্তা উন্নয়ন',
    tag: 'Founder Mindset',
    summary: 'Fostering creativity, innovation, and a resilient startup mindset.',
    detail:
      'We nurture young builders to identify local problems and design sustainable ventures—supporting ideation, freelancing, and 3Zero social business principles.',
    accentColor: '#F59E0B',
    highlights: ['Startup ideation labs', '3Zero social business', 'Pitch & validation sprints'],
  },
  {
    num: '05',
    title: 'Industry & Institutional Linkage',
    bn: 'শিল্প ও প্রতিষ্ঠানের সংযোগ',
    tag: 'Live Ecosystem',
    summary: 'Collaborating with corporate leaders, universities, and domain experts.',
    detail:
      'Participate in interactive online and offline live workshops uniting schools, universities, and forward-thinking companies to match real hiring needs.',
    accentColor: '#6366F1',
    highlights: ['Live workshops', 'Campus-to-industry bridge', 'Corporate mentorship'],
  },
  {
    num: '06',
    title: 'Social Impact',
    bn: 'সামাজিক প্রভাব সৃষ্টি',
    tag: 'Non-Profit Mission',
    summary: 'Creating equitable opportunities for underprivileged and marginalized communities.',
    detail:
      'Our non-profit social enterprise model brings practical training, community support, and digital inclusion to underserved youth across Bangladesh.',
    accentColor: '#EC4899',
    highlights: ['Grassroots outreach', 'Community support circles', 'Inclusive access'],
  },
  {
    num: '07',
    title: 'Teacher Development',
    bn: 'শিক্ষক উন্নয়ন',
    tag: 'Systemic Upgrade',
    summary: 'Modernizing teaching methodologies and skill-verified recognition.',
    detail:
      'Equipping educators with active-learning frameworks and awarding skill-verified certificates backed by completed project proofs rather than attendance alone.',
    accentColor: '#14B8A6',
    highlights: ['Modern pedagogy', 'EdTech adoption', 'Skill-verified certificates'],
  },
];

export const COURSES_AND_INITIATIVES = [
  {
    id: 'techbridge',
    category: 'Flagship',
    tag: 'Flagship Initiative',
    bnTag: 'ডিজিটাল দক্ষতা',
    title: 'TechBridge: Digital Awareness & IT Skills Initiative',
    format: 'Hands-On Bootcamp · Online & Campus',
    duration: '6 Weeks · Project-Led',
    stat: '1,200+ Learners',
    summary:
      'Closing Bangladesh’s digital divide by equipping students and women with practical IT workflows, AI productivity, cloud collaboration, and digital safety.',
    outcomes: ['AI & Automation Workflows', 'Web & Digital Productivity', 'Real Capstone Project'],
    media: SITE_MEDIA.initiatives.techbridge,
    keywords: ['tech', 'it', 'ai', 'coding', 'web', 'digital', 'computer', 'ডিজিটাল', 'আইটি'],
    featured: true,
  },
  {
    id: 'three-zero',
    category: 'Youth Movement',
    tag: '3Zero Movement',
    bnTag: '৩-জিরো সম্মেলন',
    title: 'Youth Keynote & 3Zero Gatherings',
    format: 'Campus Forums & Social Impact Labs',
    duration: 'Ongoing · Nationwide',
    stat: '15+ Campus Forums',
    summary:
      'Gen Z gatherings uniting students, educators, and changemakers around Zero Poverty, Zero Unemployment, and Zero Net Carbon Emission through local action.',
    outcomes: ['Social Business Ideation', 'Campus Changemaker Network', 'Community Micro-Projects'],
    media: SITE_MEDIA.initiatives.threeZero,
    keywords: ['3zero', 'youth', 'social', 'impact', 'keynote', 'community', 'সম্মেলন'],
  },
  {
    id: 'debate-leadership',
    category: 'Core Track',
    tag: 'Debate & Speaking',
    bnTag: 'বিতর্ক ও নেতৃত্ব',
    title: 'Debate, Public Speaking & Leadership Lab',
    format: 'Live Interactive Arena · Weekly Sprints',
    duration: '8 Weeks · Mentor-Guided',
    stat: 'Weekly Live Rounds',
    summary:
      'Master structured argumentation, persuasive stage presence, critical thinking, and team leadership through live debate rounds and keynote challenges.',
    outcomes: ['Stage & Mic Confidence', 'Structured Critical Thinking', 'Executive Communication'],
    media: SITE_MEDIA.initiatives.debateLeadership,
    keywords: ['debate', 'speaking', 'leadership', 'communication', 'বিতর্ক', 'নেতৃত্ব'],
  },
  {
    id: 'career-entrepreneurship',
    category: 'Career',
    tag: 'Career & Startup',
    bnTag: 'উদ্যোক্তা ও ক্যারিয়ার',
    title: 'Entrepreneurship, Design & Career Readiness Track',
    format: 'Studio Sprints · Portfolio Clinics',
    duration: '8 Weeks · Mentored',
    stat: '92% Readiness Boost',
    summary:
      'Turn creative skills—UI/UX, Graphic Design, Digital Marketing, Content Creation, and Freelancing—into a real portfolio, client pipeline, or student startup.',
    outcomes: ['Portfolio & CV Architecture', 'Freelancing & Pitch Skills', 'Mock Recruiter Reviews'],
    media: SITE_MEDIA.initiatives.careerEntrepreneurship,
    keywords: [
      'career',
      'entrepreneurship',
      'design',
      'marketing',
      'freelancing',
      'ui',
      'ux',
      'video',
      'ক্যারিয়ার',
      'উদ্যোক্তা',
    ],
    featured: true,
  },
];

export const TESTIMONIALS = [
  {
    initials: 'AR',
    name: 'Ayesha Rahman',
    role: 'Product Designer · Sheba.xyz',
    track: 'UI/UX & Mentorship Track',
    quote:
      'Dokkhozatra transformed how I learn. The mentorship and real-world projects gave me the confidence to land my dream design role right out of university.',
  },
  {
    initials: 'TH',
    name: 'Tanvir Hasan',
    role: 'Campus Debate Champion & TechBridge Fellow',
    track: 'Debate & Leadership Lab',
    quote:
      'Before joining Dokkhozatra, I hesitated to speak in front of even ten people. Practical drills, honest mentor feedback, and live rounds completely changed how I communicate and lead.',
  },
  {
    initials: 'NJ',
    name: 'Nusrat Jahan',
    role: 'Senior UX Designer · Pathao',
    track: 'Debate & Design Thinking',
    quote:
      'From debate to design thinking, every program felt handcrafted. I found mentors who genuinely care about your growth, not just your grades.',
  },
  {
    initials: 'RA',
    name: 'Rafiq Anwar',
    role: 'Student Entrepreneur & Freelance Strategist',
    track: 'Entrepreneurship & Career Sprint',
    quote:
      'Instead of another certificate collecting dust, I walked out with a real portfolio, my first freelance clients, and a community of builders who actually ship.',
  },
];

export const APPLY_STATUS_OPTIONS = [
  'School Student',
  'College Student',
  'University Student',
  'Job Seeker',
  'Freelancer',
  'Professional',
  'Entrepreneur',
];

export const APPLY_INTEREST_OPTIONS = [
  'Digital Marketing',
  'Graphic Design',
  'Video Editing',
  'Content Creation',
  'Web Development',
  'UI/UX Design',
  'Data Analytics',
  'AI & Automation',
  'Freelancing',
  'Entrepreneurship',
];
