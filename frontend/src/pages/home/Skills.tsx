import { LanguagesIcon } from "lucide-react";
import { languages, skill_categories } from "@/config/personal.tsx";

export function Skills() {
    return (
        <dl className="divide-y divide-[var(--h-line)] border-y border-[var(--h-line)]">
            {skill_categories.map((cat) => (
                <div key={cat.label} className="h-row py-4">
                    <dt className="self-start flex items-center gap-2 text-[15px] font-semibold md:min-h-7">
                        <span className="text-[var(--h-muted)] [&>svg]:size-4" aria-hidden>{cat.icon}</span>
                        {cat.label}
                    </dt>
                    <dd className="mt-3 md:mt-0 flex flex-wrap gap-2">
                        {cat.skills.map((s) => (
                            <span key={s} className="h-chip">{s}</span>
                        ))}
                    </dd>
                </div>
            ))}
            <div className="h-row py-4">
                <dt className="self-start flex items-center gap-2 text-[15px] font-semibold md:min-h-7">
                    <LanguagesIcon className="size-4 text-[var(--h-muted)]" aria-hidden />
                    Languages
                </dt>
                <dd className="mt-3 md:mt-0 flex flex-wrap gap-2">
                    {languages.map((l) => (
                        <span key={l.name} className="h-chip gap-1.5">
                            <span className="text-[var(--h-fg)]">{l.name}</span>
                            <span className="text-[var(--h-muted)]">{l.level}</span>
                        </span>
                    ))}
                </dd>
            </div>
        </dl>
    );
}
