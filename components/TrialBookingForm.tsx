"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sun,
  Moon,
  Clock,
  Loader2,
  AlertCircle,
  User,
  Calendar,
  Phone,
  Sparkles,
} from "lucide-react";
import {
  supabase,
  isSupabaseConfigured,
  type TrialBookingInsert,
} from "@/lib/supabase";

const AGE_GROUPS = [
  "5 – 8 Years (Kids)",
  "9 – 14 Years (Juniors)",
  "15 – 18 Years (Teens)",
  "18+ Years (Adults)",
];

const EXPERIENCE_LEVELS = [
  "Brand New (Never played)",
  "Beginner (Learning strokes)",
  "Intermediate (Can rally)",
  "Competitive / Tournament",
];

const SLOTS_BY_BATCH: Record<"Morning" | "Evening" | "Flexible", string[]> = {
  Morning: [
    "6:00 AM – 7:30 AM (Early Mixed Batch)",
    "7:30 AM – 9:00 AM (Morning Academy & Cardio)",
    "9:00 AM – 9:30 AM (1-on-1 / Evaluation Slot)",
    "Saturday Morning (6:30 AM – 8:30 AM)",
  ],
  Evening: [
    "4:00 PM – 5:30 PM (After-School Mixed Slot 1)",
    "5:30 PM – 7:00 PM (Floodlit Mixed Slot 2)",
    "7:00 PM – 8:30 PM (Night Club & Adult Batch)",
    "Saturday Evening Match Play (4:30 PM – 7:00 PM)",
  ],
  Flexible: [
    "Any Available Morning Slot (6:00 – 9:30 AM)",
    "Any Available Evening Slot (4:00 – 8:30 PM)",
    "Weekend Evaluation (Saturday / Sunday)",
  ],
};

const STEPS = [
  { num: 1, label: "Player", icon: User },
  { num: 2, label: "Batch & Slot", icon: Calendar },
  { num: 3, label: "Contact", icon: Phone },
];

