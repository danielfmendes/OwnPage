export interface TimelineEntry {
    title: string;
    institution?: string;
    company?: string;
    description: string[];
    period: string;
    image: string;
}

function formatPeriod(period: string) {
    const [start, end] = period.split(/\s*-\s*/);
    return { start, end };
}

export function Timeline({ items }: { items: TimelineEntry[] }) {
    return (
        <ol className="max-w-[820px] divide-y divide-[var(--h-line)] border-y border-[var(--h-line)]">
            {items.map((item) => {
                const org = item.company ?? item.institution ?? "";
                const [name, place] = org.split(" · ");
                const { start, end } = formatPeriod(item.period);
                return (
                    <li key={item.title} className="py-6 md:grid md:grid-cols-[140px_1fr] md:gap-6">
                        <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-3">
                            <img
                                src={item.image}
                                alt=""
                                width={40}
                                height={40}
                                loading="lazy"
                                className="size-10 rounded-[10px] bg-white ring-1 ring-[var(--h-line)] p-1 object-contain shrink-0 md:order-2"
                            />
                            <p className="tnum text-[13px] text-[var(--h-muted)] md:order-1">
                                {start}&nbsp;–&nbsp;{end}
                            </p>
                        </div>
                        <div className="mt-3 md:mt-0">
                            <h3 className="text-[17px] leading-snug font-semibold">{item.title}</h3>
                            <p className="mt-0.5 text-[15px] text-[var(--h-soft)]">
                                {name}
                                {place && <span className="text-[var(--h-muted)]"> · {place}</span>}
                            </p>
                            <ul className="mt-3 list-disc pl-4 marker:text-[var(--h-muted)] space-y-1.5 text-[15px] leading-relaxed text-[var(--h-soft)]">
                                {item.description.map((d) => (
                                    <li key={d}>{d}</li>
                                ))}
                            </ul>
                        </div>
                    </li>
                );
            })}
        </ol>
    );
}
