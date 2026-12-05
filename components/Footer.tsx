import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-charcoal-border bg-charcoal-light text-chalk-muted">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-clay/50 bg-clay-soft font-display text-xl font-extrabold text-clay-hover">
                Y
              </div>
              <span className="font-display text-2xl font-bold uppercase tracking-wider text-chalk">
                YATA
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed">
              Young Achievers Tennis Academy — structured red-clay coaching for
              rising juniors, adult players, and tournament competitors.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-chalk">
              Academy
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="#facilities" className="transition hover:text-chalk">
                  Clay Court Facilities
                </Link>
              </li>
              <li>
                <Link href="#programs" className="transition hover:text-chalk">
                  Programs &amp; Fee Structure
                </Link>
              </li>
              <li>
                <Link href="#coaches" className="transition hover:text-chalk">
                  Coaching Team
                </Link>
              </li>
              <li>
                <Link href="#schedule" className="transition hover:text-chalk">
                  Morning &amp; Evening Batches
                </Link>
              </li>
              <li>
                <Link href="#book-trial" className="transition hover:text-chalk">
                  Book an Evaluation
                </Link>
              </li>
            </ul>
          </div>

          {/* Training Hours */}
          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-chalk">
              Batch Hours
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-clay-hover" />
                <div>
                  <p className="font-medium text-chalk">Morning Sessions</p>
                  <p>6:00 AM – 7:30 AM (Tue – Sun • Adults Only)</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-clay-hover" />
                <div>
                  <p className="font-medium text-chalk">Evening Sessions</p>
                  <p>4:00 PM – 8:00 PM (Mon – Sat)</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact Details (Placeholders to update later) */}
          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-chalk">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-clay-hover" />
                <span>YATA Clay Courts, Academy Address Placeholder</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-clay-hover" />
                <span>+91 98XXX XXXXX</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-clay-hover" />
                <span>admissions@yata-tennis.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-charcoal-border pt-6 text-xs sm:flex-row">
          <p>
            © {new Date().getFullYear()} YATA — Young Achievers Tennis Academy.
            All rights reserved.
          </p>
          <p className="text-chalk-muted/70">Built on Red Clay.</p>
        </div>
      </div>
    </footer>
  );
}