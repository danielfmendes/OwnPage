// TEMP (variant lab): featured-project variants B–D. A is FeaturedProject.
import { ArrowUpRight, Lock } from "lucide-react";
import type { Project } from "@/config/personal.tsx";
import { DashboardPlaceholder } from "../FeaturedProject";

const shortDesc = "Guided self-service BI for small cafés, from point-of-sale data to forecasts.";

function DemoLink({ project, light }: { project: Project; light?: boolean }) {
    return (
        <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`h-btn ${light ? "h-btn-primary" : "h-btn-secondary"} group`}
        >
            Open live demo
            <ArrowUpRight className="size-4 transition-transform duration-[var(--h-dur)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </a>
    );
}

// B: full-bleed dark case-study band (dark in both themes), with numbered outcomes.
export function FeaturedCase({ project }: { project: Project }) {
    return (
        <div className="v-force-dark text-[var(--h-fg)] bg-[var(--h-canvas)] border-y border-[var(--h-line)] relative isolate overflow-hidden">
            <div aria-hidden className="h-graph absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_80%_at_100%_50%,#000_10%,transparent_70%)]" />
            <div className="h-container py-12 md:py-16 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14 items-center">
                <div>
                    <p className="v-mono text-[12px] text-[var(--h-accent)]">CASE STUDY / MSC THESIS</p>
                    <h3 className="mt-3 text-[clamp(2.25rem,5vw,3.5rem)] leading-[0.95] font-semibold tracking-[-0.045em]">Café BI</h3>
                    <p className="mt-4 max-w-[44ch] text-[17px] leading-relaxed text-[var(--h-soft)]">{shortDesc}</p>
                    <ol className="mt-8 space-y-4">
                        {project.bullets?.map((b, i) => (
                            <li key={b} className="grid grid-cols-[2.5rem_1fr] items-baseline border-t border-[var(--h-line)] pt-3">
                                <span className="v-mono tnum text-[13px] text-[var(--h-muted)]">0{i + 1}</span>
                                <span className="text-[15px] leading-snug">{b}</span>
                            </li>
                        ))}
                    </ol>
                    <div className="mt-8 flex flex-wrap items-center gap-4">
                        <DemoLink project={project} light />
                        <span className="text-[13px] text-[var(--h-muted)]">{project.stack.join(" / ")}</span>
                    </div>
                </div>
                <div className="rounded-[18px] p-2 bg-[var(--h-surface)] border border-[var(--h-line)] shadow-[var(--h-shadow-raise)] lg:rotate-[1.5deg]">
                    <DashboardPlaceholder />
                </div>
            </div>
        </div>
    );
}

// C: product shot. A browser frame with numbered callouts around it.
export function FeaturedBrowser({ project }: { project: Project }) {
    const host = new URL(project.link).host;
    const spots = ["left-[22%] top-[38%]", "right-[18%] top-[18%]", "right-[30%] bottom-[26%]"];
    return (
        <div className="h-container">
            <div className="text-center max-w-[60ch] mx-auto">
                <span className="inline-flex items-center h-6 px-2 rounded-[var(--h-r-tag)] bg-[var(--h-accent-subtle)] text-[var(--h-accent)] text-[13px] font-medium">{project.tag}</span>
                <h3 className="mt-3 text-[2rem] leading-tight font-semibold tracking-[-0.03em]">Café BI</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-[var(--h-soft)]">{shortDesc}</p>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_minmax(0,620px)_1fr] items-center">
                <ul className="order-2 lg:order-1 space-y-4 lg:text-right">
                    {project.bullets?.slice(0, 2).map((b, i) => <Callout key={b} n={i + 1} text={b} />)}
                </ul>
                <div className="order-1 lg:order-2 rounded-[14px] bg-[var(--h-surface)] border border-[var(--h-line-strong)] shadow-[var(--h-shadow-raise)] overflow-hidden">
                    <div className="flex items-center gap-3 px-3 h-9 border-b border-[var(--h-line)] bg-[var(--h-inset)]">
                        <span aria-hidden className="flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="size-2.5 rounded-full bg-[var(--h-line-strong)]" />)}</span>
                        <span className="flex-1 inline-flex items-center justify-center gap-1.5 h-6 rounded-full bg-[var(--h-surface)] text-[12px] text-[var(--h-muted)] truncate">
                            <Lock className="size-3" aria-hidden />{host}
                        </span>
                        <span className="w-[42px]" />
                    </div>
                    <div className="relative p-3">
                        <DashboardPlaceholder />
                        {spots.map((pos, i) => (
                            <span key={pos} aria-hidden className={`absolute ${pos} grid place-items-center size-6 rounded-full bg-[var(--h-accent)] text-[var(--h-on-accent)] text-[12px] font-semibold ring-4 ring-[var(--h-accent-subtle)]`}>{i + 1}</span>
                        ))}
                    </div>
                </div>
                <ul className="order-3 space-y-4">
                    {project.bullets?.slice(2).map((b, i) => <Callout key={b} n={i + 3} text={b} />)}
                    <li><DemoLink project={project} /></li>
                </ul>
            </div>
        </div>
    );
}

