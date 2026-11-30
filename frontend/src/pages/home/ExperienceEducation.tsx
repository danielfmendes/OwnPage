// Experience and education in one band: logo tabs with a detail panel on desktop,
// a compact timeline on phones.
import { useState } from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import { education, experience, type TimelineItem } from "@/config/personal.tsx";
import { formatPeriod, isCurrent } from "./period";
import { SectionHeader } from "./shared";
import { toYear, useDesktop } from "./utils";

type Kind = "work" | "edu";
type Entry = { item: TimelineItem; kind: Kind };

const edu: Entry[] = education.map((item) => ({ item, kind: "edu" }));
const work: Entry[] = experience.map((item) => ({ item, kind: "work" }));
const byEnd = (a: Entry, b: Entry) => toYear(formatPeriod(b.item.period).end) - toYear(formatPeriod(a.item.period).end);
const merged = [...edu, ...work].sort(byEnd);

// Short organisation names for tab labels (the config keeps the full names).
const SHORT: Record<string, [string, string]> = {
    "Master of Science in Business Analytics": ["Católica Lisbon", "MSc Business Analytics"],
    "Bachelor of Science in Business Informatics": ["HAW Hamburg", "BSc Business Informatics"],
    "German Abitur": ["Emil-von-Behring-Gymnasium", "Abitur"],
    "Software Development Intern": ["softAIs", "Software Development Intern"],
    "Working Student, Software Development & Data Science": ["Otto Group data.works", "Working Student, Dev & Data"],
};

const org = (i: TimelineItem) => i.company ?? i.institution ?? "";
const kindColor = (k: Kind) => (k === "work" ? "var(--h-accent)" : "var(--h-positive)");
const years = (period: string) => {
    const [a, b] = Object.values(formatPeriod(period)).map((d) => d.split("/")[1]);
    return a === b ? a : `${a} - ${b}`;
};

function Bullets({ items }: { items: string[] }) {
    return (
        <ul className="mt-3 max-w-[68ch] space-y-1.5 text-[15px] leading-relaxed text-[var(--h-soft)]">
            {items.map((d) => (
                <li key={d} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2 before:bg-[var(--h-muted)]">{d}</li>
            ))}
        </ul>
    );
}

function KindTag({ kind }: { kind: Kind }) {
    const Icon = kind === "work" ? Briefcase : GraduationCap;
    return (
        <span className="inline-flex items-center gap-1.5 text-[12px] font-medium" style={{ color: kindColor(kind) }}>
            <Icon className="size-3.5" aria-hidden /> {kind === "work" ? "Work" : "Education"}
        </span>
    );
}

// Wordmarks swap to a light-on-dark file in dark mode; colour marks keep one file.
function Logo({ item }: { item: TimelineItem }) {
    const base = `${item.logoHeight === "tall" ? "h-12" : "h-10"} w-auto max-w-[170px] object-contain object-left`;
    return (
        <div className="min-h-10 flex items-center">
            <img
                src={item.image}
                alt=""
                height={40}
                loading="lazy"
                className={`h-logo-light ${item.darkImage ? "has-dark" : ""} ${base}`}
            />
            {item.darkImage && (
                <img src={item.darkImage} alt="" height={40} loading="lazy" className={`h-logo-dark ${base}`} />
            )}
        </div>
    );
}

// ---------- Desktop: logo tabs with a detail panel ----------

const KIND_OF: Record<string, string> = {
    "Master of Science in Business Analytics": "Master's degree",
    "Bachelor of Science in Business Informatics": "Bachelor's degree",
    "German Abitur": "School",
    "Software Development Intern": "Internship",
    "Working Student, Software Development & Data Science": "Working student",
};
const PLACE: Record<string, string> = {
    "Master of Science in Business Analytics": "Lisbon",
    "Bachelor of Science in Business Informatics": "Hamburg",
    "German Abitur": "Großhansdorf",
    "Software Development Intern": "Hamburg / Remote",
    "Working Student, Software Development & Data Science": "Hamburg",
};
// Tools named in the bullets, shown as chips (only what the text itself mentions).
const TOOLS = ["SQL", "Python", "React", "Vue 3", "Vuetify 3", "TypeScript", "Cypress", "GitHub Actions", "Go", "Random Forest", "XGBoost", "MySQL", "PostgreSQL", "AWS", "GCP", "Azure"];
const toolsIn = (i: TimelineItem) => TOOLS.filter((t) => i.description.some((d) => d.includes(t)));
const gradeIn = (i: TimelineItem) => i.description.join(" ").match(/GPA (\d+\.\d+\/\d+)|grade (\d+\.\d+\/\d+|\d\.\d)\b/i)?.slice(1).find(Boolean);

function duration(period: string) {
    const { start, end } = formatPeriod(period);
    const [sm, sy] = start.split("/").map(Number);
    const [em, ey] = end.split("/").map(Number);
    const months = (ey - sy) * 12 + (em - sm) + 1;
    const y = Math.floor(months / 12), m = months % 12;
    return [y && `${y} ${y === 1 ? "year" : "years"}`, m && `${m} ${m === 1 ? "month" : "months"}`].filter(Boolean).join(", ");
}

