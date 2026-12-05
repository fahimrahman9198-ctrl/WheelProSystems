// Shops that have a personalised demo at /demo/[slug]: their website, quote flow and admin panel.
// Details come from each shop's own website or public listings (client-leads/canada-wheel-leads.csv).
// Only list facts the shop states publicly; never invent reviews, prices or years.
// Demo requests never reach the shop: they go to CONTACT_TO (you) and into the demo admin.

export type Shop = {
  slug: string;
  name: string;
  city: string;
  province: string;
  kind: "shop" | "mobile";
  /** Their current site (or Facebook page). The outreach video opens on a screenshot of it. */
  website?: string;
  phone?: string;
  email?: string;
  address?: string;
  /** Short facts from their own site, shown as ticks under the headline. */
  highlights: string[];
  /** What they offer, shown as a list beside the form. */
  services: string[];
  /** Optional brand colour (hex) to replace the demo's default orange accent. */
  accent?: string;
};

export const shops: Shop[] = [
  {
    slug: "london-wheel-repair",
    name: "London Wheel Repair",
    city: "London",
    province: "ON",
    kind: "shop",
    highlights: ["20+ years repairing wheels in London"],
    services: ["Curb rash and scratch repair", "Bent and cracked wheel repair", "Refinishing", "Powder coating", "Parts painting"],
  },
  {
    slug: "wheel-transformers",
    name: "Wheel Transformers",
    city: "Calgary",
    province: "AB",
    kind: "mobile",
    highlights: ["Mobile service in Calgary and Chestermere", "After-hours calls welcome"],
    services: ["Mobile wheel repair", "Mobile tire service"],
  },
  {
    slug: "alloy-wheel-repair-edmonton",
    name: "Alloy Wheel Repair Specialists Edmonton",
    city: "Edmonton",
    province: "AB",
    kind: "shop",
    highlights: [],
    services: ["Curb rash and scratch repair", "Wheel refinishing"],
  },
];

export const getShop = (slug: string) => shops.find((s) => s.slug === slug);

/** "The Complete Wheel Shop" → "CW", for the shop's monogram. */
export const shopInitials = (name: string) =>
  name
    .replace(/^The /, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

/** Digits only, for tel: and sms: links. */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
