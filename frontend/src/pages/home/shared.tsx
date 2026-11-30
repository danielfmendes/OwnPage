// Small pieces several landing sections share.
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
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

// Previous/next buttons of a carousel, with an optional position label.
export function CarouselControls({ label, item, atStart, atEnd, go }: {
    label?: string; item: string; atStart: boolean; atEnd: boolean; go: (dir: 1 | -1) => void;
}) {
    const btn = "grid place-items-center size-10 rounded-full border border-[var(--h-line-strong)] bg-[var(--h-surface)] hover:bg-[var(--h-inset)] disabled:opacity-40 disabled:pointer-events-none transition-colors";
    return (
        <div className="ml-auto flex shrink-0 items-center gap-2">
            {label && <span className="h-mono tnum mr-1 text-[12px] text-[var(--h-muted)]">{label}</span>}
            <button type="button" aria-label={`Previous ${item}`} onClick={() => go(-1)} disabled={atStart} className={btn}><ArrowLeft className="size-4" aria-hidden /></button>
            <button type="button" aria-label={`Next ${item}`} onClick={() => go(1)} disabled={atEnd} className={btn}><ArrowRight className="size-4" aria-hidden /></button>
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
