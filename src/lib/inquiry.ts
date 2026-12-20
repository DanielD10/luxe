import { getDestination, destinations } from "@/lib/destinations";

/**
 * The trip request: one schema, used by the form for instant feedback
 * and by the API route as the real gate.
 */

export const BUDGETS = ["Under $600 a night", "$600–1,200 a night", "$1,200–2,500 a night", "$2,500+ a night", "Not sure yet"] as const;
export const INTERESTS = [
  "Food & wine",
  "Beaches",
  "Hiking",
  "Wildlife",
  "Spa",
  "Culture & history",
  "Snow & skiing",
  "Diving & snorkeling",
  "Nightlife",
  "Kids along",
  "Accessibility needs",
] as const;
export const OCCASIONS = ["Just because", "Honeymoon", "Anniversary", "Birthday", "Family trip", "Friends' trip", "Proposal"] as const;

export type Inquiry = {
  /** Slugs from the curated list. */
  destinations: string[];
  /**
   * Places we have no guide for. An advisor can book any hotel on
   * earth, so the catalogue is a reading list, not the limit of what
   * can be sold — and a request for somewhere off it is an ordinary
   * booking, not an edge case. Kept apart from the slugs above so the
   * advisor email can tell "a place we write about" from "a place
   * they asked for", and so the asks can be counted later: what
   * people request is the only honest guide to what to research next.
   */
  elsewhere: string[];
  when: string;
  nights: number;
  adults: number;
  children: number;
  budget: string;
  interests: string[];
  occasion: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
  origin: string;
  itinerary: string;
  consent: boolean;
  /** Honeypot: real people never fill this. */
  company: string;
};

export type InquiryErrors = Partial<Record<keyof Inquiry, string>>;

const EMAIL = /^[^\s@<>()]+@[^\s@<>()]+\.[^\s@<>()]{2,}$/;
const str = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");
const int = (v: unknown, lo: number, hi: number, dflt: number) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : dflt;
};

export function validateInquiry(raw: unknown): { ok: boolean; errors: InquiryErrors; value: Inquiry } {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const value: Inquiry = {
    destinations: (Array.isArray(r.destinations) ? r.destinations : [])
      .map(String)
      .filter((s, i, a) => !!getDestination(s) && a.indexOf(s) === i)
      .slice(0, 6),
    elsewhere: [],
    when: str(r.when, 80),
    nights: int(r.nights, 1, 60, 7),
    adults: int(r.adults, 1, 20, 2),
    children: int(r.children, 0, 10, 0),
    budget: BUDGETS.includes(r.budget as (typeof BUDGETS)[number]) ? String(r.budget) : "Not sure yet",
    interests: (Array.isArray(r.interests) ? r.interests : []).map(String).filter((s) => (INTERESTS as readonly string[]).includes(s)),
    occasion: (OCCASIONS as readonly string[]).includes(String(r.occasion)) ? String(r.occasion) : "Just because",
    name: str(r.name, 80),
    email: str(r.email, 120),
    phone: str(r.phone, 40),
    notes: str(r.notes, 2000),
    origin: str(r.origin, 3).toUpperCase(),
    itinerary: str(r.itinerary, 6000),
    consent: r.consent === true,
    company: str(r.company, 100),
  };
  /*
   * Free-text places, resolved after the slugs so a name we do cover
   * is promoted rather than dropped. Dropping it silently loses the
   * whole request: the traveler named a real place, every other
   * field was fine, and the form answers "pick at least one place".
   * A traveler cannot be expected to know which side of the
   * catalogue a name falls on, so matching is by slug or by name,
   * case-insensitively, and anything left over is somewhere we have
   * no guide for.
   */
  for (const rawPlace of (Array.isArray(r.elsewhere) ? r.elsewhere : []).map((v) => str(v, 80))) {
    if (!rawPlace) continue;
    const low = rawPlace.toLowerCase();
    const known = getDestination(rawPlace) ?? destinations.find((d) => d.name.toLowerCase() === low);
    if (known) {
      if (!value.destinations.includes(known.slug) && value.destinations.length < 6) value.destinations.push(known.slug);
    } else if (!value.elsewhere.some((x) => x.toLowerCase() === low) && value.elsewhere.length < 6) {
      value.elsewhere.push(rawPlace);
    }
  }

  const errors: InquiryErrors = {};
  if (!value.destinations.length && !value.elsewhere.length && !value.notes)
    errors.destinations = "Pick at least one place, name somewhere else, or tell us what you have in mind.";
  if (!value.when) errors.when = "Roughly when? A month is fine.";
  if (value.name.length < 2) errors.name = "Your name, please.";
  if (!EMAIL.test(value.email)) errors.email = "That email doesn't look right.";
  if (value.phone && !/^[+()\d\s.-]{7,}$/.test(value.phone)) errors.phone = "Numbers, spaces and + only.";
  if (!value.consent) errors.consent = "Please agree so we can contact you about this trip.";
  return { ok: Object.keys(errors).length === 0, errors, value };
}

export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

/** Strips CR/LF so user text can never inject email headers. */
export function headerSafe(s: string): string {
  return s.replace(/[\r\n]+/g, " ").trim();
}
