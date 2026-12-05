"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, Phone, X, ArrowUpRight } from "lucide-react";
import { ACADEMY_WHATSAPP } from "@/data/results";

export default function WhatsAppFloat() {
  const [open, setOpen] = useState(false);

  const whatsappUrl = `https://wa.me/${ACADEMY_WHATSAPP.phoneNumber}?text=${encodeURIComponent(
    ACADEMY_WHATSAPP.defaultMessage
  )}`;

  const telUrl = `tel:+${ACADEMY_WHATSAPP.phoneNumber}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Quick Inquiry Popover Card */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.18 }}
            className="w-72 overflow-hidden rounded-3xl border border-charcoal-border bg-charcoal-light shadow-2xl shadow-black/60"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-charcoal-border bg-charcoal px-5 py-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-clay-hover">
                  Quick Inquiry
                </p>
                <p className="mt-0.5 font-display text-xl font-bold uppercase tracking-wide text-chalk">
                  {ACADEMY_WHATSAPP.contactName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close quick inquiry menu"
                className="rounded-lg p-1.5 text-chalk-muted transition hover:bg-charcoal-light hover:text-chalk cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body & Actions */}
            <div className="space-y-3 p-5">
              <p className="text-xs leading-relaxed text-chalk-muted">
                Have a question about timings, fees, or a free trial? Reach out
                to Rohit Sir directly.
              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-between rounded-2xl bg-emerald-600 px-4 py-3 text-xs font-bold uppercase tracking-wider text-chalk transition hover:bg-emerald-500"
              >
                <span className="inline-flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 fill-current" />
                  Message Sir on WhatsApp
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={telUrl}
                className="flex w-full items-center justify-between rounded-2xl border border-charcoal-border bg-charcoal px-4 py-3 text-xs font-semibold text-chalk transition hover:border-clay hover:text-clay-hover"
              >
                <span className="inline-flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-clay-hover" />
                  Call {ACADEMY_WHATSAPP.displayNumber}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Open Quick Inquiry options"
        className="group flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-600 px-4 py-3 text-chalk shadow-2xl shadow-black/50 transition hover:scale-105 hover:bg-emerald-500 cursor-pointer"
      >
        {open ? (
          <X className="h-5 w-5" />
        ) : (
          <MessageCircle className="h-5 w-5 fill-current" />
        )}
        <span className="hidden text-xs font-bold uppercase tracking-wider sm:inline">
          Quick Inquiry
        </span>
      </button>
    </div>
  );
}