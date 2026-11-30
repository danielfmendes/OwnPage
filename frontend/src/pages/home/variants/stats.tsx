// TEMP (variant lab): stat variants B–D. A is StatStrip.
import { Asterisk, Award } from "lucide-react";
import { stats } from "@/config/personal.tsx";

const [gpa, dean, projects, demos] = stats;

// B: no box. Oversized numbers hanging from one hairline.
export function StatsBare() {
    return (
        <div className="h-container pb-10 md:pb-14">
            <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 border-t border-[var(--h-line-strong)] pt-6">
                {stats.map((s) => (
                    <div key={s.value} className="flex flex-col-reverse gap-2">
                        <dt className="text-[13px] leading-snug text-[var(--h-muted)] max-w-[22ch]">{s.label}</dt>
                        <dd className="tnum text-[clamp(1.375rem,3.2vw,2.5rem)] leading-none whitespace-nowrap font-semibold tracking-[-0.04em]">
                            {s.href ? <a href={s.href} className="underline decoration-[var(--h-accent)] decoration-2 underline-offset-[6px] hover:text-[var(--h-accent)] transition-colors">{s.value}</a> : s.value}
                        </dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}

// C: KPI tiles, each with a small visual: GPA ring, award, project grid, demo share.
export function StatsTiles() {
    const score = 18.63 / 20;
    const r = 18, c = 2 * Math.PI * r;
    const tile = "h-card rounded-[var(--h-r-card)] p-4 md:p-5 flex items-center gap-4 min-w-0";
    const title = "tnum text-[20px] md:text-[22px] leading-tight font-semibold tracking-[-0.02em] whitespace-nowrap";
    const label = "text-[13px] leading-snug text-[var(--h-muted)]";
    return (
        <div className="h-container pb-8 md:pb-10">
            <dl className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className={tile}>
                    <svg viewBox="0 0 44 44" className="size-12 shrink-0 -rotate-90" aria-hidden>
                        <circle cx="22" cy="22" r={r} fill="none" stroke="var(--h-inset)" strokeWidth="5" />
                        <circle cx="22" cy="22" r={r} fill="none" stroke="var(--h-accent)" strokeWidth="5" strokeLinecap="round" strokeDasharray={`${c * score} ${c}`} />
                    </svg>
                    <div className="min-w-0 flex flex-col-reverse"><dt className={label}>{gpa.label}</dt><dd className={title}>{gpa.value}</dd></div>
                </div>
                <div className={tile}>
                    <span aria-hidden className="grid place-items-center size-12 shrink-0 rounded-full bg-[var(--h-accent-subtle)] text-[var(--h-accent)]"><Award className="size-6" /></span>
                    <div className="min-w-0 flex flex-col-reverse"><dt className={label}>{dean.label}</dt><dd className={title}>{dean.value}</dd></div>
                </div>
                <div className={tile}>
                    <span aria-hidden className="grid grid-cols-4 gap-1 shrink-0">
                        {Array.from({ length: 12 }, (_, i) => <span key={i} className="size-2.5 rounded-[3px] bg-[var(--h-line-strong)]" />)}
                    </span>
                    <div className="min-w-0 flex flex-col-reverse"><dt className={label}>{projects.label}</dt><dd className={title}>{projects.value}</dd></div>
                </div>
                <a href={demos.href} className={`${tile} group hover:border-[var(--h-accent)] transition-colors`}>
                    <span aria-hidden className="grid grid-cols-4 gap-1 shrink-0">
                        {Array.from({ length: 12 }, (_, i) => <span key={i} className={`size-2.5 rounded-[3px] ${i < 7 ? "bg-[var(--h-accent)]" : "bg-[var(--h-line-strong)]"}`} />)}
                    </span>
                    <div className="min-w-0 flex flex-col-reverse"><dt className={label}>{demos.label}</dt><dd className={`${title} group-hover:text-[var(--h-accent)]`}>{demos.value}</dd></div>
                </a>
            </dl>
        </div>
    );
}

// D: a slow marquee band. Pauses on hover; stays still with reduced motion.
export function StatsMarquee() {
    const items = [...stats, { value: "5 languages", label: "German, English, French, Spanish, Portuguese" }];
    const row = (hidden?: boolean) => (
        <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
            {items.map((s) => (
                <li key={s.value} className="flex items-center gap-3 px-6 md:px-8 whitespace-nowrap">
                    <Asterisk className="size-4 text-[var(--h-accent)]" aria-hidden />
                    <span className="tnum text-[18px] md:text-[22px] font-semibold tracking-[-0.02em]">{s.value}</span>
                    <span className="text-[14px] text-[var(--h-muted)]">{s.label}</span>
                </li>
            ))}
        </ul>
    );
    return (
        <div className="mb-10 md:mb-14 border-y border-[var(--h-line)] bg-[var(--h-surface)] overflow-hidden v-marquee [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
            <div className="v-marquee-track flex w-max py-4 md:py-5">
                {row()}
                {row(true)}
            </div>
        </div>
    );
}
