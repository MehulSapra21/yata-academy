// NOTE: All fees and coach profiles below are placeholders.
// Update these values with YATA's exact numbers anytime—the whole site updates automatically.

export interface TrainingPlan {
  id: string;
  name: string;
  frequency: string;
  duration: string;
  batches: ("Morning" | "Evening")[];
  monthlyFee: number; // INR (placeholder)
  quarterlyFee: number; // INR total for 3 months (placeholder)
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

export const TRAINING_PLANS: TrainingPlan[] = [
  {
    id: "3-days-1hr",
    name: "3 Days / Week",
    frequency: "3 Days / Week",
    duration: "1 Hour / Session",
    batches: ["Morning", "Evening"],
    monthlyFee: 3500,
    quarterlyFee: 9500,
    description:
      "Balanced red-clay training for school students, beginners, or working adults building consistent strokes.",
    highlights: [
      "3 hours of on-court clay coaching weekly",
      "Same fee for all ages (Kids, Juniors & Adults)",
      "Max 6:1 player-to-coach ratio",
    ],
  },
  {
    id: "3-days-2hr",
    name: "3 Days / Week",
    frequency: "3 Days / Week",
    duration: "2 Hours / Session",
    batches: ["Morning", "Evening"],
    monthlyFee: 5500,
    quarterlyFee: 15000,
    description:
      "Extended sessions combining technical stroke drilling, clay-court footwork, and live-ball point play.",
    highlights: [
      "6 hours of on-court clay coaching weekly",
      "Extra time for rally drills & practice sets",
      "Max 6:1 player-to-coach ratio",
    ],
  },
  {
    id: "6-days-1hr",
    name: "6 Days / Week",
    frequency: "6 Days / Week",
    duration: "1 Hour / Session",
    batches: ["Morning", "Evening"],
    monthlyFee: 6000,
    quarterlyFee: 16500,
    popular: true,
    description:
      "Daily repetition on red clay to build sharp muscle memory, consistent topspin, and steady fitness.",
    highlights: [
      "6 hours of daily clay coaching (Mon – Sat)",
      "Fastest way to lock in clean fundamentals",
      "Max 6:1 player-to-coach ratio",
    ],
  },
  {
    id: "6-days-2hr",
    name: "6 Days / Week",
    frequency: "6 Days / Week",
    duration: "2 Hours / Session",
    batches: ["Morning", "Evening"],
    monthlyFee: 9000,
    quarterlyFee: 24500,
    description:
      "Full academy commitment for serious players targeting rapid progression, match toughness, and tournaments.",
    highlights: [
      "12 hours of intensive clay training (Mon – Sat)",
      "Tactical patterns, match play & conditioning",
      "Max 6:1 player-to-coach ratio",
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
    batchFocus: "Morning & Evening Batches",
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
    batchFocus: "Evening Mixed Batches",
    shortBio:
      "Energetic youth specialist focused on building rock-solid fundamentals and love for the game in rising players.",
    fullBio:
      "Coach Ananya leads YATA's foundational clay-court sessions. Known for her structured yet encouraging coaching style, she helps young players develop natural timing, clean grips, and confident match habits early on.",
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
    batchFocus: "Morning & 7 PM Adults Batch",
    shortBio:
      "Combines practical stroke coaching with tennis-specific agility and endurance work for adults and competitive players.",
    fullBio:
      "Coach Rohan runs YATA's morning sessions and the dedicated 7:00 PM Adults Only batch, while overseeing agility conditioning. He breaks down complex strokes into simple, repeatable cues so players feel immediate improvement.",
    achievements: [
      "Certified athletic conditioning & mobility trainer",
      "Specialist in doubles positioning & net play",
      "Leads the floodlit Adults Only evening batch",
    ],
  },
];

export const FEE_NOTES = [
  "Uniform fee structure across all age groups — pick the days and duration that fit your schedule",
  "One-time registration fee placeholder: ₹1,000 (editable anytime in data/academy.ts)",
  "First on-court evaluation session is completely free — loaner racquets provided on court",
];