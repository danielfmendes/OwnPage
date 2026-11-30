// TEMP (variant lab): experience + education variants B–D. A is the two Timelines side by side.
import { useState, useSyncExternalStore } from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import { education, experience, type TimelineItem } from "@/config/personal.tsx";
import { Logo } from "../Timeline";
import { formatPeriod, isCurrent } from "../period";
import { SectionHeader } from "./shared";
import { toYear } from "./utils";

type Kind = "work" | "edu";
type Entry = { item: TimelineItem; kind: Kind };

const edu: Entry[] = education.map((item) => ({ item, kind: "edu" }));
const work: Entry[] = experience.map((item) => ({ item, kind: "work" }));
const byEnd = (a: Entry, b: Entry) => toYear(formatPeriod(b.item.period).end) - toYear(formatPeriod(a.item.period).end);
const merged = [...edu, ...work].sort(byEnd);

// Short labels for the chart rows (the config keeps the full names).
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
    return a === b ? a : `${a}–${b}`;
};

const desktopQuery = "(min-width: 1024px)";
function useDesktop() {
    return useSyncExternalStore(
        (cb) => {
            const m = window.matchMedia(desktopQuery);
            m.addEventListener("change", cb);
            return () => m.removeEventListener("change", cb);
        },
        () => window.matchMedia(desktopQuery).matches,
        () => true,
    );
}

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

// ---------- B: Gantt on desktop, compact timeline on phones ----------

