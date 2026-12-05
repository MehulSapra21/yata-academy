"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Check, Sun, Moon, ArrowUpRight, Info, Sparkles, Clock } from "lucide-react";
import { TRAINING_PLANS, FEE_NOTES } from "@/data/academy";

function formatINR(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function ProgramsAndFees() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "quarterly">(
    "monthly"
  );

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
              Fee Structure
            </p>
            <h2 className="mt-3 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-chalk sm:text-6xl">
              Simple Plans.{" "}
              <span className="text-clay-hover">Same Fee For Everyone.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-chalk-muted sm:text-base">
              No complicated age tiers—just choose how many days a week and how
              many hours per session you want to train on red clay.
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
                SAVE
              </span>
            </button>
          </div>
        </div>

        {/* 4 Training Plan Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {TRAINING_PLANS.map((plan, idx) => {
            const displayPrice =
              billingCycle === "monthly" ? plan.monthlyFee : plan.quarterlyFee;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.06 }}
                className={`relative flex flex-col justify-between rounded-3xl border p-6 transition ${
                  plan.popular
                    ? "border-clay/70 bg-gradient-to-b from-clay-soft/60 to-charcoal-light shadow-xl shadow-clay/10"
                    : "border-charcoal-border bg-charcoal-light hover:border-chalk-muted/40"
                }`}
              >
                <div>
                  {/* Top Badges */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-charcoal-border bg-charcoal px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-clay-hover">
                      <Clock className="h-3 w-3" />
                      {plan.duration}
                    </span>

                    {plan.popular && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-optic px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-charcoal">
                        <Sparkles className="h-3 w-3" /> Popular
                      </span>
                    )}
                  </div>

                  {/* Plan Heading */}
                  <h3 className="mt-5 font-display text-3xl font-extrabold uppercase tracking-tight text-chalk">
                    {plan.frequency}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-optic">
                    {plan.duration}
                  </p>

                  {/* Price */}
                  <div className="mt-5 flex items-baseline gap-1.5 border-y border-charcoal-border/80 py-5">
                    <span className="font-display text-4xl font-extrabold tracking-tight text-chalk xl:text-5xl">
                      {formatINR(displayPrice)}
                    </span>
                    <span className="text-[11px] font-medium uppercase tracking-wider text-chalk-muted">
                      / {billingCycle === "monthly" ? "mo" : "3 mos"}
                    </span>
                  </div>

                  {/* Batch Availability */}
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                    {plan.batches.includes("Morning") && (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-clay-soft/80 px-2.5 py-1 font-semibold text-clay-hover">
                        <Sun className="h-3 w-3" /> Morning
                      </span>
                    )}
                    {plan.batches.includes("Evening") && (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-charcoal px-2.5 py-1 font-semibold text-optic">
                        <Moon className="h-3 w-3" /> Evening
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <p className="mt-4 text-sm leading-relaxed text-chalk-muted">
                    {plan.description}
                  </p>

                  {/* Highlights */}
                  <ul className="mt-5 space-y-2.5">
                    {plan.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-chalk"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-optic" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="mt-7 pt-3">
                  <Link
                    href="#book-trial"
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-xs font-bold uppercase tracking-widest transition ${
                      plan.popular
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
        </div>

        {/* Fee Notes Bar */}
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