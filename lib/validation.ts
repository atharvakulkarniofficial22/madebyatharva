export interface ContactValues {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  details: string;
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(v: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  if (v.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!v.email.trim()) errors.email = "Please enter your email.";
  else if (!EMAIL_RE.test(v.email.trim())) errors.email = "Please enter a valid email address.";
  if (v.details.trim().length < 10) errors.details = "Tell me a little about the project (10+ characters).";
  return errors;
}

export function buildMailto(to: string, v: ContactValues): string {
  const subject = `Project enquiry: ${v.projectType || "New project"} (${v.name})`;
  const body = [
    `Name: ${v.name}`,
    `Email: ${v.email}`,
    `Company / Brand: ${v.company || "-"}`,
    `Project type: ${v.projectType || "-"}`,
    "",
    "Project details:",
    v.details,
  ].join("\n");
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
