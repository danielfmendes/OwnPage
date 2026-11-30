import { languages, skill_tiles } from "@/config/personal.tsx";

const DAILY = new Set(["SQL", "Python", "TypeScript", "Docker"]);
const allSkills = (i: number) => skill_tiles[i].groups.flatMap((g) => g.skills);

function TileIcon({ i }: { i: number }) {
    const Icon = skill_tiles[i].icon;
    return (
        <span aria-hidden className="grid place-items-center size-8 rounded-[var(--h-r-control)] bg-[var(--h-accent-subtle)] text-[var(--h-accent)]">
            <Icon className="size-4" />
        </span>
    );
}

// Languages: name, level and six dots (A2/B1 -> 2 ... native -> 6).
const LEVEL_DOTS: Record<string, number> = { "A2/B1": 2, B1: 3, B2: 4, C1: 5, Native: 6 };
function LanguagesDots() {
    return (
        <section className="h-card rounded-[var(--h-r-card)] p-5 md:p-6">
            <h3 className="text-[15px] font-semibold">Languages</h3>
            <ul className="mt-4 grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-3">
                {languages.map((l) => {
                    const filled = LEVEL_DOTS[l.level] ?? 3;
                    return (
                        <li key={l.name} className="flex items-center justify-between lg:flex-col lg:items-start gap-2">
                            <span className="text-[15px]">{l.name} <span className="text-[13px] text-[var(--h-muted)]">{l.level}</span></span>
                            <span aria-hidden className="flex gap-1">
                                {Array.from({ length: 6 }, (_, i) => (
                                    <span key={i} className={`h-1.5 w-4 rounded-full ${i < filled ? "bg-[var(--h-accent)]" : "bg-[var(--h-line-strong)]"}`} />
                                ))}
                            </span>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}

// Skills as clusters per area (daily drivers in bold), then the languages with level dots.
export function Skills() {
    return (
        <div className="space-y-4">
            <div className="h-card rounded-[var(--h-r-panel)] p-6 md:p-10">
                <div className="grid gap-10 lg:grid-cols-3 lg:gap-8">
                    {skill_tiles.map((t, i) => (
                        <section key={t.label}>
                            <h3 className="flex items-center gap-2.5 text-[15px] font-semibold"><TileIcon i={i} />{t.label}</h3>
                            <ul className="mt-5 flex flex-wrap items-center gap-2">
                                {allSkills(i).map((s) => (
                                    <li
                                        key={s}
                                        className={DAILY.has(s)
                                            ? "inline-flex items-center h-10 px-4 rounded-full bg-[var(--h-fg)] text-[var(--h-canvas)] text-[16px] font-semibold"
                                            : "inline-flex items-center h-8 px-3 rounded-full bg-[var(--h-surface)] border border-[var(--h-line-strong)] text-[13px] text-[var(--h-soft)]"}
                                    >
                                        {s}
                                    </li>
                                ))}
                            </ul>
                        </section>
                    ))}
                </div>
                <p className="mt-8 text-[13px] text-[var(--h-muted)] flex items-center gap-2">
                    <span aria-hidden className="inline-block size-3 rounded-full bg-[var(--h-fg)]" /> Daily drivers
                </p>
            </div>
            <LanguagesDots />
        </div>
    );
}
