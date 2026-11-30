import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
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
                <h3 className="text-[1.125rem] font-semibold">More projects</h3>
                <div
                    role="tablist"
                    aria-label="Filter projects"
                    className="inline-flex p-0.5 gap-0.5 rounded-[var(--h-r-control)] bg-[var(--h-inset)] ring-1 ring-[var(--h-line)]"
                >
                    {FILTERS.map((f) => {
                        const selected = filter === f.value;
                        return (
                            <button
                                key={f.value}
                                type="button"
                                role="tab"
                                aria-selected={selected}
                                aria-controls="project-grid"
                                onClick={() => setFilter(f.value)}
                                className={`h-8 px-3 text-[13px] font-medium rounded-[8px] transition-colors duration-[var(--h-dur)] ${
                                    selected
                                        ? "bg-[var(--h-surface)] text-[var(--h-fg)] shadow-[var(--h-shadow-rest)] ring-1 ring-[var(--h-line)]"
                                        : "text-[var(--h-muted)] hover:text-[var(--h-fg)]"
                                }`}
                            >
                                {f.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            <ul id="project-grid" role="tabpanel" className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
    const Icon = isExternal ? ArrowUpRight : ArrowRight;

    const content = (
        <>
            <div className="flex items-center justify-between gap-3">
                <span className="text-[13px] text-[var(--h-muted)]">{project.tag}</span>
                <Icon
                    aria-hidden
                    className="size-4 text-[var(--h-muted)] transition-[transform,color] duration-[var(--h-dur)] ease-[var(--h-ease)] group-hover:translate-x-0.5 group-hover:text-[var(--h-accent)]"
                />
            </div>
            <h4 className="text-[1.125rem] leading-snug font-semibold">{project.title}</h4>
            <p className="text-[15px] leading-relaxed text-[var(--h-soft)] line-clamp-4">{project.desc}</p>
            <ul className="mt-auto pt-2 flex flex-wrap gap-1.5" aria-label="Stack">
                {project.stack.map((s) => (
                    <li key={s} className="h-chip">{s}</li>
                ))}
            </ul>
        </>
    );

    const className =
        "group h-card w-full rounded-[var(--h-r-card)] p-5 flex flex-col gap-3 " +
        "transition-[box-shadow,border-color] duration-[var(--h-dur)] ease-[var(--h-ease)] " +
        "hover:shadow-[var(--h-shadow-raise)] hover:border-[var(--h-line-strong)]";

    if (isExternal) {
        return <a href={project.link} target="_blank" rel="noopener noreferrer" className={className}>{content}</a>;
    }
    // Feature apps are separate deployments under the same origin, so they need a full page load.
    return project.reload
        ? <a href={project.link} className={className}>{content}</a>
        : <Link to={project.link} className={className}>{content}</Link>;
}
