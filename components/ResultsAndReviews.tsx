"use client";

import { motion } from "motion/react";
import { Trophy, Star, Quote, Medal } from "lucide-react";
import { WALL_OF_FAME, TESTIMONIALS } from "@/data/results";

export default function ResultsAndReviews() {
  return (
    <section
      id="results"
      className="relative border-b border-charcoal-border bg-charcoal py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Wall of Fame Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-clay-hover">
              Wall Of Fame
            </p>
            <h2 className="mt-3 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-chalk sm:text-6xl">
              Results Forged On{" "}
              <span className="text-clay-hover">Red Clay.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-chalk-muted">
            From first-time district appearances to AITA main-draw trophies, we
            track measurable growth every season.
          </p>
        </div>

        {/* Tournament Results Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WALL_OF_FAME.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="group relative overflow-hidden rounded-3xl border border-charcoal-border bg-charcoal-light p-6 transition hover:border-clay/60"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-clay-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-clay-hover">
                  <Trophy className="h-3 w-3 text-optic" />
                  {item.achievement}
                </span>
                <span className="font-display text-lg font-bold text-chalk-muted">
                  {item.year}
                </span>
              </div>

              <h3 className="mt-6 font-display text-3xl font-bold uppercase tracking-wide text-chalk">
                {item.playerName}
              </h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-optic">
                {item.category}
              </p>

              <div className="mt-5 flex items-center gap-2 border-t border-charcoal-border pt-4 text-xs text-chalk-muted">
                <Medal className="h-4 w-4 shrink-0 text-clay-hover" />
                <span>{item.tournament}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials Sub-Section */}
        <div className="mt-20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-optic">
                Parents &amp; Players
              </p>
              <h3 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-chalk">
                Trusted By Families &amp; Competitors
              </h3>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((review, idx) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="flex flex-col justify-between rounded-3xl border border-charcoal-border bg-charcoal-light/80 p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 text-optic">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-3.5 w-3.5 fill-current"
                        />
                      ))}
                    </div>
                    <Quote className="h-6 w-6 text-clay/40" />
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-chalk">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-charcoal-border pt-4">
                  <p className="font-display text-xl font-bold uppercase tracking-wide text-chalk">
                    {review.author}
                  </p>
                  <p className="text-xs text-chalk-muted">
                    {review.relation} •{" "}
                    <span className="text-clay-hover">{review.batch}</span>
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}