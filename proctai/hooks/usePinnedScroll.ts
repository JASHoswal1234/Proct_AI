"use client";

import { useEffect, useState } from "react";

// ─── usePinnedScroll ──────────────────────────────────────────────────────────
// Returns scroll progress (0–1) within a pinned section element.
// Use this for scroll-storytelling sections where the section stays pinned
// and content changes based on scroll position.

export function usePinnedScroll(sectionId: string): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById(sectionId);
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const sectionHeight = section.scrollHeight - window.innerHeight;
      const scrolled = -rect.top;
      const p = Math.max(0, Math.min(1, scrolled / sectionHeight));
      setProgress(p);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initialize
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sectionId]);

  return progress;
}
