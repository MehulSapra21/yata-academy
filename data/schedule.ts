export type DayKey = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";
export type SessionPeriod = "Morning" | "Evening";

export interface ScheduleSlot {
  id: string;
  time: string;
  period: SessionPeriod;
  title: string;
  format: string;
  note: string;
  status: "Open" | "Limited" | "Match Play";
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

const WEEKDAY_SLOTS: ScheduleSlot[] = [
  {
    id: "m1",
    time: "6:00 AM – 7:30 AM",
    period: "Morning",
    title: "Early Morning Mixed Batch",
    format: "All Levels • Grouped On Court",
    note: "Freshly rolled red clay — ideal for adults & early juniors",
    status: "Open",
  },
  {
    id: "m2",
    time: "7:30 AM – 9:00 AM",
    period: "Morning",
    title: "Morning Academy & Cardio Batch",
    format: "Mixed Group • Strokes & Rallies",
    note: "Technique drills, footwork ladders, and live-ball rallies",
    status: "Open",
  },
  {
    id: "m3",
    time: "9:00 AM – 9:30 AM",
    period: "Morning",
    title: "1-on-1 Private Coaching Slot",
    format: "Private • By Appointment",
    note: "Individual stroke work or serve tuning with a senior coach",
    status: "Limited",
  },
  {
    id: "e1",
    time: "4:00 PM – 5:30 PM",
    period: "Evening",
    title: "After-School Mixed Batch (Slot 1)",
    format: "Kids & Juniors • Mixed Levels",
    note: "Grouped by rallying pace on adjacent clay courts",
    status: "Open",
  },
  {
    id: "e2",
    time: "5:30 PM – 7:00 PM",
    period: "Evening",
    title: "Floodlit Evening Mixed Batch (Slot 2)",
    format: "Juniors & Competitive • High Volume",
    note: "Point construction, topspin consistency & conditioning",
    status: "Limited",
  },
  {
    id: "e3",
    time: "7:00 PM – 8:30 PM",
    period: "Evening",
    title: "Night Floodlit Club & Adult Batch",
    format: "Mixed Adults & Teens",
    note: "Singles/doubles drills and supervised tiebreak sets",
    status: "Open",
  },
];

export const WEEKLY_SCHEDULE: Record<DayKey, ScheduleSlot[]> = {
  Mon: WEEKDAY_SLOTS,
  Tue: WEEKDAY_SLOTS,
  Wed: WEEKDAY_SLOTS,
  Thu: WEEKDAY_SLOTS,
  Fri: WEEKDAY_SLOTS,
  Sat: [
    {
      id: "sat-m1",
      time: "6:30 AM – 8:30 AM",
      period: "Morning",
      title: "Saturday Mixed Drills & Sets",
      format: "All Ages • Extended Session",
      note: "Warmup drills followed by coached practice sets",
      status: "Open",
    },
    {
      id: "sat-m2",
      time: "8:30 AM – 9:30 AM",
      period: "Morning",
      title: "1-on-1 Private Coaching / Evaluations",
      format: "Private & Free Trials",
      note: "Great slot for first-time visitors and level assessments",
      status: "Limited",
    },
    {
      id: "sat-e1",
      time: "4:30 PM – 7:00 PM",
      period: "Evening",
      title: "Weekend Ladder & Match Play",
      format: "Supervised Matches • All Levels",
      note: "Timed sets, tiebreaks, and live tactical feedback from coaches",
      status: "Match Play",
    },
  ],
  Sun: [
    {
      id: "sun-m1",
      time: "6:30 AM – 9:00 AM",
      period: "Morning",
      title: "Sunday Open Clay Match Play",
      format: "Academy Members • Singles & Doubles",
      note: "Friendly competitive sets across all red clay courts",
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