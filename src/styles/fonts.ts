import { Fraunces, Instrument_Sans } from "next/font/google";

/**
 * Display/editorial serif — Fraunces (variable, soft/wonk optical axes).
 * Deliberately not Playfair Display (over-used "premium serif" default).
 */
export const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  display: "swap",
  axes: ["opsz", "SOFT", "WONK"],
});

/**
 * Body/UI sans — Instrument Sans. Deliberately not Inter or Poppins,
 * both flagged as generic "AI template" tells during design review.
 */
export const instrumentSans = Instrument_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});