function RichTabs() {
    const groups: [string, Entry[]][] = [["Education", edu], ["Work", work]];
    const [sel, setSel] = useState(edu[0].item.title);
    const cur = [...edu, ...work].find((e) => e.item.title === sel)!;
    const { start, end } = formatPeriod(cur.item.period);
    const current = isCurrent(end);
    const grade = gradeIn(cur.item);
    const tools = toolsIn(cur.item);
    const facts: [string, string][] = [
        ["Type", KIND_OF[cur.item.title] ?? (cur.kind === "work" ? "Work" : "Education")],
        ["Where", PLACE[cur.item.title] ?? ""],
        ["When", `${start} - ${end}`],
        ["Duration", duration(cur.item.period)],
        ...(grade ? [["Grade", grade] as [string, string]] : []),
    ];

    return (
        <>
            <div className="flex gap-8" role="tablist" aria-label="Experience and education">
                {/* A vertical rule sets the Work tabs apart from the Education tabs */}
                {groups.map(([label, entries], gi) => (
                    <div key={label} className={gi > 0 ? "pl-8 border-l border-[var(--h-line-strong)]" : ""}>
                        <p className="mb-2"><KindTag kind={label === "Work" ? "work" : "edu"} /></p>
                        <div className="flex gap-2">
                            {entries.map(({ item, kind }) => {
                                const on = item.title === sel;
                                return (
                                    <button
                                        key={item.title}
                                        type="button"
                                        role="tab"
                                        aria-selected={on}
                                        aria-label={`${SHORT[item.title]?.[0] ?? org(item)}, ${item.period}`}
                                        onClick={() => setSel(item.title)}
                                        className={`relative flex flex-col items-center justify-center gap-2 h-[96px] w-[160px] px-4 rounded-[var(--h-r-card)] border transition-colors [&_img]:max-h-9 [&_img]:max-w-full ${
                                            on ? "bg-[var(--h-surface)] border-[var(--h-line-strong)] shadow-[var(--h-shadow-raise)]" : "border-transparent hover:bg-[var(--h-surface)] opacity-75 hover:opacity-100"
                                        }`}
                                    >
                                        <Logo item={item} />
                                        <span className="tnum text-[11.5px] text-[var(--h-muted)]">{years(item.period)}</span>
                                        <span aria-hidden className={`absolute -bottom-px left-6 right-6 h-0.5 rounded-full transition-opacity ${on ? "opacity-100" : "opacity-0"}`} style={{ background: kindColor(kind) }} />
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
            <article id="education" key={sel} role="tabpanel" className="rise mt-6 h-card rounded-[var(--h-r-panel)] p-10 grid gap-10 grid-cols-[minmax(0,1fr)_240px] scroll-mt-[72px]">
                <div>
                    <KindTag kind={cur.kind} />
                    <h3 className="mt-2 text-[1.625rem] leading-snug font-semibold tracking-[-0.02em]">{cur.item.title}</h3>
                    <p className="mt-1 text-[15px] text-[var(--h-soft)]">{org(cur.item)}</p>
                    <Bullets items={cur.item.description} />
                    {tools.length > 0 && (
                        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tools mentioned">
                            {tools.map((t) => <li key={t} className="h-chip-outline">{t}</li>)}
                        </ul>
                    )}
                </div>
                <dl className="border-l border-[var(--h-line)] pl-8 space-y-4 content-start">
                    {facts.map(([k, v]) => (
                        <div key={k}>
                            <dt className="text-[12px] text-[var(--h-muted)]">{k}</dt>
                            <dd className={`mt-0.5 font-semibold ${k === "Grade" ? "tnum text-[22px] tracking-[-0.02em]" : "text-[15px]"}`}>{v}</dd>
                        </div>
                    ))}
                    {current && (
                        <span className="inline-flex items-center gap-1.5 h-6 px-2.5 rounded-full bg-[var(--h-positive-subtle)] text-[var(--h-positive)] text-[12px] font-medium">
                            <span aria-hidden className="size-1.5 rounded-full bg-current" />In progress
                        </span>
                    )}
                </dl>
            </article>
        </>
    );
}

// Phones: rail on the far left, years as a chip in the meta line, logo under the organisation.
function CompactTimeline() {
    const firstEdu = merged.findIndex((e) => e.kind === "edu");
    return (
        <ol className="border-l border-[var(--h-line-strong)] ml-[5px]">
            {merged.map(({ item, kind }, i) => {
                const { end } = formatPeriod(item.period);
                return (
                    <li key={item.title} id={i === firstEdu ? "education" : undefined} className="relative pl-5 pb-9 last:pb-0 scroll-mt-[72px]">
                        <span
                            aria-hidden
                            className="absolute -left-[6px] top-1 size-[11px] rounded-full border-2"
                            style={{ borderColor: kindColor(kind), background: isCurrent(end) ? kindColor(kind) : "var(--h-band)" }}
                        />
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                            <span className="tnum inline-flex items-center h-6 px-2 rounded-full bg-[var(--h-surface)] ring-1 ring-[var(--h-line)] text-[12px] font-medium">{years(item.period)}</span>
                            <KindTag kind={kind} />
                        </div>
                        <h3 className="mt-2.5 text-[17px] leading-snug font-semibold">{item.title}</h3>
                        <p className="mt-0.5 text-[14px] text-[var(--h-soft)]">{org(item)}</p>
                        <div className="mt-3 [&_img]:!h-8"><Logo item={item} /></div>
                        <Bullets items={item.description} />
                    </li>
                );
            })}
        </ol>
    );
}

export function ExperienceEducation() {
    const desktop = useDesktop();
    return (
        <div className="h-band">
            <section id="experience" className="h-container h-section">
                <SectionHeader title="Experience & education" sub={desktop ? "Pick a logo to see the details." : "Newest first."} />
                {desktop ? <RichTabs /> : <CompactTimeline />}
            </section>
        </div>
    );
}
