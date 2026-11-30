import { stats } from "@/config/personal.tsx";

// Large numbers. From tablet up they sit in a box with equal padding and are centred
// vertically, so a cell with a one-line label lines up with one whose label wraps.
// On phones the box goes and the values are top-aligned in two columns.
export function StatStrip() {
    return (
        <div className="h-container pb-10 md:pb-12">
            <dl className="h-stats grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-7 border-t border-[var(--h-line-strong)] pt-6 md:border-t-0 md:pt-0 md:gap-0">
                {stats.map((s, i) => (
                    <div
                        key={s.value}
                        className={`flex flex-col gap-2 md:justify-center md:px-6 md:py-6 lg:px-7 md:border-[var(--h-line)] ${i % 2 === 1 ? "md:border-l" : ""} ${i >= 2 ? "md:border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
                    >
                        <dt className="order-2 text-[13px] leading-snug text-[var(--h-muted)] text-pretty">{s.label}</dt>
                        <dd className="order-1 tnum whitespace-nowrap text-[clamp(1.25rem,6.2vw,1.75rem)] md:text-[clamp(1.75rem,3vw,2.375rem)] leading-none font-semibold tracking-[-0.04em]">
                            {s.href ? (
                                <a href={s.href} className="underline decoration-[var(--h-accent)] decoration-2 underline-offset-[6px] hover:text-[var(--h-accent)] transition-colors">
                                    {s.value}
                                </a>
                            ) : s.value}
                        </dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}
