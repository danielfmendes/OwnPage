import { languages, skill_tiles, type SkillTile } from "@/config/personal.tsx";

function TileHeader({ tile }: { tile: SkillTile }) {
    const Icon = tile.icon;
    return (
        <h3 className="flex items-center gap-2.5 text-[15px] font-semibold">
            <span
                aria-hidden
                className="grid place-items-center size-8 rounded-[var(--h-r-control)] bg-[var(--h-accent-subtle)] text-[var(--h-accent)]"
            >
                <Icon className="size-4" />
            </span>
            {tile.label}
        </h3>
    );
}

function Chips({ skills, large }: { skills: string[]; large?: boolean }) {
    return (
        <ul className="flex flex-wrap gap-2">
            {skills.map((s) => (
                <li key={s} className={large ? "h-chip h-chip-lg" : "h-chip"}>{s}</li>
            ))}
        </ul>
    );
}

// Bento on desktop: [ Data & Analytics (wide) | Languages ]
//                   [ ML & Statistics | Engineering (wide) ]
export function Skills() {
    const [main, ml, eng] = skill_tiles;

    return (
        <div className="grid gap-3 md:gap-4 md:grid-cols-2 lg:grid-cols-3">
            <section className="h-card relative isolate overflow-hidden rounded-[var(--h-r-card)] p-5 md:p-6 md:col-span-2 flex flex-col">
                <div
                    aria-hidden
                    className="h-graph absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_100%_100%,#000_10%,transparent_70%)]"
                />
                <TileHeader tile={main} />
                <div className="mt-5 grid gap-5 sm:grid-cols-3 sm:gap-6">
                    {main.groups.map((g, i) => (
                        <div key={g.label ?? i}>
                            {g.label && <p className="mb-2 text-[13px] text-[var(--h-muted)]">{g.label}</p>}
                            <Chips skills={g.skills} large />
                        </div>
                    ))}
                </div>
                {main.note && <p className="mt-auto pt-5 text-[14px] text-[var(--h-muted)]">{main.note}</p>}
            </section>

            <section className="h-card rounded-[var(--h-r-card)] p-5 md:p-6">
                <h3 className="text-[15px] font-semibold">Languages</h3>
                <ul className="mt-4 space-y-2.5">
                    {languages.map((l) => (
                        <li key={l.name}>
                            <div className="flex items-baseline justify-between gap-3 text-[15px]">
                                <span>{l.name}</span>
                                <span className="text-[13px] text-[var(--h-muted)]">{l.level}</span>
                            </div>
                            <div aria-hidden className="mt-1 h-1 rounded-full bg-[var(--h-inset)] overflow-hidden">
                                <div className="h-full rounded-full bg-[var(--h-accent)]" style={{ width: `${l.share * 100}%` }} />
                            </div>
                        </li>
                    ))}
                </ul>
            </section>

            {[ml, eng].map((tile) => (
                <section
                    key={tile.label}
                    className={`h-card rounded-[var(--h-r-card)] p-5 md:p-6 ${tile.groups.length > 1 ? "md:col-span-2" : ""}`}
                >
                    <TileHeader tile={tile} />
                    <div className={`mt-4 grid gap-4 ${tile.groups.length > 1 ? "sm:grid-cols-2 sm:gap-6" : ""}`}>
                        {tile.groups.map((g, i) => (
                            <div key={g.label ?? i}>
                                {g.label && <p className="mb-2 text-[13px] text-[var(--h-muted)]">{g.label}</p>}
                                <Chips skills={g.skills} />
                            </div>
                        ))}
                    </div>
                </section>
            ))}

        </div>
    );
}
