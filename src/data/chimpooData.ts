export interface ExperienceCard {
  id:
    | 'smart-matching'
    | 'private-video-calls'
    | 'view-once-photos'
    | 'privacy-protection'
    | 'meaningful-connections'
    | 'conversation-starters'
    | 'advanced-search-filters'
    | 'online-now'
    | 'block-report-protection';
  title: string;
  description: string;
  detail: string;
}

export interface TrustPillar {
  id: 'community' | 'pace' | 'privacy' | 'respect';
  label: string;
}

export interface PrivacyControlItem {
  text: string;
  href?: string;
}

export interface SupportFaq {
  question: string;
  answer: string;
}

export const TRUST_PILLARS: TrustPillar[] = [
  { id: 'community', label: 'Community first' },
  { id: 'pace', label: 'Discover at your pace' },
  { id: 'privacy', label: 'Privacy matters' },
  { id: 'respect', label: 'Respect for everyone' },
];

export const EXPERIENCE_CARDS: ExperienceCard[] = [
  {
    id: 'smart-matching',
    title: 'Smart Matching',
    description:
      'Discover people who match your interests and personality.',
    detail:
      'Spend less time scrolling and more time connecting with compatible people who share your vibe and relationship goals.',
  },
  {
    id: 'private-video-calls',
    title: 'Private Video Calls',
    description:
      'Enjoy private video conversations.',
    detail:
      'Build real trust and chemistry face-to-face inside CHIMPOO without ever sharing your phone number or social handles.',
  },
  {
    id: 'view-once-photos',
    title: 'View Once Photos',
    description:
      'Share photos that disappear after viewing.',
    detail:
      'Stay in full control of personal moments by sending private photos designed to vanish once viewed.',
  },
  {
    id: 'privacy-protection',
    title: 'Privacy Protection',
    description:
      'Keep your personal information safe.',
    detail:
      'Your exact location stays hidden and you decide what appears on your profile before starting any conversation.',
  },
  {
    id: 'meaningful-connections',
    title: 'Meaningful Connections',
    description:
      'Build genuine relationships and friendships.',
    detail:
      'Connect in a welcoming, judgment-free space designed for authentic conversations, real dates, and lasting bonds.',
  },
  {
    id: 'conversation-starters',
    title: 'Conversation Starters',
    description:
      'Break the ice with smart suggestions.',
    detail:
      'Move past awkward openers with thoughtful prompts tailored to shared interests and profile highlights.',
  },
  {
    id: 'advanced-search-filters',
    title: 'Advanced Search Filters',
    description:
      'Find people based on your preferences.',
    detail:
      'Narrow discovery by distance, age, interests, and intent so every match aligns with what you are looking for.',
  },
  {
    id: 'online-now',
    title: 'Online Now',
    description:
      'Discover people who are currently available.',
    detail:
      'See who is active right now and start real-time conversations without waiting days for a reply.',
  },
  {
    id: 'block-report-protection',
    title: 'Block & Report Protection',
    description:
      'Stay in control of unwanted interactions.',
    detail:
      'Instant blocking and priority moderation reporting keep spam, harassment, and fake accounts out of your experience.',
  },
];

export const PRIVACY_CHECKLIST: PrivacyControlItem[] = [
  { text: 'Choose what information appears on your profile.' },
  { text: 'Set your boundaries and personal preferences.' },
  { text: 'Use available block and report tools.' },
  {
    text: 'Read our community guidelines and privacy policy.',
    href: '/privacy-policy',
  },
];

export const SUPPORT_FAQS: SupportFaq[] = [
  {
    question: 'How does profile verification work on CHIMPOO?',
    answer:
      'During onboarding, you can complete a quick private selfie check that confirms profile authenticity and helps keep bots and spam accounts off the platform.',
  },
  {
    question: 'Does CHIMPOO show my exact location?',
    answer:
      'No. CHIMPOO only displays approximate distance and lets you control what appears on your profile at any time.',
  },
  {
    question: 'How do View Once Photos work?',
    answer:
      'View Once Photos let you share personal pictures inside a trusted chat that automatically disappear right after the recipient views them.',
  },
  {
    question: 'How do I report suspicious behavior or delete my account?',
    answer:
      'Use the in-app block and report controls on any profile or chat, or visit our dedicated Delete Account page to permanently erase your account and data.',
  },
];
