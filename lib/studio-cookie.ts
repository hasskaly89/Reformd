import type { StudioSlug } from "@/lib/constants";

/** First-party cookie holding the visitor's studio, so we don't ask them to pick it twice. */
export const STUDIO_COOKIE = "rf_studio";

export const isStudioSlug = (s: unknown): s is StudioSlug => s === "cecil-hills" || s === "kings-park";
