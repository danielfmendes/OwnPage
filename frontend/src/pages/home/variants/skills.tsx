// TEMP (variant lab): skills variants B–D. A is the round-3 bento (Skills).
import { languages, skill_tiles } from "@/config/personal.tsx";

const LEVEL_DOTS: Record<string, number> = { "A2–B1": 2, B1: 3, B2: 4, C1: 5, Native: 6 };
const CEFR = ["A1", "A2", "B1", "B2", "C1", "C2"];
const CEFR_FILL: Record<string, number> = { "A2–B1": 2.5, B1: 3, B2: 4, C1: 5, Native: 6 };
const CODES: Record<string, string> = { German: "DE", English: "EN", French: "FR", Spanish: "ES", Portuguese: "PT" };
const DAILY = new Set(["SQL", "Python", "Tableau"]);

function TileIcon({ i }: { i: number }) {
    const Icon = skill_tiles[i].icon;
    return (
        <span aria-hidden className="grid place-items-center size-8 rounded-[var(--h-r-control)] bg-[var(--h-accent-subtle)] text-[var(--h-accent)]">
            <Icon className="size-4" />
        </span>
    );
}

// B: round 2 restored. Category cards, then one full-width languages row with CEFR dots.
export function SkillsClassic() {
    return (
        <div className="grid gap-4 md:grid-cols-3">
            {skill_tiles.map((t, i) => (
                <section key={t.label} className="h-card rounded-[var(--h-r-card)] p-5 md:p-6">
                    <h3 className="flex items-center gap-2.5 text-[15px] font-semibold"><TileIcon i={i} />{t.label}</h3>
                    <ul className="mt-4 flex flex-wrap gap-2">
                        {t.groups.flatMap((g) => g.skills).map((s) => <li key={s} className="h-chip">{s}</li>)}
                    </ul>
                </section>
            ))}
            <section className="h-card rounded-[var(--h-r-card)] p-5 md:p-6 md:col-span-3">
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
        </div>
    );
}

