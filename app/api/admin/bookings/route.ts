import { NextResponse } from "next/server";
import { getSupabaseAdmin, isAdminAuthenticated } from "@/lib/adminAuth";

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabaseAdmin = getSupabaseAdmin();
  if (!supabaseAdmin) {
    return NextResponse.json(
      {
        error:
          "SUPABASE_SERVICE_ROLE_KEY is missing in environment variables.",
      },
      { status: 500 }
    );
  }

  const { data, error } = await supabaseAdmin
    .from("trial_bookings")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ bookings: data ?? [] });
}

export async function PATCH(req: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabaseAdmin = getSupabaseAdmin();
  if (!supabaseAdmin) {
    return NextResponse.json(
      { error: "SUPABASE_SERVICE_ROLE_KEY is missing." },
      { status: 500 }
    );
  }

  const { id, status } = await req.json();
  const allowed = ["pending", "contacted", "confirmed", "cancelled"];

  if (!id || !allowed.includes(status)) {
    return NextResponse.json(
      { error: "Invalid booking ID or status." },
      { status: 400 }
    );
  }

  const { error } = await supabaseAdmin
    .from("trial_bookings")
    .update({ status })
    .eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}