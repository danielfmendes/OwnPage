// TEMP (variant lab): featured-project variants B–D. A is FeaturedProject.
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, FileDown, FileText } from "lucide-react";
import { bachelor_thesis, type Project } from "@/config/personal.tsx";
import { DashboardPlaceholder } from "../FeaturedProject";

const shortDesc = "Guided self-service BI for small cafés, from point-of-sale data to forecasts.";

function DemoLink({ project }: { project: Project }) {
    return (
        <a href={project.link} target="_blank" rel="noopener noreferrer" className="h-tap group inline-flex items-center gap-1 text-[15px] font-medium text-[var(--h-accent)] hover:underline underline-offset-4">
            Live demo
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </a>
    );
}

function Tag({ project }: { project: Project }) {
    return (
        <span className="self-start inline-flex items-center h-6 px-2 rounded-[var(--h-r-tag)] bg-[var(--h-accent-subtle)] text-[var(--h-accent)] text-[13px] font-medium">{project.tag}</span>
    );
}

// Research questions of the MSc thesis, shortened from the introduction chapter.
// Each points at the bullet (by index) that answers it.
const RQS: { q: string; a: number }[] = [
    { q: "Can a café's scattered data become one auditable model, without losing a euro?", a: 0 },
    { q: "Does context-aware forecasting beat simple baselines for a single café?", a: 2 },
    { q: "How can a dashboard adapt to data quality and still be trusted by non-experts?", a: 1 },
];

