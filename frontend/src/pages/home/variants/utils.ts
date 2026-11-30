// TEMP (variant lab): helpers shared by the variants.
import { useSyncExternalStore } from "react";
import type { ProjectCategory } from "@/config/personal.tsx";

export const FILTERS: { value: ProjectCategory | "all"; label: string }[] = [
    { value: "all", label: "All" },
    { value: "data", label: "Data" },
    { value: "engineering", label: "Engineering" },
    { value: "university", label: "University" },
];

export const portraitSet = (ext: "avif" | "webp") =>
    `/img/portrait/portrait-400.${ext} 400w, /img/portrait/portrait-800.${ext} 800w`;

// "05/2025" -> fractional year, for the Gantt-style timeline.
export function toYear(mmYYYY: string) {
    const [m, y] = mmYYYY.split("/").map(Number);
    return y + (m - 1) / 12;
}

// True on desktop widths (lg and up). Used where desktop and phones render different layouts.
const desktopQuery = "(min-width: 1024px)";
export function useDesktop() {
    return useSyncExternalStore(
        (cb) => {
            const m = window.matchMedia(desktopQuery);
            m.addEventListener("change", cb);
            return () => m.removeEventListener("change", cb);
        },
        () => window.matchMedia(desktopQuery).matches,
        () => true,
    );
}
