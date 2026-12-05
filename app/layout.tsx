import type { Metadata } from "next";
import { Barlow_Condensed, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import CourtStatusBar from "@/components/CourtStatusBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: {
    default: "YATA — Young Achievers Tennis Academy",
    template: "%s | YATA Tennis Academy",
  },
  description:
    "Young Achievers Tennis Academy (YATA) offers structured red-clay tennis coaching with morning and floodlit evening batches for kids, juniors, adults, and tournament players. Book a free on-court trial evaluation.",
  keywords: [
    "YATA",
    "Young Achievers Tennis Academy",
    "clay court tennis academy",
    "red clay tennis coaching",
    "junior tennis training",
    "adult tennis batches",
    "morning and evening tennis classes",
  ],
  openGraph: {
    title: "YATA — Young Achievers Tennis Academy",
    description:
      "Built on Red Clay. Trained to Compete. Morning & floodlit evening tennis batches for all ages — book your free evaluation session.",
    siteName: "YATA — Young Achievers Tennis Academy",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "YATA — Young Achievers Tennis Academy",
    description:
      "Red-clay tennis coaching with morning & floodlit evening batches. Book a free on-court evaluation.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${plusJakartaSans.variable} scroll-smooth`}
    >
      <body className="bg-charcoal text-chalk font-sans antialiased selection:bg-clay selection:text-chalk">
        <CourtStatusBar />
        <Navbar />
        {children}
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}