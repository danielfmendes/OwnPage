import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import type { Project } from "@/config/personal.tsx";

export function FeaturedProject({ project }: { project: Project }) {
    return (
        <article className="h-card rounded-[var(--h-r-panel)] overflow-hidden grid lg:grid-cols-2">
            <div className="p-6 md:p-10 flex flex-col">
                <span className="self-start inline-flex items-center h-6 px-2 rounded-[var(--h-r-tag)] bg-[var(--h-accent-subtle)] text-[var(--h-accent)] text-[13px] font-medium">
                    MSc thesis
                </span>
                <h3 className="mt-4 text-[1.5rem] leading-tight font-semibold tracking-[-0.02em]">Café BI</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--h-soft)]">
                    Guided self-service BI for small cafés, from point-of-sale data to forecasts.
                </p>

                <ul className="mt-5 space-y-2.5">
                    {project.bullets?.map((b) => (
                        <li key={b} className="flex gap-2.5 text-[15px] leading-snug">
                            <Check className="size-4 mt-0.5 shrink-0 text-[var(--h-accent)]" aria-hidden />
                            <span>{b}</span>
                        </li>
                    ))}
                </ul>

                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Stack">
                    {project.stack.map((s) => (
                        <li key={s} className="h-chip">{s}</li>
                    ))}
                </ul>

                <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-tap group mt-8 lg:mt-auto lg:pt-8 self-start inline-flex items-center gap-1 text-[15px] font-medium text-[var(--h-accent)] rounded-[var(--h-r-tag)] hover:underline underline-offset-4"
                >
                    Live demo
                    <ArrowUpRight className="size-4 transition-transform duration-[var(--h-dur)] ease-[var(--h-ease)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </a>
            </div>

            <div className="bg-[var(--h-inset)] border-t lg:border-t-0 lg:border-l border-[var(--h-line)] p-5 md:p-8 flex items-center">
                {/* TODO(§8): replace with real light/dark screenshots once the figures are confirmed as demo data:
                    <img src="/img/cafe-bi-light.webp" className="dark:hidden" … /> + <img … className="hidden dark:block" /> */}
                <DashboardPlaceholder />
            </div>
        </article>
    );
}

// Neutral stand-in for the app screenshot: an abstract dashboard without figures or names.
export function DashboardPlaceholder() {
    const ref = useRef<HTMLDivElement>(null);
    const [drawn, setDrawn] = useState(false);

    // Draw the forecast line once, the first time the preview scrolls into view.
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) { setDrawn(true); io.disconnect(); }
        }, { threshold: 0.4 });
        io.observe(el);
        return () => io.disconnect();
    }, []);

    const block = "rounded-[8px] bg-[var(--h-surface)] ring-1 ring-[var(--h-line)]";
    return (
        <div
            ref={ref}
            role="img"
            aria-label="Café BI dashboard preview (screenshot coming soon)"
            className={`${drawn ? "h-drawn" : ""} w-full aspect-[16/10] rounded-[12px] bg-[var(--h-canvas)] ring-1 ring-[var(--h-line)] shadow-[var(--h-shadow-rest)] p-3 md:p-4 flex gap-3`}
        >
            <div className="hidden sm:flex w-[18%] flex-col gap-2 pt-1">
                <div className="h-2 w-3/4 rounded-full bg-[var(--h-line-strong)]" />
                {[0, 1, 2, 3].map((i) => (
                    <div key={i} className={`h-2 rounded-full ${i === 0 ? "w-full bg-[var(--h-accent-subtle)]" : "w-2/3 bg-[var(--h-line)]"}`} />
                ))}
            </div>
            <div className="flex-1 flex flex-col gap-3 min-w-0">
                <div className="grid grid-cols-3 gap-3 h-[22%]">
                    {[0, 1, 2].map((i) => (
                        <div key={i} className={`${block} p-2 flex flex-col justify-between`}>
                            <div className="h-1.5 w-1/2 rounded-full bg-[var(--h-line-strong)]" />
                            <div className="h-2.5 w-3/4 rounded-full bg-[var(--h-line-strong)]" />
                        </div>
                    ))}
                </div>
                <div className={`${block} flex-1 p-3 flex flex-col`}>
                    <div className="h-1.5 w-1/4 rounded-full bg-[var(--h-line-strong)]" />
                    <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="mt-2 flex-1 w-full" aria-hidden>
                        <polyline
                            className="h-draw"
                            pathLength={1}
                            fill="none"
                            stroke="var(--h-accent)"
                            strokeWidth="1.5"
                            vectorEffect="non-scaling-stroke"
                            points="0,44 18,40 36,46 54,34 72,38 90,26 108,30 126,22 144,28 162,16 180,20 200,12"
                        />
                        <polyline
                            fill="none"
                            stroke="var(--h-muted)"
                            strokeWidth="1"
                            strokeDasharray="3 3"
                            vectorEffect="non-scaling-stroke"
                            points="162,16 180,22 200,18"
                        />
                    </svg>
                </div>
            </div>
        </div>
    );
}
