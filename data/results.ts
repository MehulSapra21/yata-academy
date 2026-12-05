// Update these placeholders with real YATA student results, reviews, and WhatsApp number.

export const ACADEMY_WHATSAPP = {
  // Format: country code + number, no "+" or spaces
  phoneNumber: "919212552334",
  displayNumber: "+91 92125 52334",
  contactName: "Coach Rohit Sardana",
  defaultMessage:
    "Hi Rohit Sir! I'd like to inquire about YATA red-clay tennis batches, fees, and booking a free trial evaluation.",
};

export interface TournamentHighlight {
  id: string;
  playerName: string;
  category: string;
  achievement: string;
  tournament: string;
  year: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  relation: string;
  batch: string;
}

export const WALL_OF_FAME: TournamentHighlight[] = [
  {
    id: "res-1",
    playerName: "Aarav Sharma",
    category: "Boys U-14 Singles",
    achievement: "Champion",
    tournament: "AITA Championship Series (CS7)",
    year: "2026",
  },
  {
    id: "res-2",
    playerName: "Meera Nair",
    category: "Girls U-12 Singles",
    achievement: "Runner-Up",
    tournament: "State Clay Court Junior Open",
    year: "2026",
  },
  {
    id: "res-3",
    playerName: "Kabir Malhotra",
    category: "Boys U-16 Doubles",
    achievement: "Winner",
    tournament: "District Ranking Tournament",
    year: "2025",
  },
  {
    id: "res-4",
    playerName: "Diya Kapoor",
    category: "Girls U-14 Singles",
    achievement: "Semifinalist",
    tournament: "AITA Talent Series (TS7)",
    year: "2025",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "rev-1",
    quote:
      "My son moved to YATA eight months ago and the difference in his footwork and patience on clay is night and day. The 6:1 ratio actually shows—coaches correct every grip and stance in real time.",
    author: "Priya Deshmukh",
    relation: "Parent of U-12 Junior",
    batch: "Evening Junior Foundation",
  },
  {
    id: "rev-2",
    quote:
      "The 6:00 AM red-clay batch is the best part of my day. Courts are always freshly rolled, the group is welcoming, and the drills give you a serious workout before office hours.",
    author: "Siddharth Khanna",
    relation: "Adult Club Member",
    batch: "Morning Adult Club",
  },
  {
    id: "rev-3",
    quote:
      "Before joining the High-Performance squad, I struggled with closing out tight sets. Weekend ladder matches and clay-court tactical drills helped me win my first AITA main-draw matches.",
    author: "Rhea Menon",
    relation: "Tournament Player (U-16)",
    batch: "High-Performance Squad",
  },
];