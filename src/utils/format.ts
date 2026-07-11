export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

/** Word-count based reading time estimate for journal content. */
export function estimateReadingTime(text: string, wpm = 220): string {
  const words = text.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words / wpm));
  return `${minutes} min read`;
}
