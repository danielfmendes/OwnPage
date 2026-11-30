import type { TimelineItem } from "@/config/personal.tsx";

function formatPeriod(period: string) {
    const [start, end] = period.split(/\s*-\s*/);
    return { start, end };
}

// An entry is current when its end date is still ahead (e.g. the MSc until 02/2027).
function isCurrent(end: string) {
    const [m, y] = end.split("/").map(Number);
    if (!m || !y) return false;
    const now = new Date();
    return y > now.getFullYear() || (y === now.getFullYear() && m >= now.getMonth() + 1);
}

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

export function Timeline({ items }: { items: TimelineItem[] }) {
    return (
        <ol className="h-rail space-y-10">
            {items.map((item) => {
                const org = item.company ?? item.institution ?? "";
                const [name, place] = org.split(", ");
                const { start, end } = formatPeriod(item.period);
                const current = isCurrent(end);
                return (
                    <li key={item.title} className="relative pl-8">
                        <span aria-hidden className="h-dot" data-current={current ? "" : undefined} />
                        <p className="tnum text-[13px] leading-5 text-[var(--h-muted)]">
                            {start}&nbsp;–&nbsp;{end}
                        </p>
                        <div className="mt-3">
                            <Logo item={item} />
                        </div>
                        <h3 className="mt-3 text-[17px] leading-snug font-semibold">{item.title}</h3>
                        <p className="mt-0.5 text-[15px] text-[var(--h-soft)]">
                            {name}
                            {place && <span className="text-[var(--h-muted)]">, {place}</span>}
                        </p>
                        <ul className="mt-3 max-w-[68ch] space-y-1.5 text-[15px] leading-relaxed text-[var(--h-soft)]">
                            {item.description.map((d) => (
                                <li key={d} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2 before:bg-[var(--h-muted)]">
                                    {d}
                                </li>
                            ))}
                        </ul>
                    </li>
                );
            })}
        </ol>
    );
}
