// TEMP (variant lab): experience + education variants B–D. A is the two Timelines side by side.
import { useState } from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import { education, experience, type TimelineItem } from "@/config/personal.tsx";
import { Logo } from "../Timeline";
import { formatPeriod, isCurrent } from "../period";
import { SectionHeader } from "./shared";
import { toYear } from "./utils";

type Kind = "work" | "edu";
const all: { item: TimelineItem; kind: Kind }[] = [
    ...experience.map((item) => ({ item, kind: "work" as const })),
    ...education.map((item) => ({ item, kind: "edu" as const })),
].sort((a, b) => toYear(formatPeriod(b.item.period).end) - toYear(formatPeriod(a.item.period).end));

// The first education entry carries the #education anchor in the merged view.
const firstEdu = all.findIndex((a) => a.kind === "edu");

const org = (i: TimelineItem) => i.company ?? i.institution ?? "";
const kindColor = (k: Kind) => (k === "work" ? "var(--h-accent)" : "var(--h-positive)");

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

// B: one merged timeline, newest first, with the end year as a big marker and colour per kind.
export function TimelineMerged() {
    return (
        <div className="h-band">
            <section id="experience" className="h-container h-section">
                <SectionHeader title="Experience & education" sub="Work and study in one line, newest first." />
                <ol className="mt-8">
                    {all.map(({ item, kind }, idx) => {
                        const { start, end } = formatPeriod(item.period);
                        const anchor = idx === firstEdu;
                        return (
                            <li
                                key={item.title}
                                id={anchor ? "education" : undefined}
                                style={anchor ? { scrollMarginTop: 112 } : undefined}
                                className="grid grid-cols-[3.5rem_minmax(0,1fr)] md:grid-cols-[7rem_minmax(0,1fr)] gap-x-4 md:gap-x-8"
                            >
                                <div className="relative text-right pt-0.5">
                                    <span className="tnum text-[20px] md:text-[32px] leading-none font-semibold tracking-[-0.04em] text-[var(--h-muted)]">{end.split("/")[1]}</span>
                                </div>
                                <div className="relative pl-6 md:pl-8 pb-10 border-l border-[var(--h-line-strong)]">
                                    <span
                                        aria-hidden
                                        className="absolute -left-[6px] top-2 size-[11px] rounded-full border-2"
                                        style={{ borderColor: kindColor(kind), background: isCurrent(end) ? kindColor(kind) : "var(--h-band)" }}
                                    />
                                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                        <KindTag kind={kind} />
                                        <span className="tnum text-[13px] text-[var(--h-muted)]">{start}&nbsp;–&nbsp;{end}</span>
                                    </div>
                                    <div className="mt-3 grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-start">
                                        <div>
                                            <h3 className="text-[18px] leading-snug font-semibold">{item.title}</h3>
                                            <p className="mt-0.5 text-[15px] text-[var(--h-soft)]">{org(item)}</p>
                                        </div>
                                        <div className="md:order-last md:justify-self-end"><Logo item={item} /></div>
                                    </div>
                                    <Bullets items={item.description} />
                                </div>
                            </li>
                        );
                    })}
                </ol>
            </section>
        </div>
    );
}

