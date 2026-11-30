import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { academic_projects, type AcademicProject } from "@/config/personal.tsx";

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

// Compact card in a year column: badge, title, context, and two lines of text. "More" opens the full description and the stack.
function YearCard({ p }: { p: AcademicProject }) {
    const [open, setOpen] = useState(false);
    return (
        <li className="h-card rounded-[var(--h-r-card)] p-3.5 max-[479px]:p-3 max-[479px]:w-[74%] max-[479px]:shrink-0 max-[479px]:snap-start">
            <DegreeBadge p={p} />
            <p className="mt-2 text-[15px] font-semibold leading-snug">{p.title}</p>
            <p className="mt-0.5 text-[12px] leading-snug text-[var(--h-muted)] max-[479px]:truncate">{detail(p)}</p>
            <p className={`mt-1 text-[13.5px] leading-relaxed text-[var(--h-soft)] ${open ? "" : "line-clamp-2 max-[479px]:line-clamp-1"}`}>{p.desc}</p>
            {open && <div className="mt-2.5"><Chips items={p.stack} /></div>}
            <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpen((o) => !o)}
                className="h-tap mt-1 inline-flex items-center gap-1 text-[13px] font-medium text-[var(--h-accent)] hover:underline underline-offset-4"
            >
                {open ? "Less" : "More"}
                <ChevronDown className={`size-3.5 transition-transform duration-[var(--h-dur)] ${open ? "rotate-180" : ""}`} aria-hidden />
            </button>
        </li>
    );
}

// Course, thesis and team projects without a live demo: one column per year, newest first. Like
// the live demos, the carousel runs edge to edge, so the neighbouring years stay in view on both
// sides while its header and first column line up with the container.
export function AcademicList() {
    const years = [...new Set(academic_projects.map((p) => p.year))].sort((a, b) => Number(b) - Number(a));

    return (
        <div>
            <div className="h-container">
                <h3 className="text-[1.125rem] font-semibold">
                    From university <span className="tnum font-normal text-[var(--h-muted)]">{academic_projects.length}</span>
                </h3>
                <p className="mt-1 text-[15px] text-[var(--h-muted)]">Thesis, course and team projects without a live demo, by year.</p>
                {/* Phones only: the per-degree split, wraps if the counts grow. */}
                <dl className="max-[479px]:flex hidden flex-wrap gap-x-6 gap-y-2 mt-4">
                    {(["MSc", "BSc"] as const).map((d) => (
                        <div key={d} className="flex items-baseline gap-2">
                            <dd className="tnum shrink-0 text-[24px] leading-none font-semibold tracking-[-0.02em]">{academic_projects.filter((p) => degree(p) === d).length}</dd>
                            <dt className="text-[13px] text-[var(--h-muted)]">{d === "MSc" ? "Master's projects" : "Bachelor's projects"}</dt>
                        </div>
                    ))}
                </dl>
            </div>
            {/* Desktop: one carousel of year columns. Phones: each year is a row, its projects scroll sideways. */}
            <div role="group" aria-label="University projects by year" tabIndex={0} className="h-carousel mt-4 flex items-start gap-4 overflow-x-auto snap-x snap-mandatory pt-1 pb-3 max-[479px]:flex-col max-[479px]:gap-5 max-[479px]:overflow-visible max-[479px]:snap-none">
                {years.map((y) => (
                    <section key={y} aria-label={y} className="snap-start shrink-0 w-[88%] min-[480px]:w-[320px] lg:w-[338px] max-[479px]:w-full max-[479px]:snap-none">
                        <p className="flex items-center gap-3 mb-3 max-[479px]:mb-2">
                            <span className="tnum text-[22px] leading-none font-semibold tracking-[-0.03em]">{y}</span>
                            <span aria-hidden className="flex-1 h-px bg-[var(--h-line-strong)]" />
                        </p>
                        <ul className="space-y-2.5 min-w-0 max-[479px]:space-y-0 max-[479px]:flex max-[479px]:gap-2.5 max-[479px]:-mx-6 max-[479px]:px-6 max-[479px]:overflow-x-auto max-[479px]:snap-x max-[479px]:snap-mandatory max-[479px]:scroll-px-6 max-[479px]:pb-1 max-[479px]:[scrollbar-width:none]">
                            {academic_projects.filter((p) => p.year === y).map((p) => <YearCard key={p.title} p={p} />)}
                        </ul>
                    </section>
                ))}
            </div>
        </div>
    );
}
