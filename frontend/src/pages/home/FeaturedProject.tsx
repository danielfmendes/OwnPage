import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, FileText } from "lucide-react";
import { bachelor_thesis, type Project } from "@/config/personal.tsx";

// Research questions of the MSc thesis, shortened from its introduction.
// Each points at the bullet (by index) that answers it.
const RQS: { q: string; a: number }[] = [
    { q: "Can a café's scattered data become one auditable model, without losing a euro?", a: 0 },
    { q: "Does context-aware forecasting beat simple baselines for a single café?", a: 2 },
    { q: "How can a dashboard adapt to data quality and still be trusted by non-experts?", a: 1 },
];

// The MSc thesis, framed by its three research questions, with the Bachelor thesis as a slim card below.
export function FeaturedProject({ project }: { project: Project }) {
    return (
        <>
            <article className="h-card rounded-[var(--h-r-panel)] overflow-hidden grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
                <div className="p-6 md:p-8">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <span className="inline-flex items-center h-6 px-2 rounded-[var(--h-r-tag)] bg-[var(--h-accent-subtle)] text-[var(--h-accent)] text-[13px] font-medium">
                            {project.tag}
                        </span>
                        <h3 className="text-[1.375rem] leading-tight font-semibold tracking-[-0.02em]">Café BI</h3>
                    </div>
                    <p className="mt-2 text-[15px] leading-relaxed text-[var(--h-soft)]">
                        Guided self-service BI for small cafés, from point-of-sale data to forecasts.
                    </p>

                    <p className="mt-5 text-[12px] font-medium text-[var(--h-muted)]">Three research questions</p>
                    <ol className="mt-2.5 space-y-3">
                        {RQS.map((r, i) => (
                            <li key={r.q} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3">
                                <span className="h-mono inline-flex items-center justify-center h-[22px] rounded-[var(--h-r-tag)] bg-[var(--h-accent-subtle)] text-[var(--h-accent)] text-[11px] font-semibold">
                                    RQ{i + 1}
                                </span>
                                <div>
                                    <p className="text-[14.5px] font-medium leading-snug">{r.q}</p>
                                    <p className="mt-0.5 flex gap-1.5 text-[13.5px] leading-snug text-[var(--h-soft)]">
                                        <Check className="size-3.5 mt-[3px] shrink-0 text-[var(--h-positive)]" aria-hidden />
                                        {project.bullets?.[r.a]}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ol>

                    <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Stack">
                        {project.stack.map((s) => <li key={s} className="h-chip">{s}</li>)}
                    </ul>
                </div>

                <div className="bg-[var(--h-inset)] border-t lg:border-t-0 lg:border-l border-[var(--h-line)] p-5 md:p-8 flex flex-col items-center justify-center gap-5">
                    {/* TODO(§8): replace with real light/dark screenshots once the figures are confirmed as demo data */}
                    <DashboardPlaceholder />
                    {/* The link opens the demo café at once: no account, made-up data, nothing is saved. */}
                    <div className="flex flex-col items-center gap-2">
                        <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-describedby="cafe-demo-note"
                            className="h-btn h-btn-primary group"
                        >
                            Live demo
                            <ArrowUpRight className="size-4 transition-transform duration-[var(--h-dur)] ease-[var(--h-ease)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                        </a>
                        <span id="cafe-demo-note" className="text-[12.5px] leading-none text-[var(--h-muted)]">No sign-up needed, all data is made up</span>
                    </div>
                </div>
            </article>
            <BachelorThesis />
        </>
    );
}

// The Bachelor thesis: smaller than the MSc card, with one row per benchmarked topic, its key
// result in bold, and the conclusion. From desktop width the PDF button sits beside the title.
function BachelorThesis() {
    const t = bachelor_thesis;
    return (
        <article className="mt-3 h-card rounded-[var(--h-r-card)] p-5 md:p-6 grid gap-x-5 md:grid-cols-[auto_minmax(0,1fr)]">
            <span aria-hidden className="hidden md:grid place-items-center size-11 rounded-[var(--h-r-control)] bg-[var(--h-accent-subtle)] text-[var(--h-accent)]">
                <FileText className="size-5" />
            </span>
            <div className="min-w-0">
                <div className="flex items-start justify-between gap-6">
                    <div className="min-w-0">
                        <p className="flex flex-wrap items-center gap-2 text-[12.5px] text-[var(--h-muted)]">
                            <span className="inline-flex items-center h-6 px-2 rounded-[var(--h-r-tag)] bg-[var(--h-accent-subtle)] text-[var(--h-accent)] font-medium">{t.context}, {t.year}</span>
                            <span>Grade {t.grade}</span>
                        </p>
                        <h3 className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                            <span lang="de" className="text-[17px] font-semibold leading-snug">{t.title}</span>
                            <span className="text-[14px] text-[var(--h-muted)]">({t.title_en})</span>
                        </h3>
                    </div>
                    <div className="hidden lg:flex shrink-0 flex-col items-center gap-1.5">
                        <PdfLink />
                    </div>
                </div>

                <p className="mt-2 max-w-[80ch] text-[14px] leading-relaxed text-[var(--h-soft)]">{t.desc}</p>

                <dl className="mt-3 border-y border-[var(--h-line)] divide-y divide-[var(--h-line)]" aria-label="What the benchmarks showed">
                    {t.findings.map(({ topic, icon: Icon, result, text }) => (
                        <div key={topic} className="grid grid-cols-[1rem_minmax(0,1fr)] gap-x-2.5 gap-y-1 py-2.5 sm:grid-cols-[1rem_6.5rem_minmax(0,1fr)] sm:items-baseline">
                            <Icon className="size-4 self-center sm:self-start sm:mt-px text-[var(--h-accent)]" aria-hidden />
                            <dt className="text-[13px] font-semibold">{topic}</dt>
                            <dd className="col-start-2 sm:col-start-3 text-[14px] leading-snug text-[var(--h-soft)]">
                                <strong className="font-semibold text-[var(--h-fg)]">{result}</strong> {text}
                            </dd>
                        </div>
                    ))}
                </dl>
                <p className="mt-3 rounded-[var(--h-r-control)] bg-[var(--h-accent-subtle)] px-3.5 py-2.5 text-[14px] font-medium leading-snug">{t.takeaway}</p>

                <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Stack">
                    {t.stack.map((s) => <li key={s} className="h-chip-outline">{s}</li>)}
                </ul>
                {/* Phones and tablets: the PDF button closes the card, full width on phones */}
                <div className="mt-5 flex flex-col items-stretch sm:items-start gap-1.5 text-center sm:text-left lg:hidden">
                    <PdfLink />
                </div>
            </div>
        </article>
    );
}

// Opens the PDF in a new tab; the browser's viewer offers the download.
function PdfLink() {
    const t = bachelor_thesis;
    return (
        <>
            <a href={t.pdf} target="_blank" rel="noopener noreferrer" aria-label="View thesis (PDF in German, opens in a new tab)" className="h-btn h-btn-secondary">
                <FileText className="size-4" aria-hidden />
                View PDF
                <span className="inline-flex items-center h-5 px-1.5 rounded-[5px] bg-[var(--h-inset)] text-[11px] font-semibold text-[var(--h-soft)]">DE</span>
            </a>
            <span className="text-[12px] text-[var(--h-muted)]">Written in German, {t.pages} pages</span>
        </>
    );
}

// Neutral stand-in for the app screenshot: an abstract dashboard without figures or names.
function DashboardPlaceholder() {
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
