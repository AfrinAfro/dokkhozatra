/**
 * CENTRALIZED MEDIA CONFIG — Dokkhozatra (দক্ষযাত্রা)
 * ---------------------------------------------------
 * Authentic local visuals are pre-wired in `public/images/`.
 * Leadership portraits intentionally remain empty strings ('') until real
 * founder photos are placed in `public/images/` (never using fake AI portraits).
 */

export const SITE_MEDIA = {
  brand: {
    logo: {
      src: '', // Drop '/images/dokkhozatra-logo.png' when ready
      alt: 'Dokkhozatra official logo',
      label: 'Brand Logo — 1:1',
    },
  },

  hero: {
    mainVisual: {
      src: '/images/techbridge.jpg',
      alt: 'Bangladeshi students collaborating on laptops during a Dokkhozatra practical learning session',
      label: 'Hero Workshop Action — 16:10',
      aspect: 'aspect-[16/10]',
    },
    stickerSnap: {
      src: '/images/youth-summit.jpg',
      alt: 'Dokkhozatra youth keynote and interactive seminar gathering',
      label: 'Youth Keynote Gathering — 4:3',
      aspect: 'aspect-[4/3]',
    },
  },

  leadership: {
    nuha: {
      src: '', // Drop real portrait '/images/director-nuha.jpg'
      alt: 'Mumtahina Nuha — Founder & CEO of Dokkhozatra',
      label: 'Mumtahina Nuha · Founder & CEO',
      initials: 'MN',
      aspect: 'aspect-[4/5]',
    },
    mridul: {
      src: '', // Drop real portrait '/images/director-mridul.jpg'
      alt: 'Shahriar Ahmed Mridul — Co-Founder & Managing Director',
      label: 'Shahriar Ahmed Mridul · Co-Founder & MD',
      initials: 'SM',
      aspect: 'aspect-[4/5]',
    },
    antor: {
      src: '', // Drop real portrait '/images/director-antor.jpg'
      alt: 'Afshana Antor — Co-Founder & COO',
      label: 'Afshana Antor · Co-Founder & COO',
      initials: 'AA',
      aspect: 'aspect-[4/5]',
    },
    mubasshir: {
      src: '', // Drop real portrait '/images/director-mubasshir.jpg'
      alt: 'Mubasshir Rahman — Co-Founder & CMO',
      label: 'Mubasshir Rahman · Co-Founder & CMO',
      initials: 'MR',
      aspect: 'aspect-[4/5]',
    },
  },

  initiatives: {
    techbridge: {
      src: '/images/techbridge.jpg',
      alt: 'TechBridge Digital Awareness & IT Skills Initiative',
      label: 'TechBridge IT Workshop — 16:10',
      aspect: 'aspect-[16/10]',
    },
    threeZero: {
      src: '/images/youth-summit.jpg',
      alt: 'Youth Keynote & 3Zero Gatherings',
      label: 'Youth Keynote & 3Zero Gathering — 16:10',
      aspect: 'aspect-[16/10]',
    },
    debateLeadership: {
      src: '/images/career-workshop.jpg',
      alt: 'Debate, Public Speaking & Leadership Lab',
      label: 'Debate & Public Speaking Lab — 16:10',
      aspect: 'aspect-[16/10]',
    },
    careerEntrepreneurship: {
      src: '/images/community-impact.svg',
      alt: 'Entrepreneurship, Design & Career Readiness Track',
      label: 'Entrepreneurship & Career Sprint — 16:10',
      aspect: 'aspect-[16/10]',
    },
  },

  momentsRowOne: [
    {
      id: 'm1',
      src: '/images/techbridge.jpg',
      alt: 'Dokkhozatra TechBridge practical digital skills workshop',
      label: 'TechBridge Hands-On Lab',
      caption: 'TechBridge Hands-On Lab',
    },
    {
      id: 'm2',
      src: '/images/youth-summit.jpg',
      alt: 'Dokkhozatra 3Zero youth keynote seminar',
      label: '3Zero Youth Gathering',
      caption: '3Zero Youth Gathering',
    },
    {
      id: 'm3',
      src: '/images/career-workshop.jpg',
      alt: 'Dokkhozatra mentor-led brainstorming and career lab',
      label: '1-on-1 Mentor Clinic',
      caption: '1-on-1 Mentor Clinic',
    },
    {
      id: 'm4',
      src: '/images/techbridge.jpg',
      alt: 'Dokkhozatra women and youth IT collaboration',
      label: 'Women & Youth Digital Cohort',
      caption: 'Women & Youth Digital Cohort',
    },
  ],

  momentsRowTwo: [
    {
      id: 'm5',
      src: '/images/career-workshop.jpg',
      alt: 'Dokkhozatra entrepreneurship pitch and teamwork workshop',
      label: 'Student Startup Pitch Day',
      caption: 'Student Startup Pitch Day',
    },
    {
      id: 'm6',
      src: '/images/youth-summit.jpg',
      alt: 'Dokkhozatra campus debate and leadership seminar',
      label: 'Debate & Articulation Arena',
      caption: 'Debate & Articulation Arena',
    },
    {
      id: 'm7',
      src: '/images/techbridge.jpg',
      alt: 'Dokkhozatra practical project lab session',
      label: 'Applied Project Showcase',
      caption: 'Applied Project Showcase',
    },
    {
      id: 'm8',
      src: '/images/career-workshop.jpg',
      alt: 'Dokkhozatra peer mentorship and graduation circle',
      label: 'Cohort Graduation & Showcase',
      caption: 'Cohort Graduation & Showcase',
    },
  ],

  bengaliCta: {
    learnerPortrait: {
      src: '/images/career-workshop.jpg',
      alt: 'দক্ষযাত্রা শিক্ষার্থী — বাস্তব দক্ষতা',
      label: 'Future-Ready Learners — 4:5',
      aspect: 'aspect-[4/5]',
    },
  },
};
