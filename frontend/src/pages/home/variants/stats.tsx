// TEMP (variant lab): stat variants B–D. A is StatStrip.
import { ArrowDown } from "lucide-react";
import { stats } from "@/config/personal.tsx";

function Value({ s }: { s: (typeof stats)[number] }) {
    return s.href ? (
        <a href={s.href} className="underline decoration-[var(--h-accent)] decoration-2 underline-offset-[6px] hover:text-[var(--h-accent)] transition-colors">{s.value}</a>
    ) : <>{s.value}</>;
}

// B: A's box with B's large type on desktop. On phones the box goes and the
// values are top-aligned, so both columns line up whatever the label length.
export function StatsBoxed() {
    return (
        <div className="h-container pb-10 md:pb-12">
            <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-7 border-t border-[var(--h-line-strong)] pt-6 md:border-t-0 md:pt-0 md:gap-0 v-stats-box">
                {stats.map((s, i) => (
                    <div
                        key={s.value}
                        className={`flex flex-col gap-2 md:p-6 lg:p-7 md:border-[var(--h-line)] ${i % 2 === 1 ? "md:border-l" : ""} ${i >= 2 ? "md:border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
                    >
                        <dt className="order-2 text-[13px] leading-snug text-[var(--h-muted)] text-pretty">{s.label}</dt>
                        <dd className="order-1 tnum whitespace-nowrap text-[clamp(1.25rem,6.2vw,1.75rem)] md:text-[clamp(1.75rem,3vw,2.375rem)] leading-none font-semibold tracking-[-0.04em]">
                            <Value s={s} />
                        </dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}

// C: ledger. Label and value on one line joined by a dotted leader, like a table of contents.
export function StatsLedger() {
    return (
        <div className="h-container pb-10 md:pb-12">
            <dl className="grid md:grid-cols-2 gap-x-12 border-y border-[var(--h-line-strong)]">
                {stats.map((s, i) => (
                    <div key={s.value} className={`flex items-baseline gap-3 py-4 border-[var(--h-line)] ${i < stats.length - 1 ? "border-b" : ""} ${i === stats.length - 2 ? "md:border-b-0" : ""}`}>
                        <dt className="text-[14px] text-[var(--h-soft)] min-w-0">{s.label}</dt>
                        <span aria-hidden className="flex-1 min-w-6 border-b-2 border-dotted border-[var(--h-line-strong)] -translate-y-1" />
                        <dd className="tnum text-[20px] md:text-[22px] font-semibold tracking-[-0.02em] whitespace-nowrap"><Value s={s} /></dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}

// D: chips. A compact row of pills right under the hero; the demo count jumps to the work.
export function StatsChips() {
    return (
        <div className="h-container pb-10 md:pb-12">
            <ul className="flex flex-wrap gap-2.5">
                {stats.map((s) => {
                    const inner = (
                        <>
                            <span className="tnum text-[15px] font-semibold whitespace-nowrap">{s.value}</span>
                            <span className="text-[13px] text-[var(--h-muted)]">{s.label}</span>
                            {s.href && <ArrowDown className="size-3.5 shrink-0 text-[var(--h-accent)]" aria-hidden />}
                        </>
                    );
                    const cls = "inline-flex items-center gap-2.5 min-h-11 py-2 px-4 rounded-full bg-[var(--h-surface)] border border-[var(--h-line)] shadow-[var(--h-shadow-rest)]";
                    return (
                        <li key={s.value}>
                            {s.href
                                ? <a href={s.href} className={`${cls} hover:border-[var(--h-accent)] transition-colors`}>{inner}</a>
                                : <span className={cls}>{inner}</span>}
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
