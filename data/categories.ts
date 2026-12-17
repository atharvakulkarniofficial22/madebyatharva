import type { LongCategory } from "@/lib/types";

/** Long-form sections, shown top to bottom in this order. Edit titles and copy here. */
export const longSections: { id: LongCategory; index: string; start: string; emphasis: string; description: string }[] = [
  {
    id: "youtube-explainers",
    index: "A",
    start: "YouTube",
    emphasis: "explainers.",
    description:
      "Complex topics explained with visual storytelling, text animation and graphics.",
  },
  {
    id: "documentary-explainers",
    index: "B",
    start: "Documentary",
    emphasis: "explainers.",
    description:
      "Cinematic, story-driven videos with strong narrative and archival footage.",
  },
  {
    id: "map-geopolitical",
    index: "C",
    start: "Map-based",
    emphasis: "geopolitical animations.",
    description: "Geography and geopolitics told through animated maps, borders and routes.",
  },
  {
    id: "animation-sound",
    index: "D",
    start: "2D animation",
    emphasis: "& sound design.",
    description: "Motion graphics, kinetic typography and designed sound in one sequence.",
  },
];

export const categoryLabels: Record<string, string> = {
  "youtube-explainers": "YouTube Explainer",
  "documentary-explainers": "Documentary Explainer",
  "map-geopolitical": "Map-Based & Geopolitical",
  "animation-sound": "2D Animation & Sound",
  "personal-branding": "Personal Branding",
  educational: "Educational",
  "business-creative": "Business & Creative",
};
