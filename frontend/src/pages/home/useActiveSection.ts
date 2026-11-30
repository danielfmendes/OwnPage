import { useEffect, useState } from "react";

// Returned while the page is scrolled above the first section (the hero).
export const TOP = "top";

// Returns the id of the section the reader is in: the last one whose top has passed 35% of the
// viewport. At the very bottom it is always the last section, even when that section is too short
// to reach the line (Contact), and above the first section it is TOP.
export function useActiveSection(ids: readonly string[]): string | null {
    const [active, setActive] = useState<string | null>(ids.length ? TOP : null);

    useEffect(() => {
        if (ids.length === 0) return;
        let frame = 0;

        const update = () => {
            frame = 0;
            const elements = ids
                .map((id) => document.getElementById(id))
                .filter((el): el is HTMLElement => el !== null);
            if (elements.length === 0) return;

            const doc = document.documentElement;
            const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 4;
            if (atBottom) {
                setActive(elements[elements.length - 1].id);
                return;
            }
            // The passed section that starts lowest wins. Sections side by side (Experience and
            // Education on desktop) start at the same height; then the one in the URL hash wins,
            // i.e. the one just clicked.
            const line = window.innerHeight * 0.35;
            const hash = decodeURIComponent(window.location.hash.slice(1));
            let current: string = TOP;
            let best = -Infinity;
            for (const el of elements) {
                const top = el.getBoundingClientRect().top;
                if (top > line) continue;
                const tie = Math.abs(top - best) < 2;
                if ((!tie && top > best) || (tie && el.id === hash)) {
                    best = top;
                    current = el.id;
                }
            }
            // Right after a jump, the clicked section wins while its top is still near the top of the
            // screen, even if another anchor sits just below it (on phones the newest timeline entry
            // carries #education right under the Experience heading).
            const target = hash ? elements.find((el) => el.id === hash) : undefined;
            const targetTop = target?.getBoundingClientRect().top;
            if (targetTop !== undefined && targetTop >= -4 && targetTop <= line) current = hash;
            setActive(current);
        };
        const schedule = () => {
            if (!frame) frame = window.requestAnimationFrame(update);
        };

        update();
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
        window.addEventListener("hashchange", schedule);
        return () => {
            window.cancelAnimationFrame(frame);
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
            window.removeEventListener("hashchange", schedule);
        };
    }, [ids]);

    return active;
}
