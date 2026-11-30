// TEMP (variant lab): live-demo grid variants B–D. A is ProjectGrid.
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Boxes } from "lucide-react";
import type { Project, ProjectCategory } from "@/config/personal.tsx";
import { FilterBar, ProjectLink } from "./shared";

const isExt = (p: Project) => p.link.startsWith("http");

function Title({ n }: { n: number }) {
    return (
        <h3 className="text-[1.125rem] font-semibold">
            Live demos <span className="tnum font-normal text-[var(--h-muted)]">{n}</span>
        </h3>
    );
}

// B: index list. Dense rows; on desktop the hovered or focused row opens in a preview pane.
export function ProjectsIndex({ projects }: { projects: Project[] }) {
    const [active, setActive] = useState(0);
    const cur = projects[active];
    const CurIcon = cur.icon ?? Boxes;

    return (
        <div className="h-container">
            <Title n={projects.length} />
            <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
                <ul className="border-t border-[var(--h-line-strong)]">
                    {projects.map((p, i) => {
                        const Icon = p.icon ?? Boxes;
                        const Arrow = isExt(p) ? ArrowUpRight : ArrowRight;
                        return (
                            <li key={p.title} className="border-b border-[var(--h-line)]">
                                <ProjectLink
                                    project={p}
                                    onMouseEnter={() => setActive(i)}
                                    onFocus={() => setActive(i)}
                                    className={`group grid grid-cols-[2rem_minmax(0,1fr)_auto] md:grid-cols-[2.5rem_minmax(0,1.3fr)_minmax(0,1fr)_auto] items-center gap-x-4 py-4 px-2 -mx-2 rounded-[var(--h-r-control)] transition-colors ${
                                        i === active ? "lg:bg-[var(--h-surface)]" : ""
                                    } hover:bg-[var(--h-surface)]`}
                                >
                                    <span className="v-mono tnum text-[12px] text-[var(--h-muted)]">0{i + 1}</span>
                                    <span className="min-w-0">
                                        <span className="flex items-center gap-2 text-[16px] font-semibold leading-snug">
                                            <Icon className="size-4 text-[var(--h-accent)] shrink-0" aria-hidden />
                                            <span className="truncate">{p.title}</span>
                                        </span>
                                        <span className="lg:hidden mt-1 block text-[14px] leading-relaxed text-[var(--h-soft)] line-clamp-2">{p.desc}</span>
                                    </span>
                                    <span className="hidden md:block text-[13px] text-[var(--h-muted)] truncate">{p.tag}</span>
                                    <Arrow className="size-4 text-[var(--h-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--h-accent)]" aria-hidden />
                                </ProjectLink>
                            </li>
                        );
                    })}
                </ul>

                <aside aria-hidden className="hidden lg:block">
                    <div key={cur.title} className="v-rise sticky top-24 h-card rounded-[var(--h-r-card)] overflow-hidden">
                        <div className="relative h-28 bg-[var(--h-accent-subtle)] grid place-items-center isolate">
                            <div className="h-graph absolute inset-0 -z-10 opacity-70" />
                            <CurIcon className="size-10 text-[var(--h-accent)]" />
                        </div>
                        <div className="p-5">
                            <p className="text-[13px] text-[var(--h-muted)]">{cur.tag}</p>
                            <p className="mt-1 text-[17px] font-semibold">{cur.title}</p>
                            <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--h-soft)]">{cur.desc}</p>
                            <ul className="mt-4 flex flex-wrap gap-1.5">{cur.stack.map((s) => <li key={s} className="h-chip-outline">{s}</li>)}</ul>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
}

