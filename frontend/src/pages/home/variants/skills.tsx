// TEMP (variant lab): skills variants B–D. A is the round-3 bento (Skills).
import { useState } from "react";
import { languages, skill_tiles } from "@/config/personal.tsx";

const DAILY = new Set(["SQL", "Python", "TypeScript"]);
const allSkills = (i: number) => skill_tiles[i].groups.flatMap((g) => g.skills);

function TileIcon({ i }: { i: number }) {
    const Icon = skill_tiles[i].icon;
    return (
        <span aria-hidden className="grid place-items-center size-8 rounded-[var(--h-r-control)] bg-[var(--h-accent-subtle)] text-[var(--h-accent)]">
            <Icon className="size-4" />
        </span>
    );
}

// Round-2 languages row: name, level and six dots.
const LEVEL_DOTS: Record<string, number> = { "A2–B1": 2, B1: 3, B2: 4, C1: 5, Native: 6 };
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

// B: clusters on graph paper (daily drivers SQL, Python, TypeScript), then the round-2 languages row.
export function SkillsClustersDots() {
    return (
        <div className="space-y-4">
            <div className="h-card relative isolate overflow-hidden rounded-[var(--h-r-panel)] p-6 md:p-10">
                <div aria-hidden className="h-graph absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_20%,transparent_80%)]" />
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

// C: tiers by how often I use each tool, in big type; languages marked on one shared CEFR ruler.
// The tier split is a first guess and only lives here.
const TIERS: [string, string, string[]][] = [
    ["Daily", "What I reach for first", ["SQL", "Python", "TypeScript"]],
    ["Regular", "Used in most projects", ["PostgreSQL", "pandas", "Excel", "Tableau", "React", "scikit-learn", "XGBoost", "Docker", "GitHub Actions"]],
    ["Familiar", "Used in a course or a project", ["R", "Power BI", "Go", "Java", "Vue", "Tailwind CSS", "Cloudflare Workers", "D1"]],
];
const RULER = ["A1", "A2", "B1", "B2", "C1", "C2", "Native"];
const RULER_POS: Record<string, number> = { "A2–B1": 1.5, B1: 2, B2: 3, C1: 4, Native: 6 };

export function SkillsTiers() {
    return (
        <div className="space-y-4">
            <div className="grid gap-3 md:grid-cols-3">
                {TIERS.map(([tier, sub, items], ti) => (
                    <section key={tier} className={`rounded-[var(--h-r-panel)] p-6 ${ti === 0 ? "bg-[var(--h-fg)] text-[var(--h-canvas)]" : "h-card"}`}>
                        <p className="flex items-baseline justify-between gap-3">
                            <span className="text-[13px] font-semibold">{tier}</span>
                            <span className={`text-[12px] ${ti === 0 ? "opacity-60" : "text-[var(--h-muted)]"}`}>{sub}</span>
                        </p>
                        <ul className={`mt-5 ${ti === 0 ? "space-y-1" : "flex flex-wrap gap-x-3 gap-y-1"}`}>
                            {items.map((s) => (
                                <li key={s} className={ti === 0
                                    ? "text-[clamp(2rem,4vw,2.75rem)] leading-[1.05] font-semibold tracking-[-0.04em]"
                                    : ti === 1 ? "text-[17px] font-semibold tracking-[-0.01em]" : "text-[15px] text-[var(--h-soft)]"}
                                >
                                    {s}
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </div>
            <section className="h-card rounded-[var(--h-r-panel)] p-6 md:p-8">
                <h3 className="text-[15px] font-semibold">Languages</h3>
                <div className="mt-6 overflow-x-auto [scrollbar-width:none]">
                    <div className="relative min-w-[520px] h-[164px] mx-14">
                        {/* axis */}
                        <div aria-hidden className="absolute left-0 right-0 top-1/2 h-px bg-[var(--h-line-strong)]" />
                        {RULER.map((r, i) => (
                            <span key={r} aria-hidden style={{ left: `${(i / (RULER.length - 1)) * 100}%` }} className="absolute inset-y-0 -translate-x-1/2 flex flex-col items-center">
                                {/* Tick on the axis, label on the bottom edge so the markers never cross it */}
                                <span className="absolute top-1/2 -translate-y-1 h-2 w-px bg-[var(--h-line-strong)]" />
                                <span className="absolute bottom-0 v-mono text-[10.5px] text-[var(--h-muted)]">{r}</span>
                            </span>
                        ))}
                        {languages.map((l, i) => {
                            const x = ((RULER_POS[l.level] ?? 2) / (RULER.length - 1)) * 100;
                            const up = i % 2 === 0;
                            const chip = (
                                <span className="inline-flex items-center h-7 px-2.5 rounded-full bg-[var(--h-surface)] border border-[var(--h-line)] shadow-[var(--h-shadow-rest)] text-[13px] font-medium whitespace-nowrap">
                                    {l.name}<span className="ml-1 text-[var(--h-muted)] font-normal">{l.level}</span>
                                </span>
                            );
                            const dot = <span aria-hidden className="size-3 rounded-full bg-[var(--h-accent)] ring-4 ring-[var(--h-surface)]" />;
                            // Alternate above and below the axis so neighbours never collide.
                            return (
                                <span key={l.name} className="absolute -translate-x-1/2 flex flex-col items-center" style={{ left: `${x}%`, top: up ? 14 : "calc(50% - 6px)" }}>
                                    {up ? <>{chip}<span aria-hidden className="w-px h-[34px] bg-[var(--h-accent)]" />{dot}</> : <>{dot}<span aria-hidden className="w-px h-[20px] bg-[var(--h-accent)]" />{chip}</>}
                                </span>
                            );
                        })}
                    </div>
                </div>
            </section>
        </div>
    );
}

// D: one category at a time behind tabs, as a large type list; languages as ring gauges.
export function SkillsTabs() {
    const [tab, setTab] = useState(0);
    const r = 26, c = 2 * Math.PI * r;
    return (
        <div className="space-y-4">
            <div className="h-card rounded-[var(--h-r-panel)] overflow-hidden">
                <div role="tablist" aria-label="Skill categories" className="flex overflow-x-auto h-subnav border-b border-[var(--h-line)]">
                    {skill_tiles.map((t, i) => {
                        const Icon = t.icon;
                        return (
                            <button
                                key={t.label}
                                type="button"
                                role="tab"
                                aria-selected={tab === i}
                                onClick={() => setTab(i)}
                                className={`relative shrink-0 inline-flex items-center gap-2 h-14 px-5 md:px-6 text-[14px] font-medium transition-colors ${tab === i ? "text-[var(--h-fg)]" : "text-[var(--h-muted)] hover:text-[var(--h-fg)]"}`}
                            >
                                <Icon className="size-4" aria-hidden />{t.label}
                                <span aria-hidden className={`absolute left-4 right-4 bottom-0 h-0.5 rounded-full bg-[var(--h-accent)] transition-transform ${tab === i ? "scale-x-100" : "scale-x-0"}`} />
                            </button>
                        );
                    })}
                </div>
                <div key={tab} role="tabpanel" className="v-rise p-6 md:p-10 grid gap-8 md:grid-cols-[repeat(auto-fit,minmax(180px,1fr))]">
                    {skill_tiles[tab].groups.map((g, gi) => (
                        <div key={g.label ?? gi}>
                            {g.label && <p className="mb-3 text-[12px] font-medium text-[var(--h-muted)]">{g.label}</p>}
                            <ul className="space-y-1">
                                {g.skills.map((s) => (
                                    <li key={s} className="flex items-center gap-2 text-[clamp(1.25rem,2.4vw,1.625rem)] leading-tight font-semibold tracking-[-0.03em]">
                                        {s}
                                        {DAILY.has(s) && <span className="inline-flex items-center h-5 px-1.5 rounded-full bg-[var(--h-accent-subtle)] text-[var(--h-accent)] text-[11px] font-medium tracking-normal">daily</span>}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
            <section aria-label="Languages" className="h-card rounded-[var(--h-r-panel)] p-5 md:p-6">
                <h3 className="text-[15px] font-semibold">Languages</h3>
                <ul className="mt-5 grid grid-cols-3 sm:grid-cols-5 gap-y-6">
                    {languages.map((l) => (
                        <li key={l.name} className="flex flex-col items-center text-center">
                            <span className="relative grid place-items-center size-16">
                                <svg viewBox="0 0 64 64" className="absolute inset-0 -rotate-90" aria-hidden>
                                    <circle cx="32" cy="32" r={r} fill="none" stroke="var(--h-inset)" strokeWidth="5" />
                                    <circle cx="32" cy="32" r={r} fill="none" stroke="var(--h-accent)" strokeWidth="5" strokeLinecap="round" strokeDasharray={`${c * l.share} ${c}`} />
                                </svg>
                                <span className="text-[12px] font-semibold">{l.level === "Native" ? "N" : l.level.replace("–", "/")}</span>
                            </span>
                            <span className="mt-2 text-[14px]">{l.name}</span>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}
