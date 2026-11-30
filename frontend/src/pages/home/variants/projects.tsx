// TEMP (variant lab): live-demo variants B–D. A is ProjectGrid.
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Boxes, RotateCcw } from "lucide-react";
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

// The card from A: accent icon tile, tag, arrow, title, three-line description, outlined chips.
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

// B: the snap carousel, with A's cards. Arrows and a counter; the next card peeks in.
export function ProjectsCarousel({ projects }: { projects: Project[] }) {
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
                    <span className="v-mono tnum mr-1 text-[12px] text-[var(--h-muted)]">{String(idx + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
                    <button type="button" aria-label="Previous project" onClick={() => go(-1)} disabled={idx === 0} className={btn}><ArrowLeft className="size-4" aria-hidden /></button>
                    <button type="button" aria-label="Next project" onClick={() => go(1)} disabled={atEnd} className={btn}><ArrowRight className="size-4" aria-hidden /></button>
                </div>
            </div>
            <ul ref={track} onScroll={onScroll} className="v-carousel mt-5 flex gap-4 overflow-x-auto snap-x snap-mandatory pt-1 pb-5">
                {projects.map((p) => (
                    <li key={p.title} className="snap-start shrink-0 w-[84%] min-[480px]:w-[320px] lg:w-[338px] flex">
                        <ProjectLink project={p} className={cardClass}><CardBody project={p} /></ProjectLink>
                    </li>
                ))}
            </ul>
        </div>
    );
}

// C: expanding panels. One row of tall panels; the hovered or focused one widens to show its text.
// Phones get a plain stack with every description visible.
export function ProjectsPanels({ projects }: { projects: Project[] }) {
    const [open, setOpen] = useState(0);
    return (
        <div className="h-container">
            <Title n={projects.length} />
            <ul className="mt-5 flex flex-col lg:flex-row gap-3 lg:h-[340px]">
                {projects.map((p, i) => {
                    const Icon = p.icon ?? Boxes;
                    const on = open === i;
                    return (
                        <li
                            key={p.title}
                            onMouseEnter={() => setOpen(i)}
                            className={`lg:min-w-0 transition-[flex-grow] duration-[var(--h-slow)] ease-[var(--h-ease)] ${on ? "lg:grow-[5]" : "lg:grow"} lg:basis-0`}
                        >
                            <ProjectLink
                                project={p}
                                onFocus={() => setOpen(i)}
                                className={`group relative isolate h-full flex flex-col rounded-[var(--h-r-panel)] border p-5 overflow-hidden transition-colors ${
                                    on ? "bg-[var(--h-surface)] border-[var(--h-line-strong)] shadow-[var(--h-shadow-raise)]" : "bg-[var(--h-inset)] border-[var(--h-line)]"
                                }`}
                            >
                                <div aria-hidden className={`h-graph absolute inset-0 -z-10 transition-opacity ${on ? "opacity-60" : "opacity-0"}`} />
                                <span aria-hidden className={`grid place-items-center size-10 shrink-0 rounded-[var(--h-r-control)] transition-colors ${on ? "bg-[var(--h-accent)] text-[var(--h-on-accent)]" : "bg-[var(--h-accent-subtle)] text-[var(--h-accent)]"}`}>
                                    <Icon className="size-5" />
                                </span>
                                {/* Closed panels show the title vertically on desktop */}
                                <span className={`${on ? "hidden" : "hidden lg:block"} mt-auto text-[15px] font-semibold whitespace-nowrap [writing-mode:vertical-rl] rotate-180`}>{p.title}</span>
                                <div className={`mt-4 lg:mt-auto flex flex-col gap-2 ${on ? "" : "lg:hidden"}`}>
                                    <p className="text-[13px] text-[var(--h-muted)]">{p.tag}</p>
                                    <h4 className="text-[19px] leading-snug font-semibold tracking-[-0.01em]">{p.title}</h4>
                                    <p className="text-[14.5px] leading-relaxed text-[var(--h-soft)] lg:max-w-[52ch] lg:line-clamp-4">{p.desc}</p>
                                    <div className="mt-2 flex items-center justify-between gap-3">
                                        <ul className="flex flex-wrap gap-1.5">{p.stack.map((s) => <li key={s} className="h-chip-outline">{s}</li>)}</ul>
                                        <span className="shrink-0 inline-flex items-center gap-1 text-[14px] font-medium text-[var(--h-accent)]">Open <ArrowUpRight className="size-4" aria-hidden /></span>
                                    </div>
                                </div>
                            </ProjectLink>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

// D: a deck. The top card is the current demo; the next two peek out behind it. Next or swipe to cycle.
export function ProjectsDeck({ projects }: { projects: Project[] }) {
    const [top, setTop] = useState(0);
    const startX = useRef<number | null>(null);
    const n = projects.length;
    const next = () => setTop((t) => (t + 1) % n);
    const prev = () => setTop((t) => (t - 1 + n) % n);
    const btn = "grid place-items-center size-10 rounded-full border border-[var(--h-line-strong)] bg-[var(--h-surface)] hover:bg-[var(--h-inset)] transition-colors";

    return (
        <div className="h-container grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16 items-center">
            <div>
                <Title n={n} />
                <p className="mt-2 max-w-[40ch] text-[15px] leading-relaxed text-[var(--h-muted)]">Apps I built and deployed. Flip through them, or pick one from the list.</p>
                <ol className="mt-6 space-y-1">
                    {projects.map((p, i) => (
                        <li key={p.title}>
                            <button
                                type="button"
                                onClick={() => setTop(i)}
                                aria-current={i === top ? "true" : undefined}
                                className={`w-full flex items-center gap-3 h-10 px-3 rounded-[var(--h-r-control)] text-left text-[14px] transition-colors ${
                                    i === top ? "bg-[var(--h-surface)] font-medium shadow-[var(--h-shadow-rest)] ring-1 ring-[var(--h-line)]" : "text-[var(--h-soft)] hover:bg-[var(--h-inset)]"
                                }`}
                            >
                                <span className="v-mono tnum text-[12px] text-[var(--h-muted)]">0{i + 1}</span>{p.title}
                            </button>
                        </li>
                    ))}
                </ol>
            </div>

            <div>
                <div
                    className="relative h-[300px] sm:h-[280px] select-none"
                    onPointerDown={(e) => { startX.current = e.clientX; }}
                    onPointerUp={(e) => {
                        if (startX.current === null) return;
                        const dx = e.clientX - startX.current;
                        startX.current = null;
                        if (dx < -40) next(); else if (dx > 40) prev();
                    }}
                >
                    {projects.map((p, i) => {
                        const depth = (i - top + n) % n;
                        if (depth > 2) return null;
                        return (
                            <div
                                key={p.title}
                                aria-hidden={depth > 0 || undefined}
                                className="absolute inset-x-0 top-0 h-[260px] sm:h-[240px] flex transition-[transform,opacity] duration-[var(--h-slow)] ease-[var(--h-ease)]"
                                style={{
                                    transform: `translateY(${depth * 18}px) scale(${1 - depth * 0.05})`,
                                    opacity: depth === 0 ? 1 : 0.7 - depth * 0.2,
                                    zIndex: 10 - depth,
                                }}
                            >
                                {depth === 0
                                    ? <ProjectLink project={p} className={`${cardClass} shadow-[var(--h-shadow-raise)]`}><CardBody project={p} /></ProjectLink>
                                    : <div className="h-card w-full rounded-[var(--h-r-card)]" />}
                            </div>
                        );
                    })}
                </div>
                <div className="mt-2 flex items-center justify-center gap-3">
                    <button type="button" aria-label="Previous project" onClick={prev} className={btn}><ArrowLeft className="size-4" aria-hidden /></button>
                    <span className="v-mono tnum text-[12px] text-[var(--h-muted)] w-16 text-center">{String(top + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
                    <button type="button" aria-label="Next project" onClick={next} className={btn}>
                        {top === n - 1 ? <RotateCcw className="size-4" aria-hidden /> : <ArrowRight className="size-4" aria-hidden />}
                    </button>
                </div>
            </div>
        </div>
    );
}
