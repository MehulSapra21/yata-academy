export type DayKey = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";
export type SessionPeriod = "Morning" | "Evening";

export interface ScheduleSlot {
  id: string;
  time: string;
  period: SessionPeriod;
  title: string;
  format: string;
  note: string;
  status: "Open" | "Limited" | "Adults Only";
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

const MORNING_ADULT_SLOT: ScheduleSlot = {
  id: "m1",
  time: "6:00 AM – 7:30 AM",
  period: "Morning",
  title: "Morning Adults Only Batch",
  format: "Adults (18+) • Max 6:1 Ratio",
  note: "Freshly rolled red clay (Tue – Sun) — stroke work, cardio drills & match play",
  status: "Adults Only",
};

const EVENING_SLOTS: ScheduleSlot[] = [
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
  // Monday: Evening batches only
  Mon: EVENING_SLOTS,
  // Tuesday – Saturday: Morning (Adults Only) + Evening batches
  Tue: [MORNING_ADULT_SLOT, ...EVENING_SLOTS],
  Wed: [MORNING_ADULT_SLOT, ...EVENING_SLOTS],
  Thu: [MORNING_ADULT_SLOT, ...EVENING_SLOTS],
  Fri: [MORNING_ADULT_SLOT, ...EVENING_SLOTS],
  Sat: [MORNING_ADULT_SLOT, ...EVENING_SLOTS],
  // Sunday: Morning (Adults Only) only
  Sun: [MORNING_ADULT_SLOT],
};