// C: bento. Cards with a tinted cover; some cards are wide on desktop.
export function ProjectsBento({ projects }: { projects: Project[] }) {
    const [filter, setFilter] = useState<ProjectCategory | "all">("all");
    const shown = filter === "all" ? projects : projects.filter((p) => p.category === filter);
    return (
        <div className="h-container">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <Title n={shown.length} />
                <FilterBar value={filter} onChange={setFilter} controls="bento-grid" />
            </div>
            <ul id="bento-grid" className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
                {shown.map((p, i) => {
                    const Icon = p.icon ?? Boxes;
                    // Wide, small, small, wide: with all six demos every desktop row is full.
                    const wide = shown.length >= 4 && (i % 4 === 0 || i % 4 === 3);
                    return (
                        <li key={p.title} className={`flex ${wide ? "lg:col-span-2" : ""}`}>
                            <ProjectLink project={p} className="group h-card h-tilt w-full rounded-[var(--h-r-card)] overflow-hidden flex flex-col hover:shadow-[var(--h-shadow-raise)] hover:border-[var(--h-line-strong)]">
                                <div className={`relative isolate ${wide ? "h-24 lg:h-32" : "h-24"} bg-[var(--h-inset)] overflow-hidden`}>
                                    <div aria-hidden className="h-graph absolute inset-0 -z-10" />
                                    <Icon aria-hidden className={`absolute ${wide ? "right-4 -bottom-4 size-24 lg:right-8 lg:-bottom-6 lg:size-32" : "right-4 -bottom-4 size-24"} text-[var(--h-accent)] opacity-25 transition-transform duration-[var(--h-slow)] group-hover:-rotate-6 group-hover:scale-105`} strokeWidth={1} />
                                    <span className="absolute left-4 top-4 inline-flex items-center h-6 px-2 rounded-full bg-[var(--h-surface)] text-[12px] text-[var(--h-soft)] shadow-[var(--h-shadow-rest)]">{p.tag}</span>
                                </div>
                                <div className="p-4 md:p-5 flex flex-col gap-2 flex-1">
                                    <h4 className="flex items-center justify-between gap-3 text-[17px] font-semibold leading-snug">
                                        {p.title}
                                        <ArrowUpRight className="size-4 shrink-0 text-[var(--h-muted)] group-hover:text-[var(--h-accent)]" aria-hidden />
                                    </h4>
                                    <p className={`line-clamp-3 text-[14.5px] leading-relaxed text-[var(--h-soft)]`}>{p.desc}</p>
                                    <ul className="mt-auto pt-1 flex flex-wrap gap-1.5">{p.stack.map((s) => <li key={s} className="h-chip-outline">{s}</li>)}</ul>
                                </div>
                            </ProjectLink>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

// D: carousel. Horizontal snap scroll with arrows and a counter; peeks the next card.
export function ProjectsCarousel({ projects }: { projects: Project[] }) {
    const track = useRef<HTMLUListElement>(null);
    const [idx, setIdx] = useState(0);
    const go = (dir: 1 | -1) => {
        const el = track.current;
        if (!el) return;
        const card = el.querySelector("li");
        el.scrollBy({ left: dir * ((card?.clientWidth ?? 300) + 16), behavior: "smooth" });
    };
    const onScroll = () => {
        const el = track.current;
        const card = el?.querySelector("li");
        if (el && card) setIdx(Math.round(el.scrollLeft / (card.clientWidth + 16)));
    };
    const btn = "grid place-items-center size-10 rounded-full border border-[var(--h-line-strong)] bg-[var(--h-surface)] hover:bg-[var(--h-inset)] disabled:opacity-40";

    return (
        <div>
            <div className="h-container flex items-center justify-between gap-4">
                <Title n={projects.length} />
                <div className="flex items-center gap-3">
                    <span className="v-mono tnum text-[12px] text-[var(--h-muted)]">{String(idx + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
                    <button type="button" aria-label="Previous project" onClick={() => go(-1)} disabled={idx === 0} className={btn}><ArrowLeft className="size-4" aria-hidden /></button>
                    <button type="button" aria-label="Next project" onClick={() => go(1)} disabled={idx >= projects.length - 1} className={btn}><ArrowRight className="size-4" aria-hidden /></button>
                </div>
            </div>
            <ul ref={track} onScroll={onScroll} className="v-carousel mt-5 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4">
                {projects.map((p, i) => {
                    const Icon = p.icon ?? Boxes;
                    return (
                        <li key={p.title} className="snap-start shrink-0 w-[82%] min-[480px]:w-[300px] lg:w-[330px] flex">
                            <ProjectLink project={p} className="group h-card w-full rounded-[var(--h-r-panel)] p-5 flex flex-col gap-3 hover:border-[var(--h-accent)] transition-colors">
                                <div className="flex items-start justify-between">
                                    <span aria-hidden className="grid place-items-center size-12 rounded-[14px] bg-[var(--h-fg)] text-[var(--h-canvas)] group-hover:bg-[var(--h-accent)] group-hover:text-[var(--h-on-accent)] transition-colors">
                                        <Icon className="size-6" />
                                    </span>
                                    <span className="v-mono tnum text-[12px] text-[var(--h-muted)]">0{i + 1}</span>
                                </div>
                                <p className="mt-3 text-[13px] text-[var(--h-muted)]">{p.tag}</p>
                                <h4 className="-mt-2 text-[19px] font-semibold leading-snug tracking-[-0.01em]">{p.title}</h4>
                                <p className="line-clamp-4 text-[14.5px] leading-relaxed text-[var(--h-soft)]">{p.desc}</p>
                                <span className="mt-auto pt-2 inline-flex items-center gap-1 text-[14px] font-medium text-[var(--h-accent)]">
                                    Open demo <ArrowUpRight className="size-4" aria-hidden />
                                </span>
                            </ProjectLink>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
