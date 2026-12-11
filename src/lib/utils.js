import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Scrolls smoothly to a section. The offset is handled by each section's
 * `scroll-mt-*` class, so it works with the sticky navbar.
 */
export function scrollToSection(e, target) {
  e?.preventDefault?.();
  document.querySelector(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
}
