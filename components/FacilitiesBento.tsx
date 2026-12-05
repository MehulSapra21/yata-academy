"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sun,
  Moon,
  Sparkles,
  ShieldCheck,
  Users,
  Activity,
  Droplets,
  Lightbulb,
} from "lucide-react";

export default function FacilitiesBento() {
  const [mode, setMode] = useState<"day" | "night">("day");

  return (
    <section
      id="facilities"
      className="relative border-b border-charcoal-border bg-charcoal py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-clay-hover">
              The Grounds
            </p>
            <h2 className="mt-3 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-chalk sm:text-6xl">
              Built For Morning Grind &amp;{" "}
              <span className="text-clay-hover">Floodlit Evenings.</span>
            </h2>
          </div>

          {/* Interactive Day / Night Switcher */}
          <div className="inline-flex w-fit items-center rounded-full border border-charcoal-border bg-charcoal-light p-1.5">
            <button
              onClick={() => setMode("day")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                mode === "day"
                  ? "bg-clay text-chalk shadow-md"
                  : "text-chalk-muted hover:text-chalk"
              }`}
            >
              <Sun className="h-3.5 w-3.5" />
              Morning Clay
            </button>
            <button
              onClick={() => setMode("night")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                mode === "night"
                  ? "bg-optic text-charcoal shadow-md"
                  : "text-chalk-muted hover:text-chalk"
              }`}
            >
              <Moon className="h-3.5 w-3.5" />
              Floodlit Night
            </button>
          </div>
        </div>

        {/* Interactive Day vs. Night Court Showcase Card */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-charcoal-border bg-charcoal-light">
          <div className="grid lg:grid-cols-12">
            {/* Visual Court Canvas (7 cols) */}
            <div className="relative min-h-[340px] overflow-hidden lg:col-span-7 lg:min-h-[420px]">
              <AnimatePresence mode="wait">
                {mode === "day" ? (
                  <motion.div
                    key="day-court"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 bg-gradient-to-br from-[#d97745] via-[#b84c27] to-[#7a2e16]"
                  >
                    {/* Replace with your real morning photo later:
                    <img src="/court-day.jpg" alt="YATA Morning Clay Court" className="h-full w-full object-cover" /> */}

                    {/* Warm Morning Sunlight Flare */}
                    <div className="absolute -left-16 -top-16 h-72 w-72 rounded-full bg-amber-200/35 blur-[80px]" />

                    {/* Stylized Perspective Clay Court SVG */}
                    <svg
                      className="absolute inset-0 h-full w-full opacity-80"
                      viewBox="0 0 800 450"
                      preserveAspectRatio="xMidYMid slice"
                    >
                      <polygon
                        points="170,90 630,90 740,390 60,390"
                        fill="rgba(184, 76, 39, 0.45)"
                        stroke="#F6F4F0"
                        strokeWidth="3"
                      />
                      {/* Singles Lines */}
                      <line x1="230" y1="90" x2="145" y2="390" stroke="#F6F4F0" strokeWidth="2.5" />
                      <line x1="570" y1="90" x2="655" y2="390" stroke="#F6F4F0" strokeWidth="2.5" />
                      {/* Service Lines */}
                      <line x1="205" y1="165" x2="595" y2="165" stroke="#F6F4F0" strokeWidth="2.5" />
                      <line x1="170" y1="295" x2="630" y2="295" stroke="#F6F4F0" strokeWidth="2.5" />
                      {/* Center Service Line */}
                      <line x1="400" y1="165" x2="400" y2="295" stroke="#F6F4F0" strokeWidth="2.5" />
                      {/* Net */}
                      <line x1="95" y1="228" x2="705" y2="228" stroke="#121314" strokeWidth="6" />
                      <line x1="95" y1="224" x2="705" y2="224" stroke="#F6F4F0" strokeWidth="3" />
                    </svg>

                    <div className="absolute bottom-5 left-5 rounded-full bg-charcoal/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-chalk backdrop-blur-md">
                      6:00 AM – 9:30 AM • Crisp Morning Air
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="night-court"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 bg-gradient-to-br from-[#161922] via-[#2c1a16] to-[#121314]"
                  >
                    {/* Replace with your real night photo later:
                    <img src="/court-night.jpg" alt="YATA Floodlit Clay Court" className="h-full w-full object-cover" /> */}

                    {/* LED Floodlight Beams */}
                    <div className="absolute left-12 top-0 h-64 w-64 rounded-full bg-optic/20 blur-[90px]" />
                    <div className="absolute right-12 top-0 h-64 w-64 rounded-full bg-amber-100/20 blur-[90px]" />

                    {/* Stylized Perspective Night Clay Court SVG */}
                    <svg
                      className="absolute inset-0 h-full w-full opacity-90"
                      viewBox="0 0 800 450"
                      preserveAspectRatio="xMidYMid slice"
                    >
                      <polygon
                        points="170,90 630,90 740,390 60,390"
                        fill="rgba(165, 67, 34, 0.55)"
                        stroke="#F6F4F0"
                        strokeWidth="3"
                      />
                      <line x1="230" y1="90" x2="145" y2="390" stroke="#F6F4F0" strokeWidth="2.5" />
                      <line x1="570" y1="90" x2="655" y2="390" stroke="#F6F4F0" strokeWidth="2.5" />
                      <line x1="205" y1="165" x2="595" y2="165" stroke="#F6F4F0" strokeWidth="2.5" />
                      <line x1="170" y1="295" x2="630" y2="295" stroke="#F6F4F0" strokeWidth="2.5" />
                      <line x1="400" y1="165" x2="400" y2="295" stroke="#F6F4F0" strokeWidth="2.5" />
                      {/* Net */}
                      <line x1="95" y1="228" x2="705" y2="228" stroke="#0a0a0b" strokeWidth="6" />
                      <line x1="95" y1="224" x2="705" y2="224" stroke="#D4E830" strokeWidth="3" />
                    </svg>

                    <div className="absolute bottom-5 left-5 rounded-full bg-charcoal/85 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-optic backdrop-blur-md">
                      4:00 PM – 8:30 PM • Anti-Glare LED Floodlights
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Info Panel (5 cols) */}
            <div className="flex flex-col justify-between p-8 lg:col-span-5 lg:p-10">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-charcoal-border bg-charcoal px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-clay-hover">
                  {mode === "day" ? (
                    <>
                      <Sun className="h-3.5 w-3.5" /> Morning Sessions
                    </>
                  ) : (
                    <>
                      <Lightbulb className="h-3.5 w-3.5 text-optic" /> Evening
                      Under Lights
                    </>
                  )}
                </span>

                <h3 className="mt-5 font-display text-4xl font-bold uppercase leading-tight text-chalk">
                  {mode === "day"
                    ? "Freshly Rolled & Watered Clay Every Dawn"
                    : "High-Visibility Evening Drills & Match Play"}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-chalk-muted">
                  {mode === "day"
                    ? "Start the day on brushed, freshly watered red clay. Ideal for adult fitness players, early-bird juniors, and technical stroke-building before school or work."
                    : "After-school junior academies and working-professional batches run seamlessly under anti-glare LED floodlights—clear ball tracking with zero shadows."}
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-charcoal-border pt-6">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-chalk-muted">
                    Surface Feel
                  </p>
                  <p className="mt-1 font-display text-xl font-bold uppercase text-chalk">
                    {mode === "day" ? "True Bounce" : "Consistent Grip"}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-chalk-muted">
                    Best For
                  </p>
                  <p className="mt-1 font-display text-xl font-bold uppercase text-chalk">
                    {mode === "day" ? "Technique & Cardio" : "Batches & Sets"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-6 grid gap-6 md:grid-cols-6">
          {/* Card 1: Wide Feature (3 cols) */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col justify-between rounded-3xl border border-charcoal-border bg-charcoal-light p-8 md:col-span-3"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-clay-soft text-clay-hover">
              <Droplets className="h-6 w-6" />
            </div>
            <div className="mt-8">
              <p className="text-xs font-bold uppercase tracking-widest text-clay-hover">
                Daily Court Care
              </p>
              <h3 className="mt-2 font-display text-3xl font-bold uppercase text-chalk">
                Tournament-Grade Red Clay
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-chalk-muted">
                Brushed, lined, and watered daily to maintain uniform bounce and
                controlled sliding—protecting joints during long practice blocks.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Wide Feature (3 cols) */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col justify-between rounded-3xl border border-charcoal-border bg-charcoal-light p-8 md:col-span-3"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-clay-soft text-optic">
              <Users className="h-6 w-6" />
            </div>
            <div className="mt-8">
              <p className="text-xs font-bold uppercase tracking-widest text-optic">
                Individual Attention
              </p>
              <h3 className="mt-2 font-display text-3xl font-bold uppercase text-chalk">
                Capped 4:1 Player-to-Coach Ratio
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-chalk-muted">
                No crowded 12-kid lines. Every player gets high ball volume,
                real-time grip &amp; footwork corrections, and structured rally targets.
              </p>
            </div>
          </motion.div>

          {/* Card 3: 2 cols */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="rounded-3xl border border-charcoal-border bg-charcoal-light p-7 md:col-span-2"
          >
            <Activity className="h-6 w-6 text-clay-hover" />
            <h3 className="mt-5 font-display text-2xl font-bold uppercase text-chalk">
              Footwork &amp; Conditioning
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-chalk-muted">
              Agility ladders, resistance bands, and clay-specific recovery
              drills integrated into every intermediate and tournament batch.
            </p>
          </motion.div>

          {/* Card 4: 2 cols */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="rounded-3xl border border-charcoal-border bg-charcoal-light p-7 md:col-span-2"
          >
            <Sparkles className="h-6 w-6 text-optic" />
            <h3 className="mt-5 font-display text-2xl font-bold uppercase text-chalk">
              Weekend Match Play
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-chalk-muted">
              Supervised ladder matches and practice sets every weekend so
              players learn tiebreaks, serve routines, and point construction.
            </p>
          </motion.div>

          {/* Card 5: 2 cols */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="rounded-3xl border border-charcoal-border bg-charcoal-light p-7 md:col-span-2"
          >
            <ShieldCheck className="h-6 w-6 text-clay-hover" />
            <h3 className="mt-5 font-display text-2xl font-bold uppercase text-chalk">
              Parent Viewing &amp; Shade
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-chalk-muted">
              Shaded courtside seating, chilled drinking water stations, and
              equipment loaner racquets for first-time trial players.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}