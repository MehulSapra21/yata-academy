// NOTE: All fees, timings, and coach profiles below are structured placeholders.
// Update these values with YATA's exact details anytime—the whole site updates automatically.

export type ProgramCategory =
  | "Kids"
  | "Juniors"
  | "Adults"
  | "High-Performance"
  | "1-on-1";

export interface AcademyProgram {
  id: string;
  name: string;
  category: ProgramCategory;
  ageGroup: string;
  level: string;
  sessionsPerWeek: string;
  sessionDuration: string;
  batches: ("Morning" | "Evening")[];
  monthlyFee: number; // INR
  quarterlyFee: number; // INR (total for 3 months)
  popular?: boolean;
  description: string;
  highlights: string[];
}

export interface CoachProfile {
  id: string;
  name: string;
  initials: string;
  role: string;
  experience: string;
  certification: string;
  specialties: string[];
  batchFocus: string;
  shortBio: string;
  fullBio: string;
  achievements: string[];
  // Add a photo path later (e.g., "/coaches/head-coach.jpg")
  photoUrl?: string;
}

export const ACADEMY_PROGRAMS: AcademyProgram[] = [
  {
    id: "mini-clay-stars",
    name: "Mini Clay Stars",
    category: "Kids",
    ageGroup: "Ages 5 – 8",
    level: "Beginner (Red / Orange Ball)",
    sessionsPerWeek: "3 Days / Week",
    sessionDuration: "60 Mins",
    batches: ["Evening"],
    monthlyFee: 3500,
    quarterlyFee: 9500,
    description:
      "Fun, coordination-first introduction to tennis using low-compression balls on modified red-clay courts.",
    highlights: [
      "Hand-eye coordination & balance games",
      "Basic forehand, backhand & underarm rally",
      "Max 4 kids per coach",
    ],
  },
  {
    id: "junior-foundation",
    name: "Junior Foundation",
    category: "Juniors",
    ageGroup: "Ages 9 – 14",
    level: "Beginner to Intermediate",
    sessionsPerWeek: "4 Days / Week",
    sessionDuration: "75 Mins",
    batches: ["Morning", "Evening"],
    monthlyFee: 5000,
    quarterlyFee: 13500,
    popular: true,
    description:
      "Complete stroke mechanics, clay-court footwork, and consistent baseline rallying with guided point play.",
    highlights: [
      "Topspin groundstrokes & reliable serve mechanics",
      "Clay sliding & recovery footwork drills",
      "Weekend supervised practice sets",
    ],
  },
  {
    id: "high-performance-squad",
    name: "High-Performance Squad",
    category: "High-Performance",
    ageGroup: "Ages 12 – 18",
    level: "AITA / Tournament Players",
    sessionsPerWeek: "6 Days / Week",
    sessionDuration: "120 Mins",
    batches: ["Morning", "Evening"],
    monthlyFee: 8500,
    quarterlyFee: 23000,
    description:
      "Intensive tournament preparation combining live-ball tactical patterns, match play, and on-court conditioning.",
    highlights: [
      "Match strategy & pattern-based point construction",
      "Dedicated fitness, agility & injury prevention",
      "Tournament travel planning & match analysis",
    ],
  },
  {
    id: "adult-club-fitness",
    name: "Adult Club & Cardio",
    category: "Adults",
    ageGroup: "Ages 18+",
    level: "Beginner to Intermediate",
    sessionsPerWeek: "3 Days / Week",
    sessionDuration: "60 Mins",
    batches: ["Morning", "Evening"],
    monthlyFee: 4500,
    quarterlyFee: 12000,
    description:
      "High-energy clay-court sessions tailored for working professionals—sharpen technique while getting a full workout.",
    highlights: [
      "Flexible morning (6 AM) & post-work evening slots",
      "Singles & doubles rally drills",
      "Loaner racquets available for beginners",
    ],
  },
  {
    id: "private-1on1",
    name: "Private 1-on-1 Coaching",
    category: "1-on-1",
    ageGroup: "All Ages",
    level: "Customized",
    sessionsPerWeek: "Flexible (12-Session Pack)",
    sessionDuration: "60 Mins",
    batches: ["Morning", "Evening"],
    monthlyFee: 12000,
    quarterlyFee: 33000,
    description:
      "Undivided attention from a senior YATA coach focused on specific technical fixes, serve tuning, or rapid progress.",
    highlights: [
      "Custom training plan & video stroke feedback",
      "Flexible slot scheduling (Morning or Evening)",
      "Ideal for fast-tracking beginners or match prep",
    ],
  },
];

export const ACADEMY_COACHES: CoachProfile[] = [
  {
    id: "head-coach",
    name: "Coach Vikram Mehta",
    initials: "VM",
    role: "Head Coach & Director",
    experience: "14+ Years Coaching",
    certification: "ITF Level 2 • AITA Certified",
    specialties: ["Clay Tactics", "Junior Pathway", "Serve Mechanics"],
    batchFocus: "Morning & Evening High-Performance",
    shortBio:
      "Former national-circuit singles player specializing in long-term junior development and red-clay point construction.",
    fullBio:
      "Coach Vikram founded YATA's structured red-clay curriculum to bridge the gap between recreational tennis and competitive AITA tournament play. His sessions emphasize clean biomechanics, calm decision-making under pressure, and sustainable footwork.",
    achievements: [
      "Mentored 15+ state and national-ranked junior players",
      "14+ years full-time coaching on red clay & hard courts",
      "Specializes in biomechanics and match temperament",
    ],
  },
  {
    id: "senior-junior-coach",
    name: "Coach Ananya Rao",
    initials: "AR",
    role: "Senior Junior Development Coach",
    experience: "8+ Years Coaching",
    certification: "AITA Level 4 • PTR Certified",
    specialties: ["Kids & Juniors", "Footwork", "Topspin Foundation"],
    batchFocus: "Evening Foundation & Mini Stars",
    shortBio:
      "Energetic youth specialist focused on building rock-solid fundamentals and love for the game in players aged 5–14.",
    fullBio:
      "Coach Ananya leads YATA's Mini Clay Stars and Junior Foundation groups. Known for her structured yet encouraging coaching style, she helps young players develop natural timing, clean grips, and confident match habits early on.",
    achievements: [
      "Former university team captain & state finalist",
      "Certified in Play+Stay red/orange/green ball progression",
      "Leads YATA's weekend junior ladder league",
    ],
  },
  {
    id: "fitness-adult-coach",
    name: "Coach Rohan Verma",
    initials: "RV",
    role: "Adult Program & Conditioning Coach",
    experience: "7+ Years Coaching",
    certification: "ITF Level 1 • Sports Conditioning",
    specialties: ["Adult Beginners", "Doubles Play", "Agility & Cardio"],
    batchFocus: "Morning Club & Evening Adults",
    shortBio:
      "Combines practical stroke coaching with tennis-specific agility and endurance work for adults and tournament juniors.",
    fullBio:
      "Coach Rohan runs YATA's morning adult fitness batches and oversees agility conditioning for the competitive squad. He breaks down complex strokes into simple, repeatable cues so players feel immediate improvement.",
    achievements: [
      "Certified athletic conditioning & mobility trainer",
      "Specialist in doubles positioning & net play",
      "High-retention morning adult club coordinator",
    ],
  },
];

export const FEE_NOTES = [
  "One-time registration & kit fee: ₹1,000 (placeholder — editable in data/academy.ts)",
  "10% sibling discount applicable on second child's monthly or quarterly enrollment",
  "First trial evaluation session is completely free — loaner racquets provided on court",
];