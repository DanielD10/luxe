/**
 * Which preferred-partner program LUXE can actually book through.
 *
 * The amenities this site talks about — breakfast for two, a property
 * credit, an upgrade at check-in — are not things LUXE grants. The
 * hotel grants them, and it does that because the booking arrives
 * through a consortium or host-agency program it has an agreement
 * with: Virtuoso, Signature, Marriott STARS, Four Seasons Preferred
 * Partner and the like. Membership is what makes the promise true.
 * Nothing in the code can stand in for it.
 *
 * So the amenities are gated on a program being configured. With none
 * set, the site explains how advisor booking works and what it would
 * add, in the conditional, and quotes no figure — a number on screen
 * reads as an offer, and an offer the booking cannot honour is the one
 * mistake a travel site does not come back from.
 *
 * Set NEXT_PUBLIC_LUXE_PROGRAM to a key below once the affiliation is
 * real and every claim on the site turns on together. It is public by
 * necessity: the rate panel is a client component, and the program
 * name is not a secret — it goes on the page.
 */

export type Program = {
  key: string;
  /** How the program is named to travelers. */
  name: string;
  /** Breakfast for two, per day, in USD. */
  breakfastPerDay: number;
  /** Property credit, per stay, in USD. */
  credit: number;
  /** Room upgrade and early/late check-in, subject to availability. */
  upgrade: boolean;
};

/**
 * Breakfast at $60 a day and a $100 credit are the conservative end of
 * what these programs publish. They are deliberately not inflated: the
 * figure is shown to a traveler who can check it at the property.
 */
const PROGRAMS: Record<string, Program> = {
  virtuoso: { key: "virtuoso", name: "Virtuoso", breakfastPerDay: 60, credit: 100, upgrade: true },
  signature: { key: "signature", name: "Signature Travel Network", breakfastPerDay: 60, credit: 100, upgrade: true },
  stars: { key: "stars", name: "Marriott STARS", breakfastPerDay: 60, credit: 100, upgrade: true },
  luminous: { key: "luminous", name: "Marriott Luminous", breakfastPerDay: 60, credit: 100, upgrade: true },
  hyattprive: { key: "hyattprive", name: "Hyatt Privé", breakfastPerDay: 60, credit: 100, upgrade: true },
  impresario: { key: "impresario", name: "Hilton Impresario", breakfastPerDay: 60, credit: 100, upgrade: true },
  fsp: { key: "fsp", name: "Four Seasons Preferred Partner", breakfastPerDay: 60, credit: 100, upgrade: true },
};

/** The configured program, or null when LUXE is not yet affiliated. */
export function program(): Program | null {
  const key = (process.env.NEXT_PUBLIC_LUXE_PROGRAM ?? "").trim().toLowerCase();
  if (!key) return null;
  return PROGRAMS[key] ?? null;
}

/** Whether LUXE can currently deliver partner amenities on a booking. */
export function accredited(): boolean {
  return program() !== null;
}

/**
 * What the amenities are worth across a stay, or null when LUXE cannot
 * yet deliver them. Callers must handle null by describing the model
 * rather than quoting a figure.
 */
export function perksValue(nights: number): number | null {
  const p = program();
  if (!p) return null;
  return p.breakfastPerDay * Math.max(0, nights) + p.credit;
}