// B: A's card, with the left side framed as the thesis' three research questions,
// and the Bachelor thesis as a slim card underneath.
export function FeaturedResearch({ project }: { project: Project }) {
    return (
        <div className="h-container">
            <article className="h-card rounded-[var(--h-r-panel)] overflow-hidden grid lg:grid-cols-2">
                <div className="p-6 md:p-10 flex flex-col">
                    <Tag project={project} />
                    <h3 className="mt-4 text-[1.5rem] leading-tight font-semibold tracking-[-0.02em]">Café BI</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[var(--h-soft)]">{shortDesc}</p>

                    <p className="mt-6 text-[12px] font-medium text-[var(--h-muted)]">Three research questions</p>
                    <ol className="mt-3 space-y-4">
                        {RQS.map((r, i) => (
                            <li key={r.q} className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-3">
                                <span className="v-mono inline-flex items-center justify-center h-6 rounded-[var(--h-r-tag)] bg-[var(--h-accent-subtle)] text-[var(--h-accent)] text-[11.5px] font-semibold">RQ{i + 1}</span>
                                <div>
                                    <p className="text-[15px] font-medium leading-snug">{r.q}</p>
                                    <p className="mt-1 flex gap-1.5 text-[14px] leading-snug text-[var(--h-soft)]">
                                        <Check className="size-4 mt-px shrink-0 text-[var(--h-positive)]" aria-hidden />
                                        {project.bullets?.[r.a]}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ol>

                    <ul className="mt-6 flex flex-wrap gap-2" aria-label="Stack">
                        {project.stack.map((s) => <li key={s} className="h-chip">{s}</li>)}
                    </ul>
                    <div className="mt-8 lg:mt-auto lg:pt-8"><DemoLink project={project} /></div>
                </div>
                <div className="bg-[var(--h-inset)] border-t lg:border-t-0 lg:border-l border-[var(--h-line)] p-5 md:p-8 flex items-center">
                    <DashboardPlaceholder />
                </div>
            </article>
            <BachelorThesis />
        </div>
    );
}

// The Bachelor thesis: deliberately smaller than the MSc card, with the German PDF to download.
function BachelorThesis() {
    const t = bachelor_thesis;
    return (
        <article className="mt-3 h-card rounded-[var(--h-r-card)] p-5 md:p-6 grid gap-5 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center">
            <span aria-hidden className="hidden md:grid place-items-center size-11 rounded-[var(--h-r-control)] bg-[var(--h-inset)] text-[var(--h-soft)]">
                <FileText className="size-5" />
            </span>
            <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-2 text-[12.5px] text-[var(--h-muted)]">
                    <span className="inline-flex items-center h-6 px-2 rounded-[var(--h-r-tag)] bg-[var(--h-inset)] text-[var(--h-soft)] font-medium">{t.context}, {t.year}</span>
                    <span>Grade {t.grade}</span>
                </p>
                <h3 className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span lang="de" className="text-[17px] font-semibold leading-snug">{t.title}</span>
                    <span className="text-[14px] text-[var(--h-muted)]">({t.title_en})</span>
                </h3>
                <p className="mt-1.5 max-w-[80ch] text-[14px] leading-relaxed text-[var(--h-soft)]">{t.desc}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Stack">
                    {t.stack.map((s) => <li key={s} className="h-chip-outline">{s}</li>)}
                </ul>
            </div>
            <div className="flex flex-col items-start md:items-end gap-1.5">
                <a href={t.pdf} download className="h-btn h-btn-secondary">
                    <FileDown className="size-4" aria-hidden />
                    Download PDF
                    <span className="inline-flex items-center h-5 px-1.5 rounded-[5px] bg-[var(--h-inset)] text-[11px] font-semibold text-[var(--h-soft)]">DE</span>
                </a>
                <span className="text-[12px] text-[var(--h-muted)]">Written in German, {t.pages} pages</span>
            </div>
        </article>
    );
}

// An abstract "raw export": rows of grey bars, a few flagged as not matching their source.
function RawExport() {
    const flagged = new Set([2, 5, 9]);
    return (
        <div role="img" aria-label="Raw point-of-sale export with mismatched rows" className="w-full aspect-[16/10] rounded-[12px] bg-[var(--h-canvas)] ring-1 ring-[var(--h-line)] p-3 md:p-4 flex flex-col gap-1.5 overflow-hidden">
            <div className="grid grid-cols-[1fr_2fr_1fr_1fr] gap-2 pb-1.5 border-b border-[var(--h-line)]">
                {[0, 1, 2, 3].map((i) => <div key={i} className="h-1.5 rounded-full bg-[var(--h-line-strong)]" />)}
            </div>
            {Array.from({ length: 11 }, (_, r) => (
                <div key={r} className={`grid grid-cols-[1fr_2fr_1fr_1fr] gap-2 items-center rounded-[4px] px-1 -mx-1 py-[3px] ${flagged.has(r) ? "bg-[oklch(0.65_0.2_25/0.12)]" : ""}`}>
                    {[0, 1, 2, 3].map((c) => (
                        <div
                            key={c}
                            className={`h-1.5 rounded-full ${flagged.has(r) && c === 3 ? "bg-[oklch(0.62_0.2_25)]" : "bg-[var(--h-line)]"}`}
                            style={{ width: `${55 + ((r * 7 + c * 13) % 45)}%` }}
                        />
                    ))}
                </div>
            ))}
        </div>
    );
}

// C: before and after. The raw export on the left, the dashboard it becomes on the right.
export function FeaturedBeforeAfter({ project }: { project: Project }) {
    return (
        <div className="h-container">
            <article className="h-card rounded-[var(--h-r-panel)] overflow-hidden">
                <div className="p-6 md:p-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
                    <div>
                        <Tag project={project} />
                        <h3 className="mt-4 text-[1.75rem] leading-tight font-semibold tracking-[-0.03em]">Café BI</h3>
                        <p className="mt-2 max-w-[56ch] text-[15px] leading-relaxed text-[var(--h-soft)]">{shortDesc}</p>
                    </div>
                    <DemoLink project={project} />
                </div>
                <div className="grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4 px-5 md:px-10 pb-6 md:pb-10">
                    <figure>
                        <figcaption className="mb-2 text-[12px] font-medium text-[var(--h-muted)]">Before: raw till export</figcaption>
                        <RawExport />
                    </figure>
                    <span aria-hidden className="grid place-items-center size-10 mx-auto rounded-full bg-[var(--h-accent)] text-[var(--h-on-accent)] rotate-90 lg:rotate-0 lg:mt-6">
                        <ArrowRight className="size-5" />
                    </span>
                    <figure>
                        <figcaption className="mb-2 text-[12px] font-medium text-[var(--h-muted)]">After: reconciled dashboard</figcaption>
                        <DashboardPlaceholder />
                    </figure>
                </div>
                <ul className="grid md:grid-cols-3 border-t border-[var(--h-line)] bg-[var(--h-inset)]">
                    {project.bullets?.map((b, i) => (
                        <li key={b} className={`flex gap-2.5 p-5 md:p-6 text-[14.5px] leading-snug border-[var(--h-line)] ${i > 0 ? "border-t md:border-t-0 md:border-l" : ""}`}>
                            <Check className="size-4 mt-0.5 shrink-0 text-[var(--h-accent)]" aria-hidden />{b}
                        </li>
                    ))}
                </ul>
            </article>
        </div>
    );
}

// D: scroll story. The preview stays pinned while the three points scroll past and light up.
export function FeaturedStory({ project }: { project: Project }) {
    const [step, setStep] = useState(0);
    const refs = useRef<(HTMLLIElement | null)[]>([]);

    useEffect(() => {
        const io = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setStep(Number((e.target as HTMLElement).dataset.i))),
            { rootMargin: "-45% 0px -45% 0px" },
        );
        refs.current.forEach((el) => el && io.observe(el));
        return () => io.disconnect();
    }, []);

    return (
        <div className="h-container">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14">
                <div className="lg:sticky lg:top-24 self-start">
                    <div className="h-card rounded-[var(--h-r-panel)] p-3 md:p-4">
                        <DashboardPlaceholder />
                        <div className="flex items-center justify-between gap-4 px-2 pt-4 pb-1">
                            <span className="flex gap-1.5" aria-hidden>
                                {[0, 1, 2].map((i) => (
                                    <span key={i} className={`h-1.5 rounded-full transition-all duration-[var(--h-slow)] ${i === step ? "w-6 bg-[var(--h-accent)]" : "w-1.5 bg-[var(--h-line-strong)]"}`} />
                                ))}
                            </span>
                            <DemoLink project={project} />
                        </div>
                    </div>
                </div>
                <div>
                    <Tag project={project} />
                    <h3 className="mt-4 text-[2rem] leading-tight font-semibold tracking-[-0.03em]">Café BI</h3>
                    <p className="mt-2 text-[16px] leading-relaxed text-[var(--h-soft)]">{shortDesc}</p>
                    <ol className="mt-6">
                        {project.bullets?.map((b, i) => (
                            <li
                                key={b}
                                data-i={i}
                                ref={(el) => { refs.current[i] = el; }}
                                className={`py-6 lg:py-10 border-t border-[var(--h-line)] transition-opacity duration-[var(--h-slow)] ${i === step ? "opacity-100" : "lg:opacity-40"}`}
                            >
                                <span className="v-mono tnum text-[13px] text-[var(--h-accent)]">0{i + 1}</span>
                                <p className="mt-2 text-[clamp(1.125rem,2vw,1.375rem)] leading-snug font-medium tracking-[-0.01em]">{b}</p>
                            </li>
                        ))}
                    </ol>
                    <ul className="flex flex-wrap gap-2" aria-label="Stack">
                        {project.stack.map((s) => <li key={s} className="h-chip">{s}</li>)}
                    </ul>
                </div>
            </div>
        </div>
    );
}
