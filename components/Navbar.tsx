"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight, Lock } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const navLinks = [
  { name: "Facilities", href: "/#facilities" },
  { name: "Programs & Fees", href: "/#programs" },
  { name: "Schedule", href: "/#schedule" },
  { name: "Head Coach", href: "/#coaches" },
  { name: "Results", href: "/#results" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-charcoal-border/80 bg-charcoal/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-clay/50 bg-clay-soft font-display text-2xl font-extrabold tracking-tight text-clay-hover transition group-hover:bg-clay group-hover:text-chalk">
            Y
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-2xl font-bold uppercase tracking-wider text-chalk">
              YATA
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-chalk-muted">
              Young Achievers Tennis
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-chalk-muted transition hover:text-chalk"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-charcoal-border bg-charcoal-light px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-chalk-muted transition hover:border-clay hover:text-chalk"
          >
            <Lock className="h-3.5 w-3.5 text-clay-hover" />
            Login
          </Link>

          <Link
            href="/#book-trial"
            className="inline-flex items-center gap-1.5 rounded-full bg-clay px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-chalk transition hover:bg-clay-hover"
          >
            Book Trial
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-lg border border-charcoal-border p-2 text-chalk transition hover:bg-charcoal-light md:hidden cursor-pointer"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Slide-Down Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-charcoal-border bg-charcoal-light md:hidden"
          >
            <div className="flex flex-col space-y-1 px-4 pb-6 pt-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-chalk-muted transition hover:bg-charcoal hover:text-chalk"
                >
                  {link.name}
                </Link>
              ))}

              <div className="mt-4 flex flex-col gap-2.5 border-t border-charcoal-border pt-4">
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-charcoal-border bg-charcoal py-3 text-xs font-semibold uppercase tracking-wider text-chalk"
                >
                  <Lock className="h-3.5 w-3.5 text-clay-hover" />
                  Admin Login
                </Link>

                <Link
                  href="/#book-trial"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-clay py-3 text-xs font-semibold uppercase tracking-wider text-chalk"
                >
                  Book Free Evaluation
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}