function Gantt() {
    const [sel, setSel] = useState(edu[0].item.title);
    const from = 2020, to = 2027.5;
    const pos = (y: number) => ((Math.max(from, Math.min(to, y)) - from) / (to - from)) * 100;
    const ticks = Array.from({ length: Math.floor(to) - from + 1 }, (_, i) => from + i);
    const selected = [...edu, ...work].find((e) => e.item.title === sel)!;
    const { start, end } = formatPeriod(selected.item.period);

    const group = (label: string, entries: Entry[]) => (
        <div role="group" aria-label={label}>
            <p className="grid grid-cols-[240px_1fr] items-center h-8">
                <span className="text-[11.5px] font-medium text-[var(--h-muted)]">{label}</span>
            </p>
            <ul>
                {entries.map(({ item, kind }) => {
                    const p = formatPeriod(item.period);
                    const s = toYear(p.start), e = toYear(p.end) + 1 / 12;
                    const clipped = s < from;
                    const on = item.title === sel;
                    const [name, sub] = SHORT[item.title] ?? [org(item), item.title];
                    return (
                        <li key={item.title} className="grid grid-cols-[240px_1fr] items-center h-14">
                            <button type="button" onClick={() => setSel(item.title)} className="text-left pr-4 min-w-0">
                                <span className={`block text-[14px] leading-tight truncate ${on ? "font-semibold" : ""}`}>{name}</span>
                                <span className="block mt-0.5 text-[12px] text-[var(--h-muted)] truncate">{sub}</span>
                            </button>
                            <span className="relative h-full">
                                {ticks.map((y) => <span key={y} aria-hidden className="absolute top-0 bottom-0 w-px bg-[var(--h-line)]" style={{ left: `${pos(y)}%` }} />)}
                                <button
                                    type="button"
                                    onClick={() => setSel(item.title)}
                                    aria-pressed={on}
                                    aria-label={`${item.title}, ${item.period}`}
                                    className={`absolute top-1/2 -translate-y-1/2 h-6 rounded-full transition-[background-color,outline-color] ${clipped ? "rounded-l-none" : ""}`}
                                    style={{
                                        left: `${pos(s)}%`,
                                        width: `${pos(e) - pos(s)}%`,
                                        background: on ? kindColor(kind) : `color-mix(in srgb, ${kindColor(kind)} 30%, var(--h-surface))`,
                                        outline: `2px solid ${on ? kindColor(kind) : "transparent"}`,
                                        outlineOffset: 3,
                                        maskImage: clipped ? "linear-gradient(90deg,transparent,#000 28px)" : undefined,
                                    }}
                                />
                                {clipped && <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[11px] text-[var(--h-muted)] pointer-events-none">since {p.start.split("/")[1]}</span>}
                            </span>
                        </li>
                    );
                })}
            </ul>
        </div>
    );

    return (
        <>
            <div className="h-card rounded-[var(--h-r-card)] p-6">
                <div className="relative ml-[240px] h-6 text-[12px] text-[var(--h-muted)]">
                    {ticks.map((y) => <span key={y} className="tnum absolute -translate-x-1/2" style={{ left: `${pos(y)}%` }}>{y}</span>)}
                </div>
                {group("Education", edu)}
                <div className="my-2 border-t border-[var(--h-line)]" />
                {group("Work", work)}
            </div>
            <article id="education" key={sel} className="v-rise mt-4 h-card rounded-[var(--h-r-card)] p-8 grid gap-8 grid-cols-[200px_minmax(0,1fr)] scroll-mt-[72px]">
                <div>
                    <Logo item={selected.item} />
                    <p className="mt-4"><KindTag kind={selected.kind} /></p>
                    <p className="tnum mt-1 text-[13px] text-[var(--h-muted)]">{start}&nbsp;–&nbsp;{end}</p>
                </div>
                <div>
                    <h3 className="text-[19px] leading-snug font-semibold">{selected.item.title}</h3>
                    <p className="mt-0.5 text-[15px] text-[var(--h-soft)]">{org(selected.item)}</p>
                    <Bullets items={selected.item.description} />
                </div>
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
                    <li key={item.title} id={i === firstEdu ? "education" : undefined} className="relative pl-5 pb-9 last:pb-0 scroll-mt-[112px]">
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

export function TimelineResponsive() {
    const desktop = useDesktop();
    return (
        <div className="h-band">
            <section id="experience" className="h-container h-section">
                <SectionHeader title="Experience & education" sub={desktop ? "Pick a row to see the details." : "Newest first."} />
                {desktop ? <Gantt /> : <CompactTimeline />}
            </section>
        </div>
    );
}

// ---------- C: centre spine, education left and work right ----------

export function TimelineSpine() {
    const firstEdu = merged.findIndex((e) => e.kind === "edu");
    return (
        <div className="h-band">
            <section id="experience" className="h-container h-section">
                <SectionHeader title="Experience & education" />
                <div className="hidden lg:grid grid-cols-[1fr_48px_1fr] mb-4 text-center">
                    <KindTag kind="edu" /><span /><KindTag kind="work" />
                </div>
                <ol className="relative lg:grid lg:grid-cols-[1fr_48px_1fr] border-l lg:border-l-0 border-[var(--h-line-strong)] ml-[5px] lg:ml-0">
                    <span aria-hidden className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-[var(--h-line-strong)]" />
                    {merged.map(({ item, kind }, i) => {
                        const left = kind === "edu";
                        const { start, end } = formatPeriod(item.period);
                        return (
                            <li
                                key={item.title}
                                id={i === firstEdu ? "education" : undefined}
                                className={`relative pl-5 lg:pl-0 pb-6 scroll-mt-[112px] lg:row-span-1 ${left ? "lg:col-start-1 lg:text-right" : "lg:col-start-3"}`}
                                style={{ gridRow: i + 1 }}
                            >
                                <span
                                    aria-hidden
                                    className={`absolute top-6 size-3 rounded-full ring-4 ring-[var(--h-band)] -left-[6.5px] ${left ? "lg:left-auto lg:-right-[30px]" : "lg:-left-[30px]"}`}
                                    style={{ background: kindColor(kind) }}
                                />
                                <article className="h-card rounded-[var(--h-r-card)] p-5 text-left">
                                    <div className={`flex items-center justify-between gap-3 ${left ? "lg:flex-row-reverse" : ""}`}>
                                        <Logo item={item} />
                                        <span className="tnum shrink-0 text-[12px] text-[var(--h-muted)]">{start} – {end}</span>
                                    </div>
                                    <h3 className="mt-3 text-[16.5px] leading-snug font-semibold">{item.title}</h3>
                                    <p className="mt-0.5 text-[14px] text-[var(--h-muted)]">{org(item)}</p>
                                    <Bullets items={item.description} />
                                </article>
                            </li>
                        );
                    })}
                </ol>
            </section>
        </div>
    );
}

// ---------- D: logo tabs ----------

export function TimelineTabs() {
    const groups: [string, Entry[]][] = [["Education", edu], ["Work", work]];
    const [sel, setSel] = useState(edu[0].item.title);
    const cur = [...edu, ...work].find((e) => e.item.title === sel)!;
    const { start, end } = formatPeriod(cur.item.period);

    return (
        <div className="h-band">
            <section id="experience" className="h-container h-section">
                <SectionHeader title="Experience & education" />
                <div id="education" className="flex gap-6 overflow-x-auto h-subnav pb-1 scroll-mt-[112px]" role="tablist" aria-label="Experience and education">
                    {groups.map(([label, entries]) => (
                        <div key={label} className="shrink-0">
                            <p className="mb-2 text-[12px] font-medium text-[var(--h-muted)]">{label}</p>
                            <div className="flex gap-2">
                                {entries.map(({ item }) => {
                                    const on = item.title === sel;
                                    return (
                                        <button
                                            key={item.title}
                                            type="button"
                                            role="tab"
                                            aria-selected={on}
                                            aria-label={SHORT[item.title]?.[0] ?? org(item)}
                                            onClick={() => setSel(item.title)}
                                            className={`relative grid place-items-center h-[72px] w-[150px] px-4 rounded-[var(--h-r-card)] border transition-colors [&_img]:max-h-9 [&_img]:max-w-full ${
                                                on ? "bg-[var(--h-surface)] border-[var(--h-line-strong)] shadow-[var(--h-shadow-raise)]" : "border-transparent hover:bg-[var(--h-surface)] opacity-70 hover:opacity-100"
                                            }`}
                                        >
                                            <Logo item={item} />
                                            <span aria-hidden className={`absolute -bottom-px left-6 right-6 h-0.5 rounded-full transition-opacity ${on ? "opacity-100" : "opacity-0"}`} style={{ background: kindColor(edu.some((e) => e.item === item) ? "edu" : "work") }} />
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
                <article key={sel} role="tabpanel" className="v-rise mt-6 h-card rounded-[var(--h-r-panel)] p-6 md:p-10 grid gap-6 md:grid-cols-[minmax(0,1fr)_200px]">
                    <div>
                        <KindTag kind={cur.kind} />
                        <h3 className="mt-2 text-[clamp(1.25rem,2.4vw,1.625rem)] leading-snug font-semibold tracking-[-0.02em]">{cur.item.title}</h3>
                        <p className="mt-1 text-[15px] text-[var(--h-soft)]">{org(cur.item)}</p>
                        <Bullets items={cur.item.description} />
                    </div>
                    <dl className="md:border-l md:border-[var(--h-line)] md:pl-6 grid grid-cols-2 md:grid-cols-1 gap-4 content-start">
                        <div><dt className="text-[12px] text-[var(--h-muted)]">From</dt><dd className="tnum text-[18px] font-semibold">{start}</dd></div>
                        <div><dt className="text-[12px] text-[var(--h-muted)]">{isCurrent(end) ? "Until (expected)" : "Until"}</dt><dd className="tnum text-[18px] font-semibold">{end}</dd></div>
                    </dl>
                </article>
            </section>
        </div>
    );
}
