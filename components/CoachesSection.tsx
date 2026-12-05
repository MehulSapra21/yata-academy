"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Award, Trophy, Clock, CheckCircle2 } from "lucide-react";
import { HEAD_COACH } from "@/data/academy";

export default function CoachesSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="coaches"
      className="relative border-b border-charcoal-border bg-charcoal-light/30 py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-clay-hover">
            Head Coach
          </p>
          <h2 className="mt-3 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-chalk sm:text-6xl">
            Led By Nearly{" "}
            <span className="text-clay-hover">20 Years On Court.</span>
          </h2>
        </div>

        {/* Single Head Coach Spotlight Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mt-10 overflow-hidden rounded-3xl border border-charcoal-border bg-charcoal-light shadow-2xl"
        >
          <div className="grid lg:grid-cols-12">
            {/* Left Column: Portrait Photo Frame (5 cols) */}
            <div className="relative min-h-[360px] overflow-hidden border-b border-charcoal-border bg-gradient-to-br from-clay-soft via-charcoal to-charcoal-light lg:col-span-5 lg:min-h-[480px] lg:border-b-0 lg:border-r">
              {HEAD_COACH.photoUrl && !imgError ? (
                <img
                  src={HEAD_COACH.photoUrl}
                  alt={HEAD_COACH.name}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full min-h-[360px] flex-col items-center justify-center p-8 text-center">
                  <div className="flex h-28 w-28 items-center justify-center rounded-3xl border border-clay/50 bg-charcoal font-display text-5xl font-extrabold text-clay-hover shadow-xl">
                    {HEAD_COACH.initials}
                  </div>
                  <p className="mt-4 text-xs font-medium uppercase tracking-widest text-chalk-muted">
                    Add photo at public/rohit-sardana.jpg
                  </p>
                </div>
              )}

              {/* Subtle Bottom Gradient & Experience Badge */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-charcoal via-charcoal/60 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-clay/50 bg-charcoal/85 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-optic backdrop-blur-md">
                  <Award className="h-3.5 w-3.5" />
                  ~20 Years Experience
                </span>
              </div>
            </div>

            {/* Right Column: Coach Profile & Credentials (7 cols) */}
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-clay-hover">
                  {HEAD_COACH.role}
                </p>
                <h3 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-chalk sm:text-5xl">
                  {HEAD_COACH.name}
                </h3>

                {/* Credential Pill */}
                <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-charcoal-border bg-charcoal px-4 py-1.5 text-xs font-semibold text-chalk">
                  <CheckCircle2 className="h-3.5 w-3.5 text-optic" />
                  {HEAD_COACH.certification}
                </div>

                {/* Bio */}
                <p className="mt-6 text-sm leading-relaxed text-chalk sm:text-base">
                  {HEAD_COACH.shortBio}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-chalk-muted">
                  {HEAD_COACH.fullBio}
                </p>

                {/* Specialties */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {HEAD_COACH.specialties.map((spec) => (
                    <span
                      key={spec}
                      className="rounded-xl border border-charcoal-border bg-charcoal px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-chalk-muted"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                {/* Highlights */}
                <div className="mt-7 border-t border-charcoal-border pt-6">
                  <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-optic">
                    <Trophy className="h-3.5 w-3.5" />
                    Coaching Highlights
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm text-chalk">
                    {HEAD_COACH.achievements.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-clay-hover" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Batch Focus Footer */}
              <div className="mt-7 flex items-center gap-2.5 rounded-2xl border border-charcoal-border bg-charcoal/80 px-4 py-3 text-xs text-chalk-muted">
                <Clock className="h-4 w-4 shrink-0 text-clay-hover" />
                <span>
                  <strong className="text-chalk">On Court:</strong>{" "}
                  {HEAD_COACH.batchFocus}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}