// Small pieces several landing sections share.
import type { ReactNode } from "react";
import type { Project } from "@/config/personal.tsx";
import { portraitSet } from "./utils";

export function SectionHeader({ title, sub }: { title: string; sub?: string }) {
    return (
        <div className="mb-6 md:flex md:items-end md:justify-between md:gap-8">
            <h2 className="h-h2">{title}</h2>
            {sub && <p className="h-sub md:mt-0 md:text-right md:pb-0.5">{sub}</p>}
        </div>
    );
}

// Every live demo opens in a new tab, so the landing page stays where it was.
export function ProjectLink({ project, children, ...rest }: {
    project: Project; children: ReactNode;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
    return <a href={project.link} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>;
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
