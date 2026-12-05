import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export interface TrialBookingInsert {
  player_name: string;
  age_group: string;
  experience_level: string;
  preferred_batch: "Morning" | "Evening" | "Flexible";
  preferred_slot: string;
  phone: string;
  email?: string | null;
  notes?: string | null;
}

export interface CourtStatusRow {
  id: number;
  is_open: boolean;
  status_label: string;
  message: string;
  updated_at: string;
}