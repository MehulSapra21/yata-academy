"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  Check,
  Sun,
  Moon,
  ArrowUpRight,
  Info,
  Sparkles,
} from "lucide-react";
import {
  ACADEMY_PROGRAMS,
  FEE_NOTES,
  type ProgramCategory,
} from "@/data/academy";

const categories: ("All" | ProgramCategory)[] = [
  "All",
  "Kids",
  "Juniors",
  "Adults",
  "High-Performance",
  "1-on-1",
];

function formatINR(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function ProgramsAndFees() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProgramCategory
  >("All");
  const [billingCycle, setBillingCycle] = useState<"monthly" | "quarterly">(
    "monthly"
  );

  const filteredPrograms =
    selectedCategory === "All"
      ? ACADEMY_PROGRAMS
      : ACADEMY_PROGRAMS.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="programs"
      className="relative border-b border-charcoal-border bg-charcoal py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-clay-hover">
              Programs &amp; Fee Structure
            </p>
            <h2 className="mt-3 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-chalk sm:text-6xl">
              Clear Pathways.{" "}
              <span className="text-clay-hover">Transparent Fees.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-chalk-muted sm:text-base">
              Filter by age or training format to compare our morning and
              evening red-clay batches. Switch between monthly and quarterly
              plans to see fee savings.
            </p>
          </div>

          {/* Monthly / Quarterly Billing Toggle */}
          <div className="inline-flex w-fit items-center rounded-full border border-charcoal-border bg-charcoal-light p-1.5">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                billingCycle === "monthly"
                  ? "bg-clay text-chalk shadow-md"
                  : "text-chalk-muted hover:text-chalk"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("quarterly")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                billingCycle === "quarterly"
                  ? "bg-optic text-charcoal shadow-md"
                  : "text-chalk-muted hover:text-chalk"
              }`}
            >
              Quarterly
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                  billingCycle === "quarterly"
                    ? "bg-charcoal text-optic"
                    : "bg-clay-soft text-clay-hover"
                }`}
              >
                SAVE ~10%
              </span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full border px-5 py-2 text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                  active
                    ? "border-clay bg-clay-soft text-chalk"
                    : "border-charcoal-border bg-charcoal-light/60 text-chalk-muted hover:border-chalk-muted hover:text-chalk"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Program Cards Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredPrograms.map((program) => {
              const displayPrice =
                billingCycle === "monthly"
                  ? program.monthlyFee
                  : program.quarterlyFee;

              return (
                <motion.div
                  key={program.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className={`relative flex flex-col justify-between rounded-3xl border p-7 transition ${
                    program.popular
                      ? "border-clay/70 bg-gradient-to-b from-clay-soft/60 to-charcoal-light shadow-xl shadow-clay/10"
                      : "border-charcoal-border bg-charcoal-light hover:border-chalk-muted/40"
                  }`}
                >
                  <div>
                    {/* Top Tags Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-charcoal-border bg-charcoal px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-clay-hover">
                        {program.ageGroup}
                      </span>

                      {program.popular && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-optic px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-charcoal">
                          <Sparkles className="h-3 w-3" /> Most Popular
                        </span>
                      )}
                    </div>

                    {/* Title & Level */}
                    <h3 className="mt-5 font-display text-3xl font-bold uppercase tracking-tight text-chalk">
                      {program.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium uppercase tracking-wider text-chalk-muted">
                      {program.level}
                    </p>

                    {/* Fee Display */}
                    <div className="mt-6 flex items-baseline gap-2 border-y border-charcoal-border/80 py-5">
                      <span className="font-display text-5xl font-extrabold tracking-tight text-chalk">
                        {formatINR(displayPrice)}
                      </span>
                      <span className="text-xs font-medium uppercase tracking-wider text-chalk-muted">
                        / {billingCycle === "monthly" ? "month" : "quarter (3 mos)"}
                      </span>
                    </div>

                    {/* Schedule Meta Pills */}
                    <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-lg bg-charcoal px-2.5 py-1.5 font-medium text-chalk">
                        {program.sessionsPerWeek}
                      </span>
                      <span className="rounded-lg bg-charcoal px-2.5 py-1.5 font-medium text-chalk-muted">
                        {program.sessionDuration}
                      </span>
                      {program.batches.includes("Morning") && (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-clay-soft/80 px-2.5 py-1.5 font-semibold text-clay-hover">
                          <Sun className="h-3 w-3" /> Morning
                        </span>
                      )}
                      {program.batches.includes("Evening") && (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-charcoal px-2.5 py-1.5 font-semibold text-optic">
                          <Moon className="h-3 w-3" /> Evening
                        </span>
                      )}
                    </div>

                    {/* Description */}
                    <p className="mt-5 text-sm leading-relaxed text-chalk-muted">
                      {program.description}
                    </p>

                    {/* Highlights */}
                    <ul className="mt-5 space-y-2.5">
                      {program.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-chalk"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-optic" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card CTA */}
                  <div className="mt-8 pt-4">
                    <Link
                      href="#book-trial"
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-xs font-bold uppercase tracking-widest transition ${
                        program.popular
                          ? "bg-clay text-chalk hover:bg-clay-hover"
                          : "border border-charcoal-border bg-charcoal text-chalk hover:border-clay hover:bg-clay-soft"
                      }`}
                    >
                      Book Free Trial
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Fee Policies / Notes Bar */}
        <div className="mt-10 rounded-2xl border border-charcoal-border bg-charcoal-light/70 p-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-clay-hover">
            <Info className="h-4 w-4" />
            Good To Know — Fee &amp; Trial Notes
          </div>
          <ul className="mt-4 grid gap-3 text-sm text-chalk-muted md:grid-cols-3">
            {FEE_NOTES.map((note) => (
              <li key={note} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-optic" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}