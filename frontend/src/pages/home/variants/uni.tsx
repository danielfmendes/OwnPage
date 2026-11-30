// TEMP (variant lab): "From university" variants B–D. A is AcademicList.
import { academic_projects, type AcademicProject } from "@/config/personal.tsx";

const degree = (p: AcademicProject) => (p.context.startsWith("MSc") ? "MSc" : "BSc");
const detail = (p: AcademicProject) => p.context.replace(/^(MSc|BSc)( team project| thesis| software engineering project)?,?\s*/, "");

function Intro() {
    return (
        <div className="mb-5">
            <h3 className="text-[1.125rem] font-semibold">From university</h3>
            <p className="mt-1 text-[15px] text-[var(--h-muted)]">Thesis, course and team projects without a live demo.</p>
        </div>
    );
}

// B: a plain table. Year, project and stack; the description sits under the title.
export function UniTable() {
    return (
        <div className="h-container">
            <Intro />
            <div className="h-card rounded-[var(--h-r-card)] overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead className="hidden md:table-header-group">
                        <tr className="text-[12px] text-[var(--h-muted)] border-b border-[var(--h-line)] bg-[var(--h-inset)]">
                            <th className="font-medium px-5 py-2.5 w-20">Year</th>
                            <th className="font-medium px-3 py-2.5">Project</th>
                            <th className="font-medium px-3 py-2.5 w-44">Degree</th>
                            <th className="font-medium px-5 py-2.5 w-[200px]">Stack</th>
                        </tr>
                    </thead>
                    <tbody>
                        {academic_projects.map((p) => (
                            <tr key={p.title} className="block md:table-row border-b last:border-b-0 border-[var(--h-line)] align-top hover:bg-[var(--h-inset)] transition-colors px-5 py-4 md:p-0">
                                <td className="v-mono tnum inline md:table-cell text-[13px] text-[var(--h-muted)] md:px-5 md:py-4">{p.year}</td>
                                <td className="block md:table-cell md:px-3 md:py-4">
                                    <p className="text-[15px] font-semibold leading-snug">{p.title}</p>
                                    <p className="mt-1 text-[14px] leading-relaxed text-[var(--h-soft)] max-w-[70ch]">{p.desc}</p>
                                </td>
                                <td className="hidden md:table-cell px-3 py-4">
                                    <span className="text-[13px] font-medium">{degree(p)}</span>
                                    <span className="block text-[12px] text-[var(--h-muted)] leading-snug mt-0.5">{detail(p)}</span>
                                </td>
                                <td className="block md:table-cell mt-2 md:mt-0 md:px-5 md:py-4">
                                    <ul className="flex flex-wrap gap-1.5">{p.stack.map((s) => <li key={s} className="h-chip-outline">{s}</li>)}</ul>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

// C: cards with a degree badge; MSc in accent, BSc neutral.
export function UniCards() {
    return (
        <div className="h-container">
            <Intro />
            <ul className="grid gap-3 md:gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {academic_projects.map((p, i) => {
                    const msc = degree(p) === "MSc";
                    return (
                        <li key={p.title} className={`h-card rounded-[var(--h-r-card)] p-5 flex flex-col ${i === 0 ? "lg:row-span-2 lg:bg-[var(--h-accent-subtle)] lg:border-transparent" : ""}`}>
                            <div className="flex items-center justify-between gap-3">
                                <span className={`inline-flex items-center h-6 px-2 rounded-full text-[12px] font-semibold ${msc ? "bg-[var(--h-accent)] text-[var(--h-on-accent)]" : "bg-[var(--h-inset)] text-[var(--h-soft)]"}`}>
                                    {degree(p)}
                                </span>
                                <span className="v-mono tnum text-[12px] text-[var(--h-muted)]">{p.year}</span>
                            </div>
                            <h4 className={`mt-4 font-semibold leading-snug tracking-[-0.01em] ${i === 0 ? "text-[20px] lg:text-[24px]" : "text-[16px]"}`}>{p.title}</h4>
                            <p className="mt-1 text-[13px] text-[var(--h-muted)]">{detail(p)}</p>
                            <p className={`mt-3 text-[14px] leading-relaxed text-[var(--h-soft)] ${i === 0 ? "" : "line-clamp-4"}`} title={p.desc}>{p.desc}</p>
                            <ul className="mt-auto pt-4 flex flex-wrap gap-1.5">{p.stack.map((s) => <li key={s} className="h-chip-outline">{s}</li>)}</ul>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

// D: two columns, MSc and BSc, every description open. No expanders.
export function UniColumns() {
    const cols = (["MSc", "BSc"] as const).map((d) => ({ d, items: academic_projects.filter((p) => degree(p) === d) }));
    return (
        <div className="h-container">
            <Intro />
            <div className="grid gap-10 md:grid-cols-2 md:gap-12">
                {cols.map(({ d, items }) => (
                    <section key={d} aria-label={`${d} projects`}>
                        <p className="flex items-baseline justify-between border-b-2 border-[var(--h-fg)] pb-2">
                            <span className="text-[15px] font-semibold">{d === "MSc" ? "Master's, Católica" : "Bachelor's, HAW Hamburg"}</span>
                            <span className="v-mono tnum text-[12px] text-[var(--h-muted)]">{items.length} projects</span>
                        </p>
                        <ol className="divide-y divide-[var(--h-line)]">
                            {items.map((p) => (
                                <li key={p.title} className="py-4 grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-3">
                                    <span className="v-mono tnum text-[13px] text-[var(--h-muted)] pt-0.5">{p.year}</span>
                                    <div>
                                        <p className="text-[15px] font-semibold leading-snug">{p.title}</p>
                                        <p className="text-[13px] text-[var(--h-muted)]">{detail(p)}</p>
                                        <p className="mt-2 text-[14px] leading-relaxed text-[var(--h-soft)]">{p.desc}</p>
                                        <p className="mt-2 text-[12px] text-[var(--h-muted)]">{p.stack.join(", ")}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </section>
                ))}
            </div>
        </div>
    );
}
