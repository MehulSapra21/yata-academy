"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, ChevronDown, Trophy, Clock } from "lucide-react";
import { ACADEMY_COACHES } from "@/data/academy";

export default function CoachesSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleCoach = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="coaches"
      className="relative border-b border-charcoal-border bg-charcoal-light/30 py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-clay-hover">
            Coaching Team
          </p>
          <h2 className="mt-3 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-chalk sm:text-6xl">
            Mentors Who Build{" "}
            <span className="text-clay-hover">Complete Players.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-chalk-muted sm:text-base">
            Every YATA batch is led by certified coaches who actively feed,
            rally, and chart player progress on court. Click any coach card to
            view full credentials.
          </p>
        </div>

        {/* Coaches Grid */}
        <div className="mt-12 grid items-start gap-6 md:grid-cols-3">
          {ACADEMY_COACHES.map((coach) => {
            const isOpen = expandedId === coach.id;

            return (
              <div
                key={coach.id}
                className={`overflow-hidden rounded-3xl border transition ${
                  isOpen
                    ? "border-clay/60 bg-charcoal-light shadow-xl shadow-clay/10"
                    : "border-charcoal-border bg-charcoal-light hover:border-chalk-muted/40"
                }`}
              >
                {/* Top Visual Header */}
                <div className="relative flex items-center gap-4 border-b border-charcoal-border/80 bg-gradient-to-r from-clay-soft/70 to-charcoal-light p-6">
                  {/* Avatar Initials (swap with <img> once you add real coach photos) */}
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-clay/50 bg-charcoal font-display text-3xl font-extrabold text-clay-hover">
                    {coach.initials}
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-chalk">
                      {coach.name}
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-wider text-clay-hover">
                      {coach.role}
                    </p>
                    <p className="mt-1 text-xs text-chalk-muted">
                      {coach.experience}
                    </p>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  {/* Certification Badge */}
                  <div className="inline-flex items-center gap-2 rounded-full border border-charcoal-border bg-charcoal px-3 py-1.5 text-xs font-semibold text-chalk">
                    <Award className="h-3.5 w-3.5 text-optic" />
                    {coach.certification}
                  </div>

                  {/* Short Bio */}
                  <p className="mt-4 text-sm leading-relaxed text-chalk-muted">
                    {coach.shortBio}
                  </p>

                  {/* Specialty Pills */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {coach.specialties.map((spec) => (
                      <span
                        key={spec}
                        className="rounded-lg bg-charcoal px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-chalk-muted"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  {/* Expandable Details */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-6 space-y-4 border-t border-charcoal-border pt-5">
                          <div className="flex items-center gap-2 text-xs font-medium text-chalk">
                            <Clock className="h-3.5 w-3.5 text-clay-hover" />
                            <span>
                              <strong className="text-chalk-muted">
                                Primary Batches:
                              </strong>{" "}
                              {coach.batchFocus}
                            </span>
                          </div>

                          <p className="text-sm leading-relaxed text-chalk-muted">
                            {coach.fullBio}
                          </p>

                          <div>
                            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-optic">
                              <Trophy className="h-3.5 w-3.5" />
                              Highlights
                            </p>
                            <ul className="mt-2.5 space-y-2 text-xs text-chalk">
                              {coach.achievements.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2"
                                >
                                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-clay-hover" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Expand / Collapse Button */}
                  <button
                    onClick={() => toggleCoach(coach.id)}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-charcoal-border bg-charcoal py-2.5 text-xs font-bold uppercase tracking-wider text-chalk transition hover:border-clay hover:text-clay-hover cursor-pointer"
                  >
                    {isOpen ? "Hide Full Profile" : "View Full Profile"}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}