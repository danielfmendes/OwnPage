import { academic_projects } from "@/config/personal.tsx";

// Course, thesis and team projects that have no live demo: a compact list, not more cards.
export function AcademicList() {
    return (
        <div>
            <h3 className="text-[1.125rem] font-semibold">From university</h3>
            <p className="mt-1 text-[15px] text-[var(--h-muted)]">Thesis, course and team projects without a live demo.</p>
            <ul className="mt-6 space-y-8">
                {academic_projects.map((p) => (
                    <li key={p.title} className="grid gap-x-6 gap-y-1 md:grid-cols-[4rem_minmax(0,1fr)]">
                        <span className="tnum text-[13px] leading-6 text-[var(--h-muted)]">{p.year}</span>
                        <div className="min-w-0">
                            <h4 className="text-[16px] leading-6 font-semibold">
                                {p.title}
                                <span className="font-normal text-[var(--h-muted)]">, {p.context}</span>
                            </h4>
                            <p className="mt-1 max-w-[70ch] text-[15px] leading-relaxed text-[var(--h-soft)]">{p.desc}</p>
                            <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Stack">
                                {p.stack.map((s) => (
                                    <li key={s} className="h-chip">{s}</li>
                                ))}
                            </ul>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
