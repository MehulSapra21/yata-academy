export type DayKey = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";
export type SessionPeriod = "Morning" | "Evening";

export interface ScheduleSlot {
  id: string;
  time: string;
  period: SessionPeriod;
  title: string;
  format: string;
  note: string;
  status: "Open" | "Limited" | "Adults Only" | "Match Play";
}

export const DAYS_OF_WEEK: { key: DayKey; label: string }[] = [
  { key: "Mon", label: "Monday" },
  { key: "Tue", label: "Tuesday" },
  { key: "Wed", label: "Wednesday" },
  { key: "Thu", label: "Thursday" },
  { key: "Fri", label: "Friday" },
  { key: "Sat", label: "Saturday" },
  { key: "Sun", label: "Sunday" },
];

const REGULAR_DAY_SLOTS: ScheduleSlot[] = [
  {
    id: "m1",
    time: "6:00 AM – 7:30 AM",
    period: "Morning",
    title: "Morning Mixed Batch",
    format: "All Levels • Max 6:1 Ratio",
    note: "Freshly rolled red clay — stroke work, footwork & live-ball rallies",
    status: "Open",
  },
  {
    id: "e1",
    time: "4:00 PM – 5:00 PM",
    period: "Evening",
    title: "Evening Batch 1",
    format: "Mixed Group • Max 6:1 Ratio",
    note: "After-school red-clay session grouped by rallying pace on court",
    status: "Open",
  },
  {
    id: "e2",
    time: "5:00 PM – 6:00 PM",
    period: "Evening",
    title: "Evening Batch 2",
    format: "Mixed Group • Max 6:1 Ratio",
    note: "Topspin consistency, clay sliding footwork & guided point play",
    status: "Open",
  },
  {
    id: "e3",
    time: "6:00 PM – 7:00 PM",
    period: "Evening",
    title: "Floodlit Evening Batch 3",
    format: "Mixed Group • Under Lights",
    note: "High-volume rallying, serve mechanics & tactical drills under LEDs",
    status: "Limited",
  },
  {
    id: "e4",
    time: "7:00 PM – 8:00 PM",
    period: "Evening",
    title: "Adults Only Floodlit Batch",
    format: "Adults (18+) • Max 6:1 Ratio",
    note: "Dedicated evening batch for working professionals — drills & sets",
    status: "Adults Only",
  },
];

export const WEEKLY_SCHEDULE: Record<DayKey, ScheduleSlot[]> = {
  Mon: REGULAR_DAY_SLOTS,
  Tue: REGULAR_DAY_SLOTS,
  Wed: REGULAR_DAY_SLOTS,
  Thu: REGULAR_DAY_SLOTS,
  Fri: REGULAR_DAY_SLOTS,
  Sat: REGULAR_DAY_SLOTS,
  Sun: [
    {
      id: "sun-m1",
      time: "6:00 AM – 7:30 AM",
      period: "Morning",
      title: "Sunday Open Clay Match Play",
      format: "Academy Members • Singles & Doubles",
      note: "Friendly competitive sets and tiebreaks across our red clay courts",
      status: "Match Play",
    },
    {
      id: "sun-e1",
      time: "5:00 PM – 7:00 PM",
      period: "Evening",
      title: "Court Maintenance & Optional Private Slots",
      format: "By Prior Booking Only",
      note: "Check with coaches on WhatsApp for Sunday evening availability",
      status: "Limited",
    },
  ],
};