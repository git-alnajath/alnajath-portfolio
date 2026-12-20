export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  /** YYYY-MM-DD */
  start: string;
  /** YYYY-MM-DD, or null when this is the current role */
  end: string | null;
  bullets: string[];
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** Parse YYYY-MM-DD as a local date (no UTC shifting). */
export function parseDate(value: string): Date {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y || 1970, (m || 1) - 1, d || 1);
}

export function toDateString(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function todayString(): string {
  return toDateString(new Date());
}

export function dayBefore(value: string): string | null {
  if (!isValidDateString(value)) return null;
  const d = parseDate(value);
  d.setDate(d.getDate() - 1);
  return toDateString(d);
}

export function isValidDateString(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = parseDate(value);
  return !Number.isNaN(d.getTime()) && toDateString(d) === value;
}

export function formatDate(value: string): string {
  if (!isValidDateString(value)) return value;
  const d = parseDate(value);
  return `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

export function formatRange(exp: Pick<Experience, "start" | "end">): string {
  return `${formatDate(exp.start)} — ${exp.end ? formatDate(exp.end) : "Present"}`;
}

export function formatDuration(
  exp: Pick<Experience, "start" | "end">,
  now: Date = new Date()
): string {
  if (!isValidDateString(exp.start)) return "";
  const start = parseDate(exp.start);
  const end = exp.end && isValidDateString(exp.end) ? parseDate(exp.end) : now;
  if (end.getTime() < start.getTime()) return "";

  let months =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth());
  if (end.getDate() < start.getDate()) months -= 1;

  if (months <= 0) {
    const days = Math.max(
      1,
      Math.round((end.getTime() - start.getTime()) / 86_400_000)
    );
    if (days < 31) return `${days} day${days === 1 ? "" : "s"}`;
    return "1 mo";
  }

  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} yr${years > 1 ? "s" : ""}`);
  if (rest) parts.push(`${rest} mo${rest > 1 ? "s" : ""}`);
  return parts.join(" ");
}

/** Total whole months across all roles, counting current roles up to `now`. */
export function totalExperienceMonths(
  list: Experience[],
  now: Date = new Date()
): number {
  let total = 0;
  for (const exp of list) {
    if (!isValidDateString(exp.start)) continue;
    const start = parseDate(exp.start);
    const end = exp.end && isValidDateString(exp.end) ? parseDate(exp.end) : now;
    if (end.getTime() < start.getTime()) continue;
    let months =
      (end.getFullYear() - start.getFullYear()) * 12 +
      (end.getMonth() - start.getMonth());
    if (end.getDate() < start.getDate()) months -= 1;
    total += Math.max(months, 0);
  }
  return total;
}

export function companyMark(company: string): string {
  const words = company
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (!words.length) return "•";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export function sortExperiences(list: Experience[]): Experience[] {
  return [...list].sort((a, b) => {
    const aCurrent = a.end === null;
    const bCurrent = b.end === null;
    if (aCurrent !== bCurrent) return aCurrent ? -1 : 1;
    return b.start.localeCompare(a.start);
  });
}

/** Validate + clean arbitrary JSON coming from the live file. Returns null if unusable. */
export function normalizeExperiences(input: unknown): Experience[] | null {
  if (!Array.isArray(input)) return null;
  const out: Experience[] = [];

  input.forEach((raw, index) => {
    if (!raw || typeof raw !== "object") return;
    const r = raw as Record<string, unknown>;
    const role = typeof r.role === "string" ? r.role.trim() : "";
    const company = typeof r.company === "string" ? r.company.trim() : "";
    const location = typeof r.location === "string" ? r.location.trim() : "";
    const start = r.start;
    const end = r.end;

    if (!role || !company || !isValidDateString(start)) return;
    if (end !== null && end !== undefined && !isValidDateString(end)) return;
    if (end && end < start) return;

    const bullets = Array.isArray(r.bullets)
      ? r.bullets
          .filter((b): b is string => typeof b === "string" && b.trim().length > 0)
          .map((b) => b.trim())
      : [];

    out.push({
      id:
        typeof r.id === "string" && r.id.trim()
          ? r.id.trim()
          : `exp-${start}-${index}`,
      role,
      company,
      location,
      start,
      end: end ? (end as string) : null,
      bullets,
    });
  });

  if (!out.length) return null;

  const sorted = sortExperiences(out);
  // Guarantee only the newest entry stays "current".
  const latestCurrent = sorted.find((e) => e.end === null);
  if (latestCurrent) {
    for (const e of sorted) {
      if (e !== latestCurrent && e.end === null) {
        const fallbackEnd = dayBefore(latestCurrent.start);
        e.end =
          fallbackEnd && fallbackEnd >= e.start ? fallbackEnd : latestCurrent.start;
      }
    }
  }
  return sorted;
}
