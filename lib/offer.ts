/** Business plans, cheapest first. Same names as the app. */
export const PLAN_IDS = ["semilla", "local", "vecino"] as const;
export type PlanId = (typeof PLAN_IDS)[number];

/** The launch offer. Change the numbers here and the whole site follows. */
export const OFFER: {
  travelerFreeMonths: number;
  travelerPricePerMonth: string;
  businessFreeMonths: number;
  /** Founding prices. null means free. */
  businessPlans: Record<PlanId, string | null>;
} = {
  travelerFreeMonths: 3,
  travelerPricePerMonth: "$5",
  businessFreeMonths: 1,
  businessPlans: { semilla: null, local: "$29", vecino: "$79" },
};

export const CONTACT_EMAIL = "christian@padonde.co";
/** Shown on the privacy and terms pages. Update when their text changes. */
export const LEGAL_UPDATED = { en: "December 28, 2026", es: "28 de diciembre de 2026" } as const;
