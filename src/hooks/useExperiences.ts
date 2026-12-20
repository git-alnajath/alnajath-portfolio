import { useCallback, useEffect, useState } from "react";
import { EXPERIENCES } from "../data/content";
import {
  normalizeExperiences,
  sortExperiences,
  type Experience,
} from "../lib/experience";

/**
 * Public JSON on the main branch. The deployed site reads this at runtime so
 * edits made from the hidden Studio panel go live without a rebuild/deploy.
 */
export const LIVE_EXPERIENCE_URL =
  "https://raw.githubusercontent.com/git-alnajath/alnajath-portfolio/main/src/data/experience.json";

export function useExperiences() {
  const [experiences, setExperiences] = useState<Experience[]>(() =>
    sortExperiences(EXPERIENCES)
  );

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const res = await fetch(`${LIVE_EXPERIENCE_URL}?t=${Date.now()}`, {
          cache: "no-store",
        });
        if (!res.ok) return;
        const data = await res.json();
        const normalized = normalizeExperiences(data);
        if (alive && normalized) setExperiences(normalized);
      } catch {
        // Offline or rate-limited — keep the bundled fallback.
      }
    };
    load();
    return () => {
      alive = false;
    };
  }, []);

  const apply = useCallback((list: Experience[]) => {
    setExperiences(sortExperiences(list));
  }, []);

  return { experiences, apply };
}
