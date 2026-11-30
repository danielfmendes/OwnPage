import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { academic_projects, type AcademicProject } from "@/config/personal.tsx";
import { CarouselControls } from "./shared";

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
        <li className="h-card rounded-[var(--h-r-card)] p-3.5">
            <DegreeBadge p={p} />
            <p className="mt-2 text-[15px] font-semibold leading-snug">{p.title}</p>
            <p className="mt-0.5 text-[12px] leading-snug text-[var(--h-muted)]">{detail(p)}</p>
            <p className={`mt-1 text-[13.5px] leading-relaxed text-[var(--h-soft)] ${open ? "" : "line-clamp-2"}`}>{p.desc}</p>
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

// Course, thesis and team projects without a live demo: a carousel with one column per year,
// newest first. One year shows on phones, two on tablets and three on desktop.
export function AcademicList() {
    const years = [...new Set(academic_projects.map((p) => p.year))].sort((a, b) => Number(b) - Number(a));
    const track = useRef<HTMLDivElement>(null);
    const [first, setFirst] = useState(0);
    const [shown, setShown] = useState(1);
    const [atEnd, setAtEnd] = useState(false);

    // How far one column is, and which columns are in view
    const step = () => (track.current?.querySelector("section")?.clientWidth ?? 300) + 16;
    const update = useCallback(() => {
        const el = track.current;
        const column = el?.querySelector("section")?.clientWidth;
        if (!el || !column) return;
        setFirst(Math.round(el.scrollLeft / (column + 16)));
        setShown(Math.max(1, Math.round((el.clientWidth + 16) / (column + 16))));
        setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
    }, []);
    useEffect(() => {
        update();
        window.addEventListener("resize", update);
        return () => window.removeEventListener("resize", update);
    }, [update]);
    const go = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * step(), behavior: "smooth" });

    const visible = years.slice(first, first + shown);
    const label = visible.length > 1 ? `${visible[visible.length - 1]} to ${visible[0]}` : visible[0];

    return (
        <div>
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
                <h3 className="text-[1.125rem] font-semibold">
                    From university <span className="tnum font-normal text-[var(--h-muted)]">{academic_projects.length}</span>
                </h3>
                <CarouselControls label={label} item="year" atStart={first === 0} atEnd={atEnd} go={go} />
            </div>
            <p className="mt-1 text-[15px] text-[var(--h-muted)]">Thesis, course and team projects without a live demo, by year.</p>
            <div ref={track} onScroll={update} className="h-years mt-4 flex items-start gap-4 overflow-x-auto snap-x snap-mandatory">
                {years.map((y) => (
                    <section key={y} aria-label={y} className="snap-start shrink-0 w-[88%] sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]">
                        <p className="flex items-center gap-3 mb-3">
                            <span className="tnum text-[22px] leading-none font-semibold tracking-[-0.03em]">{y}</span>
                            <span aria-hidden className="flex-1 h-px bg-[var(--h-line-strong)]" />
                        </p>
                        <ul className="space-y-2.5">
                            {academic_projects.filter((p) => p.year === y).map((p) => <YearCard key={p.title} p={p} />)}
                        </ul>
                    </section>
                ))}
            </div>
        </div>
    );
}
