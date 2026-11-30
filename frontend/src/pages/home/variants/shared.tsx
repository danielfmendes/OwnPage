// TEMP (variant lab): small pieces several variants share.
import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import type { Project, ProjectCategory } from "@/config/personal.tsx";
import { FILTERS, portraitSet } from "./utils";

export function SectionHeader({ title, sub }: { title: string; sub?: string }) {
    return (
        <div className="mb-6 md:flex md:items-end md:justify-between md:gap-8">
            <h2 className="h-h2">{title}</h2>
            {sub && <p className="h-sub md:mt-0 md:text-right md:pb-0.5">{sub}</p>}
        </div>
    );
}

// Same link rules as ProjectGrid: external in a new tab, feature apps with a full page load.
export function ProjectLink({ project, className, children, ...rest }: {
    project: Project; className?: string; children: ReactNode;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
    if (project.link.startsWith("http")) {
        return <a href={project.link} target="_blank" rel="noopener noreferrer" className={className} {...rest}>{children}</a>;
    }
    return project.reload
        ? <a href={project.link} className={className} {...rest}>{children}</a>
        : <Link to={project.link} className={className} {...rest}>{children}</Link>;
}

export function FilterBar({ value, onChange, controls }: {
    value: ProjectCategory | "all"; onChange: (v: ProjectCategory | "all") => void; controls: string;
}) {
    return (
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-1.5">
            {FILTERS.map((f) => {
                const selected = value === f.value;
                return (
                    <button
                        key={f.value}
                        type="button"
                        aria-pressed={selected}
                        aria-controls={controls}
                        onClick={() => onChange(f.value)}
                        className={`h-seg h-8 px-3.5 rounded-full text-[13px] font-medium border transition-colors duration-[var(--h-dur)] ${
                            selected
                                ? "bg-[var(--h-fg)] text-[var(--h-canvas)] border-transparent"
                                : "border-[var(--h-line-strong)] text-[var(--h-soft)] hover:text-[var(--h-fg)]"
                        }`}
                    >
                        {f.label}
                    </button>
                );
            })}
        </div>
    );
}

export function Portrait({ className, sizes }: { className: string; sizes: string }) {
    return (
        <picture>
            <source type="image/avif" srcSet={portraitSet("avif")} sizes={sizes} />
            <source type="image/webp" srcSet={portraitSet("webp")} sizes={sizes} />
            <img
                src="/img/portrait/portrait-800.jpg"
                width={800}
                height={1000}
                alt="Portrait of Daniel Freire Mendes"
                fetchPriority="high"
                decoding="async"
                className={className}
            />
        </picture>
    );
}
