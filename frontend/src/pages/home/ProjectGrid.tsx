import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Boxes } from "lucide-react";
import type { Project } from "@/config/personal.tsx";
import { ProjectLink } from "./shared";

function Title({ n }: { n: number }) {
    return (
        <h3 className="text-[1.125rem] font-semibold">
            Live demos <span className="tnum font-normal text-[var(--h-muted)]">{n}</span>
        </h3>
    );
}

// Card: one header row (44px icon tile, category with an optional detail under it, round arrow),
// all centred on the same line; then the title, the description in full, and the stack set off by
// a divider. On hover the card lifts, the tile and arrow fill with the accent, and the title takes
// the accent colour. Nothing rotates.
function CardBody({ project }: { project: Project }) {
    const Icon = project.icon ?? Boxes;
    return (
        <>
            <div className="flex items-center gap-2.5">
                <span
                    aria-hidden
                    className="grid place-items-center size-11 shrink-0 rounded-[12px] bg-[var(--h-accent-subtle)] text-[var(--h-accent)] ring-1 ring-inset ring-[color-mix(in_oklch,var(--h-accent)_18%,transparent)] transition-colors duration-[var(--h-dur)] group-hover:bg-[var(--h-accent)] group-hover:text-[var(--h-on-accent)]"
                >
                    <Icon className="size-[22px]" />
                </span>
                <div className="min-w-0 flex-1 leading-[1.125rem]">
                    <p className="text-[13px] font-semibold">{project.tag}</p>
                    {project.note && <p className="mt-0.5 text-[12.5px] font-medium text-[var(--h-accent)]">{project.note}</p>}
                </div>
                <span
                    aria-hidden
                    className="grid place-items-center size-9 shrink-0 rounded-full border border-[var(--h-line-strong)] text-[var(--h-muted)] transition-colors duration-[var(--h-dur)] group-hover:bg-[var(--h-accent)] group-hover:border-transparent group-hover:text-[var(--h-on-accent)]"
                >
                    <ArrowUpRight className="size-4 transition-transform duration-[var(--h-dur)] ease-[var(--h-ease)] group-hover:translate-x-px group-hover:-translate-y-px" />
                </span>
            </div>
            <h4 className="mt-3 text-[17px] leading-snug font-semibold transition-colors duration-[var(--h-dur)] group-hover:text-[var(--h-accent)]">{project.title}</h4>
            <p className="text-[14.5px] leading-relaxed text-[var(--h-soft)]">{project.desc}</p>
            <ul className="mt-auto pt-3 border-t border-[var(--h-line)] flex flex-wrap gap-1.5" aria-label="Stack">
                {project.stack.map((s) => <li key={s} className="h-chip-outline">{s}</li>)}
            </ul>
        </>
    );
}

const cardClass =
    "group h-card h-tilt w-full rounded-[var(--h-r-card)] p-5 flex flex-col gap-2.5 " +
    "hover:shadow-[var(--h-shadow-raise)] hover:border-[color-mix(in_oklch,var(--h-accent)_35%,var(--h-line))]";

// Snap carousel: arrows and a counter, the next card peeks in. Lines up with the container.
export function ProjectGrid({ projects }: { projects: Project[] }) {
    const track = useRef<HTMLUListElement>(null);
    const [idx, setIdx] = useState(0);
    const [atEnd, setAtEnd] = useState(false);
    const step = () => (track.current?.querySelector("li")?.clientWidth ?? 300) + 16;
    const go = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * step(), behavior: "smooth" });
    const onScroll = () => {
        const el = track.current;
        if (!el) return;
        setIdx(Math.round(el.scrollLeft / step()));
        setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
    };
    const btn = "grid place-items-center size-10 rounded-full border border-[var(--h-line-strong)] bg-[var(--h-surface)] hover:bg-[var(--h-inset)] disabled:opacity-40 disabled:pointer-events-none transition-colors";

    return (
        <div>
            <div className="h-container flex items-center justify-between gap-4">
                <Title n={projects.length} />
                <div className="flex items-center gap-2">
                    <span className="h-mono tnum mr-1 text-[12px] text-[var(--h-muted)]">{String(idx + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
                    <button type="button" aria-label="Previous project" onClick={() => go(-1)} disabled={idx === 0} className={btn}><ArrowLeft className="size-4" aria-hidden /></button>
                    <button type="button" aria-label="Next project" onClick={() => go(1)} disabled={atEnd} className={btn}><ArrowRight className="size-4" aria-hidden /></button>
                </div>
            </div>
            <ul ref={track} onScroll={onScroll} className="h-carousel mt-5 flex gap-4 overflow-x-auto snap-x snap-mandatory pt-1 pb-5">
                {projects.map((p) => (
                    <li key={p.title} className="snap-start shrink-0 w-[88%] min-[480px]:w-[320px] lg:w-[338px] flex">
                        <ProjectLink project={p} className={cardClass}><CardBody project={p} /></ProjectLink>
                    </li>
                ))}
            </ul>
        </div>
    );
}
