/**
 * RESULTS
 * Set `value` (a number) to show an animated count-up. Leave it undefined to
 * show the qualitative `statement` instead. Do NOT enter numbers you cannot verify.
 */
export interface ResultItem {
  label: string;
  value?: number;
  prefix?: string;
  suffix?: string;
  statement: string;
}

export const results: ResultItem[] = [
  { label: "Projects Delivered", value: 100, suffix: "+", statement: "Long-form and short-form, start to finish." },
  { label: "Who I Work With", statement: "Creators, brands and businesses." },
  { label: "What I Make", statement: "Long-form, short-form and motion." },
  { label: "How I Edit", statement: "Story first, every single frame." },
];
