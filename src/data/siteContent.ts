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
  { label: 'Features', href: '#features' },
  { label: 'Courses', href: '#courses' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_STATS = [
  { value: '12k+', label: 'Learners' },
  { value: '150+', label: 'Mentors' },
  { value: '4.9★', label: 'Rated' },
];

export const HERO_SKILL_CHIPS = [
  { label: 'Debate', rotate: '-rotate-2', bg: 'bg-[#D4FF33]' },
  { label: 'Leadership', rotate: 'rotate-1', bg: 'bg-white' },
  { label: 'Communication', rotate: '-rotate-1', bg: 'bg-[#FFE5DD]' },
  { label: 'Entrepreneurship', rotate: 'rotate-2', bg: 'bg-white' },
  { label: 'Public Speaking', rotate: '-rotate-1', bg: 'bg-[#D4FF33]' },
  { label: 'Coding', rotate: 'rotate-2', bg: 'bg-white' },
  { label: 'AI', rotate: '-rotate-2', bg: 'bg-[#FF5C35] text-white' },
  { label: 'Teamwork', rotate: 'rotate-1', bg: 'bg-white' },
];

export const PATHWAY_STAGES = [
  {
    num: '01',
    title: 'Education',
    bn: 'শিক্ষা',
    headline: 'Re-engineering academic foundations',
    detail:
      'Transforming classroom theory into active inquiry, critical thinking, and applied problem-solving across schools and universities.',
    tag: 'Foundation',
  },
  {
    num: '02',
    title: 'Practical Skills',
    bn: 'দক্ষতা',
    headline: 'Building real-world digital & human capability',
    detail:
      'Hands-on sprints in debate, communication, IT literacy, AI tools, design, and project execution—guided by industry practitioners.',
    tag: 'Execution',
  },
  {
    num: '03',
    title: 'Employment',
    bn: 'কর্মসংস্থান',
    headline: 'Day-one career & workplace readiness',
    detail:
      'Real portfolio artifacts, live mentor reviews, mock interviews, and direct bridges to internships and forward-thinking teams.',
    tag: 'Career Launch',
  },
  {
    num: '04',
    title: 'Self-Reliance',
    bn: 'আত্মনির্ভরশীলতা',
    headline: 'Confident founders & community changemakers',
    detail:
      'Empowering youth and women to launch resilient ventures, champion 3Zero impact, and lead sustainable economic independence.',
    tag: 'Independence',
  },
];

export const LEADERSHIP_TEAM = [
  {
    index: '01',
    name: 'Mumtahina Nuha',
    badge: 'CEO',
    focus: 'Vision & Strategy',
    role: 'Founder & CEO',
    media: SITE_MEDIA.leadership.nuha,
    offsetClass: 'lg:translate-y-0',
    accentBg: 'bg-[#D4FF33]',
  },
  {
    index: '02',
    name: 'Shahriar Ahmed Mridul',
    badge: 'MD',
    focus: 'Growth & Innovation',
    role: 'Co-Founder & Managing Director',
    media: SITE_MEDIA.leadership.mridul,
    offsetClass: 'lg:translate-y-8',
    accentBg: 'bg-[#FF5C35] text-white',
  },
  {
    index: '03',
    name: 'Afshana Antor',
    badge: 'COO',
    focus: 'Operations Excellence',
    role: 'Co-Founder & COO',
    media: SITE_MEDIA.leadership.antor,
    offsetClass: 'lg:translate-y-2',
    accentBg: 'bg-[#121212] text-[#D4FF33]',
  },
  {
    index: '04',
    name: 'Mubasshir Rahman',
    badge: 'CMO',
    focus: 'Marketing & Brand Growth',
    role: 'Co-Founder & CMO',
    media: SITE_MEDIA.leadership.mubasshir,
    offsetClass: 'lg:translate-y-10',
    accentBg: 'bg-[#F2EFE9]',
  },
];

export const LEADERSHIP_VALUES = [
  'Youth Empowerment',
  'Future Leadership',
  'Innovation Driven',
  'Impact Focused',
];

export const FEATURES_LIST = [
  {
    num: '01',
    title: 'Practical Learning',
    bn: 'বাস্তবমুখী শিক্ষা',
    summary: 'Learn by building real-world projects instead of memorizing theory.',
    expanded:
      'Every cohort replaces passive slides with live sprints, real community briefs, and tangible deliverables you can actually show to employers or clients.',
  },
  {
    num: '02',
    title: 'Industry Mentors',
    bn: 'ইন্ডাস্ট্রি মেন্টরশিপ',
    summary: 'Get guidance directly from experienced professionals.',
    expanded:
      'Work closely with 150+ active designers, engineers, founders, debaters, and corporate leaders across Bangladesh who give candid, actionable feedback.',
  },
  {
    num: '03',
    title: 'Career Preparation',
    bn: 'কর্মসংস্থান প্রস্তুতি',
    summary: 'Develop job-ready skills and prepare for internships and employment.',
    expanded:
      'From portfolio teardowns and LinkedIn positioning to mock interviews and workplace communication drills, we close the gap between campus and career.',
  },
  {
    num: '04',
    title: 'Live Workshops',
    bn: 'লাইভ কর্মশালা',
    summary: 'Participate in interactive online and offline sessions.',
    expanded:
      'High-energy campus seminars, TechBridge IT bootcamps, and interactive online labs built for participation—not boring one-way lectures.',
  },
  {
    num: '05',
    title: 'Community Support',
    bn: 'কমিউনিটি সাপোর্ট',
    summary: 'Collaborate with ambitious learners and mentors.',
    expanded:
      'Join 12,000+ driven Gen Z peers, alumni associates, and study circles who push each other to ship projects, speak boldly, and grow together.',
  },
  {
    num: '06',
    title: 'Certificates & Recognition',
    bn: 'স্বীকৃতি ও সনদ',
    summary: 'Receive valuable certificates after completing learning paths.',
    expanded:
      'Earn skill-verified recognition backed by completed project proofs—signaling real capability rather than attendance alone.',
  },
];

export const COURSES_AND_INITIATIVES = [
  {
    id: 'techbridge',
    category: 'Flagship Initiative',
    bnTag: 'ডিজিটাল দক্ষতা',
    title: 'TechBridge: Digital Awareness & IT Skills Initiative',
    format: 'Hands-On Bootcamp · Online & Campus',
    duration: '6 Weeks · Project-Led',
    summary:
      'Closing Bangladesh’s digital divide by equipping students and women with practical IT workflows, AI productivity, cloud collaboration, and digital safety.',
    outcomes: ['AI & Automation Workflows', 'Web & Digital Productivity', 'Real Capstone Project'],
    media: SITE_MEDIA.initiatives.techbridge,
    keywords: ['tech', 'it', 'ai', 'coding', 'web', 'digital', 'computer', 'ডিজিটাল', 'আইটি'],
  },
  {
    id: 'debate-leadership',
    category: 'Core Track',
    bnTag: 'বিতর্ক ও নেতৃত্ব',
    title: 'Debate, Public Speaking & Leadership Lab',
    format: 'Live Interactive Arena · Weekly Sprints',
    duration: '8 Weeks · Mentor-Guided',
    summary:
      'Master structured argumentation, persuasive stage presence, critical thinking, and team leadership through live debate rounds and keynote challenges.',
    outcomes: ['Stage & Mic Confidence', 'Structured Critical Thinking', 'Executive Communication'],
    media: SITE_MEDIA.initiatives.debateLeadership,
    keywords: ['debate', 'speaking', 'leadership', 'communication', 'বিতর্ক', 'নেতৃত্ব'],
  },
  {
    id: 'three-zero',
    category: 'Youth Movement',
    bnTag: '৩-জিরো সম্মেলন',
    title: 'Youth Keynote & 3Zero Gatherings',
    format: 'Campus Forums & Social Impact Labs',
    duration: 'Ongoing · Nationwide',
    summary:
      'Gen Z gatherings uniting students, educators, and changemakers around Zero Poverty, Zero Unemployment, and Zero Net Carbon Emission through local action.',
    outcomes: ['Social Business Ideation', 'Campus Changemaker Network', 'Community Micro-Projects'],
    media: SITE_MEDIA.initiatives.threeZero,
    keywords: ['3zero', 'youth', 'social', 'impact', 'keynote', 'community', 'সম্মেলন'],
  },
  {
    id: 'career-entrepreneurship',
    category: 'Career & Startup',
    bnTag: 'উদ্যোক্তা ও ক্যারিয়ার',
    title: 'Entrepreneurship, Design & Career Readiness Track',
    format: 'Studio Sprints · Portfolio Clinics',
    duration: '8 Weeks · Mentored',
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
