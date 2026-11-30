import { ChevronDown } from "lucide-react";
import { academic_projects } from "@/config/personal.tsx";

const count = (prefix: string) => academic_projects.filter((p) => p.context.startsWith(prefix)).length;

// Course, thesis and team projects without a live demo: one panel of rows that open on demand.
export function AcademicList() {
    return (
        <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">
            <div>
                <h3 className="text-[1.125rem] font-semibold">From university</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--h-muted)] max-w-[40ch]">
                    Thesis, course and team projects without a live demo. Open a row for the details.
                </p>
                <dl className="mt-5 flex gap-6">
                    {[["MSc", count("MSc")], ["BSc", count("BSc")]].map(([label, n]) => (
                        <div key={label} className="flex flex-col-reverse">
                            <dt className="text-[13px] text-[var(--h-muted)]">{label} projects</dt>
                            <dd className="tnum text-[24px] leading-tight font-semibold tracking-[-0.02em]">{n}</dd>
                        </div>
                    ))}
                </dl>
            </div>

            <ul className="h-card rounded-[var(--h-r-card)] divide-y divide-[var(--h-line)] overflow-hidden">
                {academic_projects.map((p, i) => (
                    <li key={p.title}>
                        <details className="group" open={i === 0}>
                            <summary className="h-summary flex items-center gap-3 md:gap-4 px-4 md:px-5 py-3.5 cursor-pointer select-none list-none hover:bg-[var(--h-inset)] transition-colors duration-[var(--h-dur)]">
                                <span className="tnum shrink-0 inline-flex items-center h-6 px-2 rounded-full bg-[var(--h-inset)] text-[12px] text-[var(--h-soft)] group-hover:bg-[var(--h-surface)]">
                                    {p.year}
                                </span>
                                <span className="min-w-0 flex-1">
                                    <span className="block text-[15px] font-semibold leading-snug">{p.title}</span>
                                    <span className="block text-[13px] text-[var(--h-muted)] md:truncate">{p.context}</span>
                                </span>
                                <span className="hidden md:flex gap-1.5 shrink-0">
                                    {p.stack.slice(0, 3).map((s) => (
                                        <span key={s} className="h-chip-outline">{s}</span>
                                    ))}
                                </span>
                                <ChevronDown
                                    aria-hidden
                                    className="size-4 shrink-0 text-[var(--h-muted)] transition-transform duration-[var(--h-dur)] ease-[var(--h-ease)] group-open:rotate-180"
                                />
                            </summary>
                            <div className="px-4 md:px-5 pb-4 md:pl-[5.25rem]">
                                <p className="max-w-[68ch] text-[14.5px] leading-relaxed text-[var(--h-soft)]">{p.desc}</p>
                                <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Stack">
                                    {p.stack.map((s) => (
                                        <li key={s} className="h-chip-outline">{s}</li>
                                    ))}
                                </ul>
                            </div>
                        </details>
                    </li>
                ))}
            </ul>
        </div>
    );
}
