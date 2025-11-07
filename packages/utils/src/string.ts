export const slugify = (text: string) =>
  text
    .toString()
    .normalize("NFKD")
    .toLowerCase()
    .trim()
    .replace(/[\s\W-]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const truncate = (s: string, max: number) =>
  s.length > max ? s.slice(0, max - 1) + "…" : s;