function Callout({ n, text }: { n: number; text: string }) {
    return (
        <li className="text-[15px] leading-snug">
            <span className="v-mono text-[12px] text-[var(--h-accent)]">0{n}</span>
            <p className="mt-1">{text}</p>
        </li>
    );
}

// D: problem, approach, impact as three linked steps.
export function FeaturedSteps({ project }: { project: Project }) {
    const steps = [
        { k: "Problem", t: "Small cafés collect point-of-sale data every day, but nobody checks it and nobody has time to analyse it." },
        { k: "Approach", t: "A Go/PostgreSQL pipeline reconciles every euro with its source. The dashboard only shows what the data supports." },
        { k: "Outcome", t: "Demand forecasts with XGBoost, validated with leakage-safe rolling-origin backtests. Runs on a Raspberry Pi." },
    ];
    return (
        <div className="h-container">
            <article className="h-card rounded-[var(--h-r-panel)] p-6 md:p-10">
                <div className="flex flex-wrap items-end justify-between gap-6">
                    <div>
                        <span className="inline-flex items-center h-6 px-2 rounded-[var(--h-r-tag)] bg-[var(--h-accent-subtle)] text-[var(--h-accent)] text-[13px] font-medium">{project.tag}</span>
                        <h3 className="mt-3 text-[1.75rem] leading-tight font-semibold tracking-[-0.03em]">Café BI</h3>
                        <p className="mt-1.5 text-[15px] text-[var(--h-soft)]">{shortDesc}</p>
                    </div>
                    <DemoLink project={project} />
                </div>
                <ol className="mt-8 grid gap-3 md:grid-cols-3 md:gap-0">
                    {steps.map((s, i) => (
                        <li key={s.k} className={`relative rounded-[var(--h-r-card)] md:rounded-none p-5 bg-[var(--h-inset)] ${i === 0 ? "md:rounded-l-[var(--h-r-card)]" : ""} ${i === 2 ? "md:rounded-r-[var(--h-r-card)] bg-[var(--h-accent-subtle)]" : ""} ${i > 0 ? "v-step" : ""}`}>
                            <p className="flex items-center gap-2 text-[13px] font-medium">
                                <span className="grid place-items-center size-6 rounded-full bg-[var(--h-surface)] text-[12px] tnum ring-1 ring-[var(--h-line)]">{i + 1}</span>
                                <span className={i === 2 ? "text-[var(--h-accent)]" : "text-[var(--h-muted)]"}>{s.k}</span>
                            </p>
                            <p className="mt-3 text-[15px] leading-relaxed">{s.t}</p>
                        </li>
                    ))}
                </ol>
                <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] items-center">
                    <ul className="flex flex-wrap gap-2" aria-label="Stack">
                        {project.stack.map((s) => <li key={s} className="h-chip">{s}</li>)}
                    </ul>
                    <div className="h-[140px] overflow-hidden rounded-[12px] [mask-image:linear-gradient(#000_60%,transparent)]">
                        <DashboardPlaceholder />
                    </div>
                </div>
            </article>
        </div>
    );
}
