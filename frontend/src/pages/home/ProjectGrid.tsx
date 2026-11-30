import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Boxes } from "lucide-react";
import type { Project, ProjectCategory } from "@/config/personal.tsx";

const FILTERS: { value: ProjectCategory | "all"; label: string }[] = [
    { value: "all", label: "All" },
    { value: "data", label: "Data" },
    { value: "engineering", label: "Engineering" },
    { value: "university", label: "University" },
];

export function ProjectGrid({ projects }: { projects: Project[] }) {
    const [filter, setFilter] = useState<ProjectCategory | "all">("all");
    const shown = filter === "all" ? projects : projects.filter((p) => p.category === filter);

    return (
        <div>
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="text-[1.125rem] font-semibold">
                    Live demos <span className="tnum font-normal text-[var(--h-muted)]">{shown.length}</span>
                </h3>
                <div
                    role="group"
                    aria-label="Filter projects"
                    className="flex w-full sm:w-auto p-0.5 gap-0.5 rounded-full bg-[var(--h-inset)] ring-1 ring-[var(--h-line)]"
                >
                    {FILTERS.map((f) => {
                        const selected = filter === f.value;
                        return (
                            <button
                                key={f.value}
                                type="button"
                                aria-pressed={selected}
                                aria-controls="project-grid"
                                onClick={() => setFilter(f.value)}
                                className={`h-seg flex-auto h-8 px-1.5 sm:px-3.5 text-[13px] font-medium rounded-full transition-colors duration-[var(--h-dur)] ${
                                    selected
                                        ? "bg-[var(--h-seg)] text-[var(--h-fg)] shadow-[var(--h-shadow-rest)] ring-1 ring-[var(--h-line)]"
                                        : "text-[var(--h-muted)] hover:text-[var(--h-fg)]"
                                }`}
                            >
                                {f.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            <ul id="project-grid" className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
                {shown.map((p) => (
                    <li key={p.title} className="flex">
                        <ProjectCard project={p} />
                    </li>
                ))}
            </ul>
        </div>
    );
}

function ProjectCard({ project }: { project: Project }) {
    const isExternal = project.link.startsWith("http");
    const Arrow = isExternal ? ArrowUpRight : ArrowRight;
    const Icon = project.icon ?? Boxes;

    const content = (
        <>
            <div className="flex items-center gap-3">
                <span
                    aria-hidden
                    className="grid place-items-center size-9 shrink-0 rounded-[var(--h-r-control)] bg-[var(--h-accent-subtle)] text-[var(--h-accent)] transition-colors duration-[var(--h-dur)] group-hover:bg-[var(--h-accent)] group-hover:text-[var(--h-on-accent)]"
                >
                    <Icon className="size-[18px]" />
                </span>
                <span className="min-w-0 flex-1 truncate text-[13px] text-[var(--h-muted)]">{project.tag}</span>
                <Arrow
                    aria-hidden
                    className="size-4 shrink-0 text-[var(--h-muted)] transition-[transform,color] duration-[var(--h-dur)] ease-[var(--h-ease)] group-hover:translate-x-0.5 group-hover:text-[var(--h-accent)]"
                />
            </div>
            <h4 className="mt-1 text-[17px] leading-snug font-semibold">{project.title}</h4>
            <p title={project.desc} className="line-clamp-3 text-[14.5px] leading-relaxed text-[var(--h-soft)]">{project.desc}</p>
            <ul className="mt-auto pt-1 flex flex-wrap gap-1.5" aria-label="Stack">
                {project.stack.map((s) => (
                    <li key={s} className="h-chip-outline">{s}</li>
                ))}
            </ul>
        </>
    );

    const className =
        "group h-card h-tilt w-full rounded-[var(--h-r-card)] p-4 md:p-5 flex flex-col gap-2.5 " +
        "hover:shadow-[var(--h-shadow-raise)] hover:border-[var(--h-line-strong)]";

    if (isExternal) {
        return <a href={project.link} target="_blank" rel="noopener noreferrer" className={className}>{content}</a>;
    }
    // Feature apps are separate deployments under the same origin, so they need a full page load.
    return project.reload
        ? <a href={project.link} className={className}>{content}</a>
        : <Link to={project.link} className={className}>{content}</Link>;
}
