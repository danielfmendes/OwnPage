import { stats } from "@/config/personal.tsx";

// Open figures on a hairline baseline: no boxes, so the hero flows straight into the work.
export function StatStrip() {
    return (
        <div className="h-container pb-4 md:pb-8">
            <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-7">
                {stats.map((stat) => (
                        <div key={stat.value} className="flex flex-col-reverse justify-end gap-2 border-l-2 border-[var(--h-accent)] pl-3 md:pl-4">
                                                        <dt className="text-[13px] leading-snug text-[var(--h-muted)] max-w-[22ch]">{stat.label}</dt>
                            <dd className="tnum whitespace-nowrap text-[21px] min-[400px]:text-[24px] md:text-[34px] leading-none font-semibold tracking-[-0.035em]">
                                {stat.href ? (
                                    <a href={stat.href} className="rounded-[var(--h-r-tag)] underline decoration-[var(--h-line-strong)] decoration-2 underline-offset-[6px] hover:decoration-[var(--h-accent)] transition-colors duration-[var(--h-dur)]">
                                        {stat.value}
                                    </a>
                                ) : stat.value}
                            </dd>
                        </div>
                ))}
            </dl>
        </div>
    );
}
