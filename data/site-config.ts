/**
 * Central content configuration.
 * Edit this file to update the name, links, hero copy, showreel and contact details.
 * Empty strings are safe: the matching UI is hidden or shows a clear placeholder.
 */
export const siteConfig = {
  name: "Atharva Kulkarni",
  brand: "ATHARVA®",
  role: "Video Editor & Motion Graphics Designer",
  shortRole: "VIDEO EDITOR / MOTION DESIGNER",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  seo: {
    title: "Atharva Kulkarni | Video Editor & Motion Graphics Designer",
    description:
      "Independent video editor and motion graphics designer creating cinematic edits, documentary storytelling, motion graphics, and engaging digital content.",
  },

  hero: {
    // Words inside *asterisks* render in the Instrument Serif italic accent.
    headline: ["Before they scroll,", "*give them a reason* to stay."],
    description:
      "I craft cinematic edits, motion graphics, and compelling visual stories for creators, brands, and businesses.",
    cta: "LET'S WORK TOGETHER ↗",
    tags: ["VIDEO EDITING", "MOTION GRAPHICS", "VISUAL STORYTELLING"],
    /** Optional looping background video (muted, very low opacity). e.g. "/videos/hero-bg.mp4". Leave blank for the animated backdrop. */
    backgroundVideo: "",
  },

  /** Showreel (opens from the hero frame). Put files in /public/videos and /public/images. */
  showreel: {
    src: "/videos/showreel.mp4", // e.g. "/videos/showreel.mp4"
    poster: "", // e.g. "/images/showreel-poster.jpg"
    duration: "", // e.g. "01:12"
  },

  /** e.g. "/images/profile.jpg" (place the file in /public/images) */
  profileImage: "/images/profile image.jpg",

  /** Contact. Leave blank until confirmed. */
   // TODO: add your email, e.g. "hello@yourdomain.com"
  /** Digits only with country code, e.g. "919999999999". Leave blank to hide. */
  email: "atharvakulkarniofficial22@gmail.com",
whatsapp: "917028063323",
  
  /** Add the full profile URL for each. Empty ones show as "link coming soon" and are not clickable. */
  social: {
    instagram: "https://www.instagram.com/madeby_atharva/", // confirm this is the right account
    linkedin: "https://www.linkedin.com/in/atharvakul1979/", // TODO
    discord: "https://discord.com/users/1049195517369913374", // TODO
    youtube: "https://www.youtube.com/@Social_atharva", // TODO
    x: "https://x.com/Social_Atharva", // TODO: Twitter / X
    reddit: "https://www.reddit.com/user/Acceptable-Lie22/", // TODO
    
  },

  location: "BASED IN INDIA",
  availability: "AVAILABLE FOR SELECT PROJECTS",
  positioning: "INDEPENDENT CREATIVE PROFESSIONAL",

  /** Optional form service endpoint (JSON POST). Set NEXT_PUBLIC_FORM_ENDPOINT in .env.local */
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "",

  projectTypes: [
    "Short-Form Editing",
    "Long-Form Editing",
    "Documentary Editing",
    "Motion Graphics",
    "Map Animations",
    "Commercial / Brand Video",
    "Other",
  ],

  /** Edit freely. These are ranges, not promises. */
  budgetRanges: ["To be discussed", "Under ₹25,000", "₹25,000 – ₹75,000", "₹75,000 – ₹1,50,000", "₹1,50,000+"],
} as const;

export type SiteConfig = typeof siteConfig;
