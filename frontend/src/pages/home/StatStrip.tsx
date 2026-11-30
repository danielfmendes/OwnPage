import { stats } from "@/config/personal.tsx";

export function StatStrip() {
    return (
        <div className="h-container pb-8 md:pb-10">
            <dl className="h-card rounded-[var(--h-r-card)] grid grid-cols-2 lg:grid-cols-4 overflow-hidden">
                {stats.map((stat, i) => (
                    <div
                        key={stat.value}
                        className={`flex flex-col-reverse justify-end gap-1 p-4 min-[400px]:p-5 md:p-6 border-[var(--h-line)] ${
                            i % 2 === 1 ? "border-l" : ""
                        } ${i >= 2 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
                    >
                        <dt className="text-[13px] leading-snug text-[var(--h-muted)]">{stat.label}</dt>
                        <dd className="tnum whitespace-nowrap text-[20px] min-[400px]:text-[22px] md:text-[28px] leading-tight font-semibold tracking-[-0.02em]">
                            {stat.href ? (
                                <a
                                    href={stat.href}
                                    className="rounded-[var(--h-r-tag)] hover:text-[var(--h-accent)] transition-colors duration-[var(--h-dur)]"
                                >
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
