import { useLayoutEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { academic_projects, type AcademicProject } from "@/config/personal.tsx";
import { useDesktop } from "./utils";

type Degree = "MSc" | "BSc";
const degree = (p: AcademicProject): Degree => (p.context.startsWith("MSc") ? "MSc" : "BSc");
// "MSc team project, Predictive Analytics" -> "Team project, Predictive Analytics"
const detail = (p: AcademicProject) => {
    const rest = p.context.replace(/^(MSc|BSc),?\s*/, "");
    return rest.charAt(0).toUpperCase() + rest.slice(1);
};

function DegreeBadge({ p }: { p: AcademicProject }) {
    const msc = degree(p) === "MSc";
    return (
        <span className={`shrink-0 inline-flex items-center justify-center h-6 w-11 rounded-full text-[11.5px] font-semibold ${
            msc ? "bg-[var(--h-accent-subtle)] text-[var(--h-accent)]" : "bg-[var(--h-inset)] text-[var(--h-soft)] ring-1 ring-[var(--h-line)]"
        }`}>
            {degree(p)}
        </span>
    );
}

function Chips({ items }: { items: string[] }) {
    return <ul className="flex flex-wrap gap-1.5" aria-label="Stack">{items.map((s) => <li key={s} className="h-chip-outline">{s}</li>)}</ul>;
}

// Phones: each closed row already says what the project is (degree badge, year, title, context and a
// one-line preview). Opening it shows the full text and the whole stack.
function UniRows() {
    const counts = (["MSc", "BSc"] as const).map((d) => [d, academic_projects.filter((p) => degree(p) === d).length] as const);
    return (
        <div className="grid gap-6">
            <div className="lg:pt-1">
                <h3 className="text-[1.125rem] font-semibold">From university</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--h-muted)] max-w-[44ch]">Thesis, course and team projects without a live demo.</p>
                <dl className="mt-5 flex gap-6 lg:flex-col lg:gap-3">
                    {counts.map(([d, n]) => (
                        <div key={d} className="flex items-baseline gap-2">
                            <dd className="tnum text-[24px] leading-none font-semibold tracking-[-0.02em]">{n}</dd>
                            <dt className="text-[13px] text-[var(--h-muted)]">{d === "MSc" ? "Master's projects" : "Bachelor's projects"}</dt>
                        </div>
                    ))}
                </dl>
            </div>

            <ul className="h-card rounded-[var(--h-r-card)] divide-y divide-[var(--h-line)] overflow-hidden">
                {academic_projects.map((p) => (
                    <li key={p.title}>
                        <details className="group">
                            <summary className="h-summary grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-3 md:gap-x-4 px-4 md:px-5 py-4 cursor-pointer list-none hover:bg-[var(--h-inset)] transition-colors">
                                <span className="flex flex-col items-center gap-1.5 pt-0.5">
                                    <DegreeBadge p={p} />
                                    <span className="h-mono tnum text-[11.5px] text-[var(--h-muted)]">{p.year}</span>
                                </span>
                                <span className="min-w-0">
                                    <span className="block text-[15.5px] font-semibold leading-snug">{p.title}</span>
                                    <span className="block mt-0.5 text-[13px] text-[var(--h-muted)]">{detail(p)}</span>
                                    <span className="block mt-1.5 text-[14px] leading-relaxed text-[var(--h-soft)] truncate group-open:hidden">{p.desc}</span>
                                </span>
                                <span className="grid place-items-center size-8 rounded-full bg-[var(--h-inset)] group-hover:bg-[var(--h-surface)] transition-colors">
                                    <ChevronDown aria-hidden className="size-4 text-[var(--h-muted)] transition-transform duration-[var(--h-dur)] group-open:rotate-180" />
                                </span>
                            </summary>
                            <div className="px-4 md:px-5 pb-5 pl-[4.25rem] md:pl-[4.75rem]">
                                <p className="max-w-[68ch] text-[14.5px] leading-relaxed text-[var(--h-soft)]">{p.desc}</p>
                                <div className="mt-3"><Chips items={p.stack} /></div>
                            </div>
                        </details>
                    </li>
                ))}
            </ul>
        </div>
    );
}

// Description clamped to three lines with a toggle. The toggle only shows when the text is cut off.
function ClampText({ text }: { text: string }) {
    const ref = useRef<HTMLParagraphElement>(null);
    const [open, setOpen] = useState(false);
    const [cut, setCut] = useState(false);
    useLayoutEffect(() => {
        const el = ref.current;
        if (!el) return;
        const check = () => setCut(el.scrollHeight > el.clientHeight + 1);
        check();
        const ro = new ResizeObserver(check);
        ro.observe(el);
        return () => ro.disconnect();
    }, []);
    return (
        <>
            <p ref={ref} className={`mt-1.5 text-[13.5px] leading-relaxed text-[var(--h-soft)] ${open ? "" : "line-clamp-3"}`}>{text}</p>
            {(cut || open) && (
                <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpen((o) => !o)}
                    className="h-tap mt-1 text-[13px] font-medium text-[var(--h-accent)] hover:underline underline-offset-4"
                >
                    {open ? "Less" : "Read more"}
                </button>
            )}
        </>
    );
}

// Desktop: a column per year (newest first) with compact cards; long descriptions fold to three lines.
function UniByYear() {
    const years = [...new Set(academic_projects.map((p) => p.year))].sort((a, b) => Number(b) - Number(a));
    return (
        <div>
            <h3 className="text-[1.125rem] font-semibold">From university</h3>
            <p className="mt-1 text-[15px] text-[var(--h-muted)]">Thesis, course and team projects without a live demo, by year.</p>
            <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 md:gap-4 [&>section]:min-w-0">
                {years.map((y) => (
                    <section key={y} aria-label={y}>
                        <p className="flex items-center gap-3 mb-3">
                            <span className="tnum text-[28px] leading-none font-semibold tracking-[-0.04em]">{y}</span>
                            <span aria-hidden className="flex-1 h-px bg-[var(--h-line-strong)]" />
                        </p>
                        <ul className="space-y-3">
                            {academic_projects.filter((p) => p.year === y).map((p) => (
                                <li key={p.title} className="h-card rounded-[var(--h-r-card)] p-4">
                                    <DegreeBadge p={p} />
                                    <p className="mt-3 text-[15px] font-semibold leading-snug">{p.title}</p>
                                    <p className="mt-0.5 text-[12.5px] leading-snug text-[var(--h-muted)]">{detail(p)}</p>
                                    <ClampText text={p.desc} />
                                    <div className="mt-3"><Chips items={p.stack} /></div>
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </div>
        </div>
    );
}

// Course, thesis and team projects without a live demo.
export function AcademicList() {
    return useDesktop() ? <UniByYear /> : <UniRows />;
}
