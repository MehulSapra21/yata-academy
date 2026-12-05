"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Calendar, Sun, Moon, Award, Users } from "lucide-react";

const quickStats = [
  {
    icon: Sun,
    label: "Morning Batches",
    value: "6:00 – 7:30 AM",
  },
  {
    icon: Moon,
    label: "Floodlit Evenings",
    value: "4:00 – 8:00 PM",
  },
  {
    icon: Award,
    label: "Court Surface",
    value: "Pro Red Clay",
  },
  {
    icon: Users,
    label: "Training Ratio",
    value: "Max 6:1 Per Court",
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-charcoal-border bg-charcoal">
      {/* Optional Real Background Media Slot:
          Drop a photo or looping video into /public (e.g., public/hero-court.mp4) and uncomment below:

      <video
        autoPlay
        loop
        muted
        playsInline
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
      >
        <source src="/hero-court.mp4" type="video/mp4" />
      </video>
      */}

      {/* Atmospheric Clay Glow & Court Line Geometry */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-32 -top-32 h-[540px] w-[540px] rounded-full bg-clay/20 blur-[130px]" />
        <div className="absolute -bottom-40 -left-24 h-[420px] w-[420px] rounded-full bg-clay/10 blur-[120px]" />

        <svg
          className="absolute inset-0 h-full w-full opacity-[0.07]"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1200 700"
        >
          <rect
            x="120"
            y="70"
            width="960"
            height="560"
            fill="none"
            stroke="#F6F4F0"
            strokeWidth="2"
          />
          <line x1="120" y1="145" x2="1080" y2="145" stroke="#F6F4F0" strokeWidth="1.5" />
          <line x1="120" y1="555" x2="1080" y2="555" stroke="#F6F4F0" strokeWidth="1.5" />
          <line x1="600" y1="40" x2="600" y2="660" stroke="#C85A32" strokeWidth="2.5" strokeDasharray="8 6" />
          <line x1="360" y1="145" x2="360" y2="555" stroke="#F6F4F0" strokeWidth="1.5" />
          <line x1="840" y1="145" x2="840" y2="555" stroke="#F6F4F0" strokeWidth="1.5" />
          <line x1="360" y1="350" x2="840" y2="350" stroke="#F6F4F0" strokeWidth="1.5" />
        </svg>

        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/20 via-transparent to-charcoal" />
      </div>

      {/* Main Hero Content */}
      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 lg:px-8 lg:pb-28 lg:pt-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Headline & CTAs */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-clay/40 bg-clay-soft/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-clay-hover backdrop-blur-sm"
            >
              <span className="h-2 w-2 rounded-full bg-optic animate-pulse" />
              Red Clay Courts • Morning &amp; Evening Batches
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-6 font-display text-6xl font-extrabold uppercase leading-[0.94] tracking-tight text-chalk sm:text-7xl lg:text-8xl"
            >
              Built On <span className="text-clay-hover">Red Clay.</span>
              <br />
              Trained To Compete.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-chalk-muted sm:text-lg"
            >
              Welcome to{" "}
              <span className="font-semibold text-chalk">
                YATA — Young Achievers Tennis Academy
              </span>
              . Structured coaching for beginners, rising juniors, adult
              players, and tournament athletes—designed to sharpen footwork,
              topspin, and match temperament.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                href="#book-trial"
                className="group inline-flex items-center gap-2 rounded-full bg-clay px-7 py-4 text-xs font-bold uppercase tracking-widest text-chalk shadow-lg shadow-clay/25 transition hover:bg-clay-hover"
              >
                Book Free Evaluation
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="#programs"
                className="inline-flex items-center gap-2 rounded-full border border-charcoal-border bg-charcoal-light/80 px-7 py-4 text-xs font-bold uppercase tracking-widest text-chalk transition hover:border-chalk-muted hover:bg-charcoal-light"
              >
                Programs &amp; Fees
              </Link>

              <Link
                href="#schedule"
                className="inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-chalk-muted transition hover:text-optic"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-charcoal-border bg-charcoal-light">
                  <Calendar className="h-3.5 w-3.5 text-optic" />
                </span>
                View Batch Timings
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Live Academy Highlight Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="lg:col-span-4"
          >
            <div className="relative overflow-hidden rounded-2xl border border-charcoal-border bg-charcoal-light/90 p-6 shadow-2xl backdrop-blur-md">
              <div className="absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-clay/15" />

              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-clay-hover">
                Why Train On Clay?
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-tight text-chalk">
                Longer Rallies. Smarter Point Construction.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-chalk-muted">
                Red clay rewards patience, sliding footwork, and heavy
                spin—while staying significantly easier on growing knees and
                ankles than hard courts.
              </p>

              <div className="mt-6 space-y-3 border-t border-charcoal-border pt-5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-chalk-muted">Age Groups</span>
                  <span className="font-semibold text-chalk">5 yrs to Adults</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-chalk-muted">Batch Formats</span>
                  <span className="font-semibold text-chalk">Mixed Group &amp; 1-on-1</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-chalk-muted">First Step</span>
                  <span className="font-semibold text-optic">Free Trial Session</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32 }}
          className="mt-16 grid grid-cols-2 gap-4 border-t border-charcoal-border pt-8 sm:grid-cols-4"
        >
          {quickStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex items-start gap-3 rounded-xl border border-charcoal-border/60 bg-charcoal-light/40 p-4"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-clay-soft text-clay-hover">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-chalk-muted">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 font-display text-xl font-bold uppercase tracking-wide text-chalk">
                    {stat.value}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}