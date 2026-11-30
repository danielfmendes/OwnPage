import { languages, skill_categories } from "@/config/personal.tsx";

// CEFR-ish scale for the dots: A2–B1 → 2, B1 → 3, B2 → 4, C1 → 5, native → 6.
const LEVEL_DOTS: Record<string, number> = { "A2–B1": 2, B1: 3, B2: 4, C1: 5, Native: 6 };

export function Skills() {
    return (
        <div className="grid gap-4 md:grid-cols-2">
            {skill_categories.map((cat) => (
                <section key={cat.label} className="h-card rounded-[var(--h-r-card)] p-5 md:p-6">
                    <h3 className="flex items-center gap-2.5 text-[15px] font-semibold">
                        <span
                            aria-hidden
                            className="grid place-items-center size-8 rounded-[var(--h-r-control)] bg-[var(--h-accent-subtle)] text-[var(--h-accent)] [&>svg]:size-4"
                        >
                            {cat.icon}
                        </span>
                        {cat.label}
                    </h3>
                    <ul className="mt-4 flex flex-wrap gap-2">
                        {cat.skills.map((s) => (
                            <li key={s} className="h-chip">{s}</li>
                        ))}
                    </ul>
                </section>
            ))}

            <section className="h-card rounded-[var(--h-r-card)] p-5 md:p-6 md:col-span-2">
                <h3 className="text-[15px] font-semibold">Languages</h3>
                <ul className="mt-4 grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-3">
                    {languages.map((l) => {
                        const filled = LEVEL_DOTS[l.level] ?? 3;
                        return (
                            <li key={l.name} className="flex items-center justify-between lg:flex-col lg:items-start gap-2">
                                <span className="text-[15px]">
                                    {l.name} <span className="text-[13px] text-[var(--h-muted)]">{l.level}</span>
                                </span>
                                <span aria-hidden className="flex gap-1">
                                    {Array.from({ length: 6 }, (_, i) => (
                                        <span
                                            key={i}
                                            className={`h-1.5 w-4 rounded-full ${i < filled ? "bg-[var(--h-accent)]" : "bg-[var(--h-line-strong)]"}`}
                                        />
                                    ))}
                                </span>
                            </li>
                        );
                    })}
                </ul>
            </section>
        </div>
    );
}
