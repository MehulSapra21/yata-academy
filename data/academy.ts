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

export const HEAD_COACH: CoachProfile = {
  id: "rohit-sardana",
  name: "Coach Rohit Sardana",
  initials: "RS",
  role: "Head Coach — YATA",
  experience: "Nearly 20 Years of Coaching Experience",
  // Update with exact ITF / AITA / NIS certification if applicable
  certification: "Senior Tennis Coach • Red Clay & Junior Development",
  specialties: [
    "Red Clay Technique",
    "Junior & School Pathway",
    "Adult Coaching",
    "Match Temperament",
  ],
  batchFocus: "Morning Adults (Tue–Sun) & Evening Batches (Mon–Sat)",
  shortBio:
    "With nearly two decades on court, Coach Rohit Sardana leads YATA with a hands-on, player-first approach—combining structured red-clay fundamentals with personal attention in every batch.",
  fullBio:
    "Known among players and parents as Rohit Sir, he brings almost 20 years of coaching experience across beginners, competitive school/junior players, and adult club athletes. His sessions focus on clean stroke mechanics, clay-court footwork, and building lasting confidence on court.",
  achievements: [
    "Nearly 20 years of dedicated tennis coaching experience",
    "Hands-on leadership across YATA's morning adults and evening mixed batches",
    "Recognized by parents and students for a calm, attentive, and professional coaching style",
  ],
  photoUrl: "/rohit-sardana.jpg",
};

export const FEE_NOTES = [
  "Uniform fee structure across all age groups — pick the days and duration that fit your schedule",
  "One-time registration fee placeholder: ₹1,000 (editable anytime in data/academy.ts)",
  "First on-court evaluation session is completely free — loaner racquets provided on court",
];