// C: Gantt chart of every role and degree on one time axis; click a bar for the details.
export function TimelineGantt() {
    const [sel, setSel] = useState(all[0].item.title);
    const from = 2020, to = 2027.5;
    const pos = (y: number) => ((Math.max(from, Math.min(to, y)) - from) / (to - from)) * 100;
    const years = Array.from({ length: Math.floor(to) - from + 1 }, (_, i) => from + i);
    const rows = [...all].sort((a, b) => (a.kind === b.kind ? 0 : a.kind === "work" ? -1 : 1));
    const selected = all.find((a) => a.item.title === sel)!;
    const { start, end } = formatPeriod(selected.item.period);

    return (
        <div className="h-band">
            <div className="h-container h-section">
                <section id="experience">
                    <SectionHeader title="Experience & education" sub="Pick a bar to see the details." />
                    <div className="h-card rounded-[var(--h-r-card)] p-4 md:p-6 overflow-x-auto">
                        <div className="min-w-[640px]">
                            <div className="relative ml-[180px] h-6 text-[12px] text-[var(--h-muted)]">
                                {years.map((y) => (
                                    <span key={y} className="tnum absolute -translate-x-1/2" style={{ left: `${pos(y)}%` }}>{y}</span>
                                ))}
                            </div>
                            <ul className="relative">
                                {rows.map(({ item, kind }, i) => {
                                    const p = formatPeriod(item.period);
                                    const s = toYear(p.start), e = toYear(p.end) + 1 / 12;
                                    const clipped = s < from;
                                    const active = item.title === sel;
                                    const prevKind = i > 0 ? rows[i - 1].kind : kind;
                                    return (
                                        <li key={item.title} className={`grid grid-cols-[180px_1fr] items-center h-11 ${prevKind !== kind ? "mt-3 pt-3 border-t border-[var(--h-line)]" : ""}`}>
                                            <span className="pr-4 text-[13px] truncate"><span className={active ? "font-semibold" : "text-[var(--h-soft)]"}>{(org(item).split(",")[0])}</span></span>
                                            <span className="relative h-full">
                                                {years.map((y) => <span key={y} aria-hidden className="absolute top-0 bottom-0 w-px bg-[var(--h-line)]" style={{ left: `${pos(y)}%` }} />)}
                                                <button
                                                    type="button"
                                                    onClick={() => setSel(item.title)}
                                                    aria-pressed={active}
                                                    aria-label={`${item.title}, ${item.period}`}
                                                    className={`absolute top-2 bottom-2 rounded-full transition-[filter,box-shadow] hover:brightness-110 ${clipped ? "rounded-l-none" : ""} ${active ? "ring-4 ring-[var(--h-accent-subtle)]" : ""}`}
                                                    style={{
                                                        left: `${pos(s)}%`,
                                                        width: `${pos(e) - pos(s)}%`,
                                                        background: active ? kindColor(kind) : `color-mix(in srgb, ${kindColor(kind)} 35%, var(--h-surface))`,
                                                        maskImage: clipped ? "linear-gradient(90deg,transparent,#000 24px)" : undefined,
                                                    }}
                                                />
                                            </span>
                                        </li>
                                    );
                                })}
                            </ul>
                            <div className="mt-4 ml-[180px] flex gap-5 text-[12px]">
                                <KindTag kind="work" /><KindTag kind="edu" />
                            </div>
                        </div>
                    </div>
                </section>

                <section id="education" className="mt-4">
                    <article key={sel} className="v-rise h-card rounded-[var(--h-r-card)] p-5 md:p-8 grid gap-6 md:grid-cols-[200px_minmax(0,1fr)]">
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
                </section>
            </div>
        </div>
    );
}

// D: logo-led cards in two columns. Logo on a quiet plate, first bullet as the lead.
export function TimelineCards() {
    const col = (id: string, title: string, items: TimelineItem[], kind: Kind) => (
        <section id={id}>
            <h2 className="h-h2 flex items-center gap-3">
                <span aria-hidden className="grid place-items-center size-9 rounded-full text-[var(--h-on-accent)]" style={{ background: kindColor(kind) }}>
                    {kind === "work" ? <Briefcase className="size-4" /> : <GraduationCap className="size-4" />}
                </span>
                {title}
            </h2>
            <ul className="mt-6 space-y-4">
                {items.map((item) => {
                    const { start, end } = formatPeriod(item.period);
                    const current = isCurrent(end);
                    return (
                        <li key={item.title} className="h-card rounded-[var(--h-r-card)] overflow-hidden">
                            <div className="flex items-center justify-between gap-4 px-5 py-4 bg-[var(--h-inset)] border-b border-[var(--h-line)]">
                                <Logo item={item} />
                                <span className={`tnum shrink-0 inline-flex items-center h-6 px-2.5 rounded-full text-[12px] ${current ? "bg-[var(--h-positive-subtle)] text-[var(--h-positive)] font-medium" : "bg-[var(--h-surface)] text-[var(--h-muted)]"}`}>
                                    {current ? `Now, until ${end}` : `${start} – ${end}`}
                                </span>
                            </div>
                            <div className="p-5">
                                <h3 className="text-[17px] leading-snug font-semibold">{item.title}</h3>
                                <p className="mt-0.5 text-[14px] text-[var(--h-muted)]">{org(item)}</p>
                                <Bullets items={item.description} />
                            </div>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
    return (
        <div className="h-container h-section grid gap-14 lg:grid-cols-2 lg:gap-8">
            {col("experience", "Experience", experience, "work")}
            {col("education", "Education", education, "edu")}
        </div>
    );
}
