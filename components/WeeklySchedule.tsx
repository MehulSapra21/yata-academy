"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { Sun, Moon, Clock, Users, ArrowUpRight, CalendarOff } from "lucide-react";
import {
  DAYS_OF_WEEK,
  WEEKLY_SCHEDULE,
  type DayKey,
  type SessionPeriod,
} from "@/data/schedule";

export default function WeeklySchedule() {
  const [selectedDay, setSelectedDay] = useState<DayKey>("Mon");
  const [periodFilter, setPeriodFilter] = useState<"All" | SessionPeriod>("All");

  const slots = WEEKLY_SCHEDULE[selectedDay].filter((slot) =>
    periodFilter === "All" ? true : slot.period === periodFilter
  );

  const selectedDayLabel =
    DAYS_OF_WEEK.find((d) => d.key === selectedDay)?.label ?? selectedDay;

  return (
    <section
      id="schedule"
      className="relative border-b border-charcoal-border bg-charcoal-light/40 py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading + Morning/Evening Filter */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-clay-hover">
              Weekly Timetable
            </p>
            <h2 className="mt-3 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-chalk sm:text-6xl">
              Morning &amp; Evening{" "}
              <span className="text-clay-hover">Batch Schedule.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-chalk-muted sm:text-base">
              Morning <span className="text-chalk font-medium">Adults Only</span>{" "}
              batches run Tuesday to Sunday (6:00 – 7:30 AM). Evening batches
              run Monday to Saturday (4:00 – 8:00 PM), with 7:00 – 8:00 PM
              reserved exclusively for adults.
            </p>
          </div>

          {/* Period Filter Pills */}
          <div className="inline-flex w-fit items-center rounded-full border border-charcoal-border bg-charcoal p-1.5">
            {(["All", "Morning", "Evening"] as const).map((period) => {
              const active = periodFilter === period;
              return (
                <button
                  key={period}
                  onClick={() => setPeriodFilter(period)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                    active
                      ? period === "Evening"
                        ? "bg-optic text-charcoal shadow-md"
                        : "bg-clay text-chalk shadow-md"
                      : "text-chalk-muted hover:text-chalk"
                  }`}
                >
                  {period === "Morning" && <Sun className="h-3.5 w-3.5" />}
                  {period === "Evening" && <Moon className="h-3.5 w-3.5" />}
                  {period}
                </button>
              );
            })}
          </div>
        </div>

        {/* Day Selector Tabs */}
        <div className="mt-10 flex gap-2 overflow-x-auto pb-2">
          {DAYS_OF_WEEK.map((day) => {
            const active = selectedDay === day.key;
            return (
              <button
                key={day.key}
                onClick={() => setSelectedDay(day.key)}
                className={`min-w-[76px] flex-1 rounded-2xl border px-4 py-3 text-center transition cursor-pointer ${
                  active
                    ? "border-clay bg-clay-soft text-chalk shadow-md"
                    : "border-charcoal-border bg-charcoal text-chalk-muted hover:border-chalk-muted/50 hover:text-chalk"
                }`}
              >
                <span className="block font-display text-xl font-bold uppercase tracking-wider">
                  {day.key}
                </span>
              </button>
            );
          })}
        </div>

        {/* Slots List */}
        <div className="mt-6">
          <div className="mb-4 flex items-center justify-between text-xs font-semibold uppercase tracking-widest text-chalk-muted">
            <span>{selectedDayLabel} Sessions</span>
            <span>
              {slots.length} {slots.length === 1 ? "Slot" : "Slots"} Shown
            </span>
          </div>

          <AnimatePresence mode="wait">
            {slots.length === 0 ? (
              <motion.div
                key={`empty-${selectedDay}-${periodFilter}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col items-center justify-center rounded-3xl border border-charcoal-border bg-charcoal px-6 py-14 text-center"
              >
                <CalendarOff className="h-8 w-8 text-clay-hover" />
                <p className="mt-4 font-display text-2xl font-bold uppercase tracking-wide text-chalk">
                  No {periodFilter} Sessions On {selectedDayLabel}
                </p>
                <p className="mt-2 max-w-md text-sm text-chalk-muted">
                  {periodFilter === "Morning"
                    ? "Morning Adults Only batches (6:00 – 7:30 AM) run Tuesday through Sunday."
                    : "Evening batches (4:00 – 8:00 PM) run Monday through Saturday."}
                </p>
                <button
                  onClick={() => setPeriodFilter("All")}
                  className="mt-5 rounded-full border border-charcoal-border bg-charcoal-light px-5 py-2 text-xs font-bold uppercase tracking-wider text-chalk transition hover:border-clay hover:text-clay-hover cursor-pointer"
                >
                  Show All {selectedDayLabel} Sessions
                </button>
              </motion.div>
            ) : (
              <motion.div
                key={`${selectedDay}-${periodFilter}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
              >
                {slots.map((slot) => {
                  const isMorning = slot.period === "Morning";

                  return (
                    <div
                      key={slot.id}
                      className="flex flex-col justify-between rounded-3xl border border-charcoal-border bg-charcoal p-6 transition hover:border-clay/60"
                    >
                      <div>
                        {/* Top Row: Period Badge & Status */}
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                              isMorning
                                ? "bg-clay-soft text-clay-hover"
                                : "bg-charcoal-light text-optic"
                            }`}
                          >
                            {isMorning ? (
                              <Sun className="h-3 w-3" />
                            ) : (
                              <Moon className="h-3 w-3" />
                            )}
                            {slot.period}
                          </span>

                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                              slot.status === "Open"
                                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
                                : slot.status === "Adults Only"
                                ? "border-sky-400/40 bg-sky-400/10 text-sky-300"
                                : "border-clay/50 bg-clay-soft text-clay-hover"
                            }`}
                          >
                            {slot.status}
                          </span>
                        </div>

                        {/* Time */}
                        <div className="mt-4 flex items-center gap-2 font-display text-2xl font-extrabold uppercase tracking-wide text-chalk">
                          <Clock className="h-4 w-4 shrink-0 text-clay-hover" />
                          {slot.time}
                        </div>

                        {/* Title & Format */}
                        <h3 className="mt-2 font-display text-2xl font-bold uppercase leading-tight text-chalk">
                          {slot.title}
                        </h3>

                        <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-chalk-muted">
                          <Users className="h-3.5 w-3.5 text-clay-hover" />
                          {slot.format}
                        </p>

                        <p className="mt-3 text-sm leading-relaxed text-chalk-muted">
                          {slot.note}
                        </p>
                      </div>

                      <div className="mt-6 border-t border-charcoal-border pt-4">
                        <Link
                          href="#book-trial"
                          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-clay-hover transition hover:text-optic"
                        >
                          Try This Slot
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}