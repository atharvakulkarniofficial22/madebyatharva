import type { Category, Project, Tab } from "@/lib/types";

/**
 * PORTFOLIO DATA
 * ----------------------------------------------------------------------
 * Every item below is a labelled PLACEHOLDER (placeholder: true).
 * To add your real work: copy an entry, change the fields, and set
 *   thumbnail:    "/thumbnails/your-file.jpg"
 *   previewVideo: "/videos/your-file-preview.mp4"   (short, muted loop, optional)
 *   video:        "/videos/your-file.mp4"
 * then delete placeholder: true. Long form: 2 videos per category. Short form: 6 to 8 reels (they loop in the marquee).
 * Never add client names, results, or view counts you cannot verify.
 */

function sample(
  id: string,
  title: string,
  tab: Tab,
  category: Category,
  duration: string,
  extra: Partial<Project> = {},
): Project {
  return {
    id,
    title,
    tab,
    category,
    duration,
    description: "Placeholder description. Replace this in data/projects.ts.",
    overview: "Add a short overview of the project, the goal, and what the video needed to do.",
    approach: "Describe your creative approach: structure, pacing, visual language and key decisions.",
    techniques: ["Editing technique", "Pacing and rhythm", "Transitions"],
    motionDetails: "Describe the motion graphics work here, if any.",
    soundDetails: "Describe the sound design work here, if relevant.",
    credits: ["Editing and motion: Atharva Kulkarni"],
    placeholder: true,
    ...extra,
  };
}

export const projects: Project[] = [
  /* ---------- LONG FORM ---------- */
  sample("yt-01", "YouTube Explainer 01", "long", "youtube-explainers", "00:00", { video: "/videos/yt-1.mp4", placeholder: false }),
  sample("yt-02", "YouTube Explainer 02", "long", "youtube-explainers", "00:00", { video: "/videos/yt-2.mp4", placeholder: false }),

  sample("doc-01", "Documentary Explainer 01", "long", "documentary-explainers", "00:00", { video: "/videos/doc-1.mp4", placeholder: false }),
  sample("doc-02", "Documentary Explainer 02", "long", "documentary-explainers", "00:00", { video: "/videos/doc-2.mp4", placeholder: false }),

  sample("map-01", "Map-Based Explainer 01", "long", "map-geopolitical", "00:00", { video: "/videos/map-1.mp4", placeholder: false }),
  sample("map-02", "Map-Based Explainer 02", "long", "map-geopolitical", "00:00", { video: "/videos/map-2.mp4", placeholder: false }),

  sample("anim-01", "2D Animation and Sound 01", "long", "animation-sound", "00:00", { video: "/videos/anim-1.mp4", placeholder: false }),
  sample("anim-02", "2D Animation and Sound 02", "long", "animation-sound", "00:00", { video: "/videos/anim-2.mp4", placeholder: false }),

  /* ---------- SHORT FORM (reels) ---------- */
  sample("reel-01", "Reel 01", "short", "personal-branding", "00:30", { video: "/videos/reel-1.mp4", placeholder: false }),
  sample("reel-02", "Reel 02", "short", "educational", "00:45", { video: "/videos/reel-2.mp4", placeholder: false }),
  sample("reel-03", "Reel 03", "short", "business-creative", "00:25", { video: "/videos/reel-3.mp4", placeholder: false }),
  sample("reel-04", "Reel 04", "short", "personal-branding", "00:40", { video: "/videos/reel-4.mp4", placeholder: false }),
  sample("reel-05", "Reel 05", "short", "educational", "00:35", { video: "/videos/reel-5.mp4", placeholder: false }),
  sample("reel-06", "Reel 06", "short", "business-creative", "00:30", { video: "/videos/reel-6.mp4", placeholder: false }),
  sample("reel-07", "Reel 07", "short", "personal-branding", "00:28", { video: "/videos/reel-7.mp4", placeholder: false }),
  sample("reel-08", "Reel 08", "short", "educational", "00:50", { video: "/videos/reel-8.mp4", placeholder: false }),
];
