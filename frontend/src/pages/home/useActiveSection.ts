import { useEffect, useState } from "react";

// Returns the id of the section currently crossing the upper-middle band of the viewport.
export function useActiveSection(ids: readonly string[]): string | null {
    const [active, setActive] = useState<string | null>(null);

    useEffect(() => {
        const elements = ids
            .map((id) => document.getElementById(id))
            .filter((el): el is HTMLElement => el !== null);
        if (elements.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.filter((e) => e.isIntersecting);
                if (visible.length > 0) setActive(visible[0].target.id);
            },
            { rootMargin: "-40% 0px -55% 0px" },
        );
        elements.forEach((el) => observer.observe(el));

        // Clear the highlight when scrolled back to the hero.
        const onScroll = () => {
            if (window.scrollY < elements[0].offsetTop - window.innerHeight * 0.4) setActive(null);
        };
        window.addEventListener("scroll", onScroll, { passive: true });

        return () => {
            observer.disconnect();
            window.removeEventListener("scroll", onScroll);
        };
    }, [ids]);

    return active;
}
