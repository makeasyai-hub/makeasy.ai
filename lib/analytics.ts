// Website analytics settings. These IDs are public: they show in the page source of every site that uses these tools.
// Leave a value empty to keep that tool switched off. For now only Google Analytics is used; Vercel and Clarity stay off.

// Vercel Web Analytics: counts page views without cookies. Turn it on in the Vercel project (Analytics > Enable) before setting this to true.
export const VERCEL_WEB_ANALYTICS = process.env.NEXT_PUBLIC_VERCEL_WEB_ANALYTICS === "on";

// Google Analytics 4 measurement ID, like G-ABC123XYZ9. Loads only after a visitor accepts analytics.
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-34LSWMRMN8";

// Microsoft Clarity project ID, like k8abc12xyz. Loads only after a visitor accepts analytics.
export const CLARITY_PROJECT_ID = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID ?? "";

export const isValidGaId = (id: string) => /^G-[A-Z0-9]{4,20}$/.test(id);
export const isValidClarityId = (id: string) => /^[a-z0-9]{6,20}$/.test(id);

// Cookies the two consent-based tools may set on our own domain, removed when a visitor withdraws consent.
export const ANALYTICS_COOKIE_PREFIXES = ["_ga", "_gid", "_clck", "_clsk"];
