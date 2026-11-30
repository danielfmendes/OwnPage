import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Boxes } from "lucide-react";
import type { Project } from "@/config/personal.tsx";
import { ProjectLink } from "./shared";

const isExt = (p: Project) => p.link.startsWith("http");

function Title({ n }: { n: number }) {
    return (
        <h3 className="text-[1.125rem] font-semibold">
            Live demos <span className="tnum font-normal text-[var(--h-muted)]">{n}</span>
        </h3>
    );
}

// Card: accent icon tile, tag, arrow, title, three-line description, outlined chips.
function CardBody({ project }: { project: Project }) {
    const Icon = project.icon ?? Boxes;
    const Arrow = isExt(project) ? ArrowUpRight : ArrowRight;
    return (
        <>
            <div className="flex items-center gap-3">
                <span aria-hidden className="grid place-items-center size-9 shrink-0 rounded-[var(--h-r-control)] bg-[var(--h-accent-subtle)] text-[var(--h-accent)] transition-colors duration-[var(--h-dur)] group-hover:bg-[var(--h-accent)] group-hover:text-[var(--h-on-accent)]">
                    <Icon className="size-[18px]" />
                </span>
                <span className="min-w-0 flex-1 truncate text-[13px] text-[var(--h-muted)]">{project.tag}</span>
                <Arrow aria-hidden className="size-4 shrink-0 text-[var(--h-muted)] transition-[transform,color] duration-[var(--h-dur)] group-hover:translate-x-0.5 group-hover:text-[var(--h-accent)]" />
            </div>
            <h4 className="mt-1 text-[17px] leading-snug font-semibold">{project.title}</h4>
            <p title={project.desc} className="line-clamp-3 text-[14.5px] leading-relaxed text-[var(--h-soft)]">{project.desc}</p>
            <ul className="mt-auto pt-1 flex flex-wrap gap-1.5" aria-label="Stack">
                {project.stack.map((s) => <li key={s} className="h-chip-outline">{s}</li>)}
            </ul>
        </>
    );
}

const cardClass = "group h-card h-tilt w-full rounded-[var(--h-r-card)] p-4 md:p-5 flex flex-col gap-2.5 hover:shadow-[var(--h-shadow-raise)] hover:border-[var(--h-line-strong)]";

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
                    <li key={p.title} className="snap-start shrink-0 w-[84%] min-[480px]:w-[320px] lg:w-[338px] flex">
                        <ProjectLink project={p} className={cardClass}><CardBody project={p} /></ProjectLink>
                    </li>
                ))}
            </ul>
        </div>
    );
}