export default function TrialBookingForm() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [playerName, setPlayerName] = useState("");
  const [ageGroup, setAgeGroup] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("");
  const [preferredBatch, setPreferredBatch] = useState<
    "Morning" | "Evening" | "Flexible"
  >("Evening");
  const [preferredSlot, setPreferredSlot] = useState(
    SLOTS_BY_BATCH.Evening[0]
  );
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleBatchChange = (batch: "Morning" | "Evening" | "Flexible") => {
    setPreferredBatch(batch);
    setPreferredSlot(SLOTS_BY_BATCH[batch][0]);
  };

  const handleNextFromStep1 = () => {
    if (!playerName.trim()) {
      setErrorMsg("Please enter the player's name.");
      return;
    }
    if (!ageGroup) {
      setErrorMsg("Please select an age group.");
      return;
    }
    if (!experienceLevel) {
      setErrorMsg("Please select the current playing experience.");
      return;
    }
    setErrorMsg(null);
    setStep(2);
  };

  const handleNextFromStep2 = () => {
    if (!preferredSlot) {
      setErrorMsg("Please pick a preferred trial slot.");
      return;
    }
    setErrorMsg(null);
    setStep(3);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 10) {
      setErrorMsg("Please enter a valid 10-digit phone / WhatsApp number.");
      return;
    }

    if (!isSupabaseConfigured || !supabase) {
      setErrorMsg(
        "Booking backend is not configured yet. Please check your .env.local keys."
      );
      return;
    }

    setSubmitting(true);

    const payload: TrialBookingInsert = {
      player_name: playerName.trim(),
      age_group: ageGroup,
      experience_level: experienceLevel,
      preferred_batch: preferredBatch,
      preferred_slot: preferredSlot,
      phone: phone.trim(),
      email: email.trim() || null,
      notes: notes.trim() || null,
    };

    const { error } = await supabase.from("trial_bookings").insert([payload]);

    setSubmitting(false);

    if (error) {
      setErrorMsg(
        `Could not save booking right now (${error.message}). Please try again or reach out on WhatsApp.`
      );
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setPlayerName("");
    setAgeGroup("");
    setExperienceLevel("");
    setPreferredBatch("Evening");
    setPreferredSlot(SLOTS_BY_BATCH.Evening[0]);
    setPhone("");
    setEmail("");
    setNotes("");
    setErrorMsg(null);
    setSubmitted(false);
    setStep(1);
  };

  return (
    <section
      id="book-trial"
      className="relative overflow-hidden bg-charcoal py-24"
    >
      {/* Subtle Background Clay Glow */}
      <div className="pointer-events-none absolute -right-40 top-1/2 h-[460px] w-[460px] -translate-y-1/2 rounded-full bg-clay/15 blur-[130px]" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-clay/40 bg-clay-soft px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-clay-hover">
            <Sparkles className="h-3.5 w-3.5 text-optic" />
            Free On-Court Evaluation
          </span>
          <h2 className="mt-4 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-chalk sm:text-6xl">
            Book Your <span className="text-clay-hover">Free Trial</span>{" "}
            Session.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-chalk-muted sm:text-base">
            Step onto the red clay, meet our coaches, and experience a live
            mixed batch before enrolling. Loaner racquets are available on
            court.
          </p>
        </div>

        {/* Main Card */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-charcoal-border bg-charcoal-light p-6 shadow-2xl sm:p-10">
          {!submitted ? (
            <>
              {/* 3-Step Progress Indicator */}
              <div className="mb-8 grid grid-cols-3 gap-3 border-b border-charcoal-border pb-6">
                {STEPS.map((s) => {
                  const Icon = s.icon;
                  const isActive = step === s.num;
                  const isDone = step > s.num;

                  return (
                    <div
                      key={s.num}
                      className={`flex items-center gap-2.5 rounded-2xl border px-3 py-2.5 transition sm:px-4 ${
                        isActive
                          ? "border-clay bg-clay-soft/80 text-chalk"
                          : isDone
                          ? "border-optic/40 bg-charcoal text-optic"
                          : "border-charcoal-border bg-charcoal/50 text-chalk-muted"
                      }`}
                    >
                      <div
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                          isActive
                            ? "bg-clay text-chalk"
                            : isDone
                            ? "bg-optic text-charcoal"
                            : "bg-charcoal-light text-chalk-muted"
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          s.num
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="hidden text-[10px] font-semibold uppercase tracking-widest opacity-75 sm:block">
                          Step {s.num}
                        </p>
                        <p className="truncate font-display text-base font-bold uppercase tracking-wide sm:text-lg">
                          {s.label}
                        </p>
                      </div>
                      <Icon className="ml-auto hidden h-4 w-4 opacity-50 md:block" />
                    </div>
                  );
                })}
              </div>

              {/* Validation / Error Banner */}
              {errorMsg && (
                <div className="mb-6 flex items-start gap-2.5 rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Step Content */}
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-chalk-muted">
                        Player Full Name *
                      </label>
                      <input
                        type="text"
                        value={playerName}
                        onChange={(e) => setPlayerName(e.target.value)}
                        placeholder="e.g. Aarav Verma"
                        className="mt-2 w-full rounded-2xl border border-charcoal-border bg-charcoal px-4 py-3.5 text-sm text-chalk placeholder:text-chalk-muted/50 focus:border-clay focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-chalk-muted">
                        Age Group *
                      </label>
                      <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                        {AGE_GROUPS.map((group) => (
                          <button
                            key={group}
                            type="button"
                            onClick={() => setAgeGroup(group)}
                            className={`rounded-2xl border px-4 py-3.5 text-left text-sm font-semibold transition cursor-pointer ${
                              ageGroup === group
                                ? "border-clay bg-clay-soft text-chalk"
                                : "border-charcoal-border bg-charcoal text-chalk-muted hover:border-chalk-muted/50 hover:text-chalk"
                            }`}
                          >
                            {group}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-chalk-muted">
                        Current Experience *
                      </label>
                      <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                        {EXPERIENCE_LEVELS.map((lvl) => (
                          <button
                            key={lvl}
                            type="button"
                            onClick={() => setExperienceLevel(lvl)}
                            className={`rounded-2xl border px-4 py-3.5 text-left text-sm font-semibold transition cursor-pointer ${
                              experienceLevel === lvl
                                ? "border-clay bg-clay-soft text-chalk"
                                : "border-charcoal-border bg-charcoal text-chalk-muted hover:border-chalk-muted/50 hover:text-chalk"
                            }`}
                          >
                            {lvl}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        type="button"
                        onClick={handleNextFromStep1}
                        className="inline-flex items-center gap-2 rounded-full bg-clay px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-chalk transition hover:bg-clay-hover cursor-pointer"
                      >
                        Choose Batch &amp; Slot
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-chalk-muted">
                        Preferred Session Time *
                      </label>
                      <div className="mt-2.5 grid gap-3 sm:grid-cols-3">
                        {(["Morning", "Evening", "Flexible"] as const).map(
                          (batch) => {
                            const active = preferredBatch === batch;
                            return (
                              <button
                                key={batch}
                                type="button"
                                onClick={() => handleBatchChange(batch)}
                                className={`flex items-center justify-center gap-2 rounded-2xl border px-4 py-4 text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                                  active
                                    ? batch === "Evening"
                                      ? "border-optic bg-optic/15 text-optic"
                                      : "border-clay bg-clay-soft text-chalk"
                                    : "border-charcoal-border bg-charcoal text-chalk-muted hover:border-chalk-muted/50 hover:text-chalk"
                                }`}
                              >
                                {batch === "Morning" && (
                                  <Sun className="h-4 w-4" />
                                )}
                                {batch === "Evening" && (
                                  <Moon className="h-4 w-4" />
                                )}
                                {batch === "Flexible" && (
                                  <Clock className="h-4 w-4" />
                                )}
                                {batch}
                              </button>
                            );
                          }
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-chalk-muted">
                        Pick A Preferred Trial Slot *
                      </label>
                      <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                        {SLOTS_BY_BATCH[preferredBatch].map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setPreferredSlot(slot)}
                            className={`rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition cursor-pointer ${
                              preferredSlot === slot
                                ? "border-clay bg-clay-soft text-chalk"
                                : "border-charcoal-border bg-charcoal text-chalk-muted hover:border-chalk-muted/50 hover:text-chalk"
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setErrorMsg(null);
                          setStep(1);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-chalk-muted transition hover:text-chalk cursor-pointer"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        Back
                      </button>

                      <button
                        type="button"
                        onClick={handleNextFromStep2}
                        className="inline-flex items-center gap-2 rounded-full bg-clay px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-chalk transition hover:bg-clay-hover cursor-pointer"
                      >
                        Contact Details
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.form
                    key="step-3"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    {/* Quick Summary Strip */}
                    <div className="rounded-2xl border border-charcoal-border bg-charcoal p-4 text-xs text-chalk-muted">
                      <p className="font-bold uppercase tracking-widest text-clay-hover">
                        Trial Summary
                      </p>
                      <p className="mt-1.5 text-sm text-chalk">
                        <strong>{playerName}</strong> ({ageGroup}) •{" "}
                        {experienceLevel}
                      </p>
                      <p className="mt-1 text-chalk-muted">
                        {preferredBatch} — {preferredSlot}
                      </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-chalk-muted">
                          Phone / WhatsApp Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98XXX XXXXX"
                          className="mt-2 w-full rounded-2xl border border-charcoal-border bg-charcoal px-4 py-3.5 text-sm text-chalk placeholder:text-chalk-muted/50 focus:border-clay focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-chalk-muted">
                          Email (Optional)
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="parent@example.com"
                          className="mt-2 w-full rounded-2xl border border-charcoal-border bg-charcoal px-4 py-3.5 text-sm text-chalk placeholder:text-chalk-muted/50 focus:border-clay focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-chalk-muted">
                        Notes For Coaches (Optional)
                      </label>
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Need a loaner racquet? Registering siblings? Any specific goal?"
                        className="mt-2 w-full rounded-2xl border border-charcoal-border bg-charcoal px-4 py-3 text-sm text-chalk placeholder:text-chalk-muted/50 focus:border-clay focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setErrorMsg(null);
                          setStep(2);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-chalk-muted transition hover:text-chalk cursor-pointer"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        Back
                      </button>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center gap-2 rounded-full bg-clay px-8 py-4 text-xs font-bold uppercase tracking-widest text-chalk shadow-lg shadow-clay/25 transition hover:bg-clay-hover disabled:opacity-60 cursor-pointer"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Confirming Trial...
                          </>
                        ) : (
                          <>
                            Confirm Free Evaluation
                            <CheckCircle2 className="h-4 w-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </>
          ) : (
            /* Confirmation Screen */
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-6 text-center"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-optic/15 text-optic">
                <CheckCircle2 className="h-9 w-9" />
              </div>

              <h3 className="mt-5 font-display text-4xl font-extrabold uppercase tracking-tight text-chalk sm:text-5xl">
                Trial Request Received!
              </h3>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-chalk-muted">
                Thanks, <strong className="text-chalk">{playerName}</strong>.
                Our coaching desk has received your slot preference and will
                confirm your court timing on{" "}
                <strong className="text-chalk">{phone}</strong> shortly.
              </p>

              <div className="mx-auto mt-6 max-w-md rounded-2xl border border-charcoal-border bg-charcoal p-5 text-left text-sm">
                <div className="flex justify-between py-1.5">
                  <span className="text-chalk-muted">Batch</span>
                  <span className="font-semibold text-chalk">
                    {preferredBatch}
                  </span>
                </div>
                <div className="flex justify-between gap-4 border-t border-charcoal-border py-1.5">
                  <span className="text-chalk-muted">Slot</span>
                  <span className="text-right font-semibold text-optic">
                    {preferredSlot}
                  </span>
                </div>
                <div className="flex justify-between border-t border-charcoal-border py-1.5">
                  <span className="text-chalk-muted">Age Group</span>
                  <span className="font-semibold text-chalk">{ageGroup}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="mt-8 rounded-full border border-charcoal-border bg-charcoal px-6 py-3 text-xs font-bold uppercase tracking-widest text-chalk transition hover:border-clay hover:text-clay-hover cursor-pointer"
              >
                Book Another Player
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}