// C: clusters on graph paper. Daily drivers are larger; languages as big two-letter codes.
export function SkillsClusters() {
    return (
        <div className="space-y-4">
            <div className="h-card relative isolate overflow-hidden rounded-[var(--h-r-panel)] p-6 md:p-10">
                <div aria-hidden className="h-graph absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_20%,transparent_80%)]" />
                <div className="grid gap-10 lg:grid-cols-3 lg:gap-8">
                    {skill_tiles.map((t, i) => (
                        <section key={t.label}>
                            <h3 className="flex items-center gap-2.5 text-[15px] font-semibold"><TileIcon i={i} />{t.label}</h3>
                            <ul className="mt-5 flex flex-wrap items-center gap-2">
                                {t.groups.flatMap((g) => g.skills).map((s) => (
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
            <section aria-label="Languages" className="grid grid-cols-2 min-[560px]:grid-cols-3 lg:grid-cols-5 gap-3">
                {languages.map((l) => (
                    <div key={l.name} className="h-card rounded-[var(--h-r-card)] p-4 md:p-5">
                        <p className="flex items-start justify-between">
                            <span className="text-[34px] leading-none font-semibold tracking-[-0.04em]">{CODES[l.name]}</span>
                            <span className={`inline-flex items-center h-6 px-2 rounded-full text-[12px] font-medium ${l.level === "Native" ? "bg-[var(--h-accent)] text-[var(--h-on-accent)]" : "bg-[var(--h-inset)] text-[var(--h-soft)]"}`}>{l.level}</span>
                        </p>
                        <p className="mt-3 text-[14px] text-[var(--h-soft)]">{l.name}</p>
                    </div>
                ))}
            </section>
        </div>
    );
}

// D: periodic table. Every skill is an "element" coloured by family; languages on a CEFR scale.
const SYMBOLS: Record<string, string> = {
    SQL: "Sq", PostgreSQL: "Pg", Excel: "Xl", Python: "Py", pandas: "Pd", R: "R", Tableau: "Tb", "Power BI": "Pb",
    "scikit-learn": "Sk", XGBoost: "Xg", Forecasting: "Fc", "A/B Testing": "Ab", "Causal Inference": "Ci", "Time Series": "Ts",
    TypeScript: "Ts", React: "Re", Vue: "Vu", "Tailwind CSS": "Tw", Go: "Go", Java: "Jv", Docker: "Dk",
    "GitHub Actions": "Gh", "Cloudflare Workers": "Cf", D1: "D1",
};
const FAMILY = ["var(--h-accent)", "oklch(0.62 0.15 300)", "var(--h-positive)"];

const ELEMENTS = skill_tiles.flatMap((t, fi) => t.groups.flatMap((g) => g.skills).map((s) => ({ s, fi, tile: t.label })));

export function SkillsPeriodic() {
    return (
        <div className="space-y-4">
            <div className="h-card rounded-[var(--h-r-panel)] p-5 md:p-8">
                <ul className="flex flex-wrap gap-x-5 gap-y-2 mb-6 text-[13px]">
                    {skill_tiles.map((t, i) => (
                        <li key={t.label} className="inline-flex items-center gap-2">
                            <span aria-hidden className="size-2.5 rounded-[3px]" style={{ background: FAMILY[i] }} />{t.label}
                        </li>
                    ))}
                </ul>
                <ul className="grid grid-cols-[repeat(auto-fill,minmax(84px,1fr))] gap-2">
                    {ELEMENTS.map(({ s, fi, tile }, i) => (
                            <li
                                key={`${tile}-${s}`}
                                className="group relative aspect-square rounded-[12px] p-2 flex flex-col justify-between border transition-transform duration-[var(--h-dur)] hover:-translate-y-0.5"
                                style={{ borderColor: `color-mix(in srgb, ${FAMILY[fi]} 35%, transparent)`, background: `color-mix(in srgb, ${FAMILY[fi]} 9%, var(--h-surface))` }}
                            >
                                <span className="v-mono tnum text-[10px] text-[var(--h-muted)]">{i + 1}</span>
                                <span className="text-[24px] leading-none font-semibold tracking-[-0.03em]" style={{ color: FAMILY[fi] }} aria-hidden>{SYMBOLS[s] ?? s.slice(0, 2)}</span>
                                <span className="text-[11px] leading-tight text-[var(--h-soft)] truncate">{s}</span>
                            </li>
                    ))}
                </ul>
            </div>
            <section className="h-card rounded-[var(--h-r-panel)] p-5 md:p-8">
                <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-[15px] font-semibold">Languages</h3>
                    <span className="text-[12px] text-[var(--h-muted)]">CEFR scale</span>
                </div>
                <div className="mt-4 hidden sm:grid grid-cols-[120px_repeat(6,1fr)] gap-1 text-[11px] text-[var(--h-muted)] v-mono">
                    <span />{CEFR.map((c) => <span key={c} className="text-center">{c}</span>)}
                </div>
                <ul className="mt-2 space-y-2">
                    {languages.map((l) => {
                        const fill = CEFR_FILL[l.level] ?? 3;
                        return (
                            <li key={l.name} className="grid grid-cols-[96px_repeat(6,1fr)] sm:grid-cols-[120px_repeat(6,1fr)] gap-1 items-center">
                                <span className="text-[14px]">{l.name} <span className="sm:hidden text-[12px] text-[var(--h-muted)]">{l.level}</span></span>
                                {CEFR.map((c, i) => {
                                    const part = Math.max(0, Math.min(1, fill - i));
                                    return (
                                        <span key={c} aria-hidden className="h-3 rounded-[3px] bg-[var(--h-inset)] overflow-hidden">
                                            <span className="block h-full bg-[var(--h-accent)]" style={{ width: `${part * 100}%` }} />
                                        </span>
                                    );
                                })}
                                <span className="sr-only">{l.level}</span>
                            </li>
                        );
                    })}
                </ul>
                <p className="mt-3 text-[12px] text-[var(--h-muted)]">German is my native language. Portuguese is between A2 and B1.</p>
            </section>
        </div>
    );
}
