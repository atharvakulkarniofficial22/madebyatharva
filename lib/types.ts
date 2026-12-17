export type Tab = "long" | "short";

export type LongCategory =
  | "youtube-explainers"
  | "documentary-explainers"
  | "map-geopolitical"
  | "animation-sound";

export type ShortCategory = "personal-branding" | "educational" | "business-creative";

export type Category = LongCategory | ShortCategory;

export interface Project {
  id: string;
  title: string;
  tab: Tab;
  category: Category;
  description: string;
  /** Path under /public, e.g. "/thumbnails/my-project.jpg". Leave empty to use the placeholder art. */
  thumbnail?: string;
  /** Short muted loop played on hover, e.g. "/videos/my-project-preview.mp4" */
  previewVideo?: string;
  /** Full video, e.g. "/videos/my-project.mp4" */
  video?: string;
  duration: string;
  year?: string;
  featured?: boolean;
  overview: string;
  approach: string;
  techniques: string[];
  motionDetails?: string;
  soundDetails?: string;
  credits?: string[];
  /** Marks sample content so it is clearly labelled until real work is added. */
  placeholder?: boolean;
}

export interface FilterOption {
  id: string;
  label: string;
  description?: string;
}
