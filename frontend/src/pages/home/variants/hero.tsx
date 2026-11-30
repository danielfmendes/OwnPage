// TEMP (variant lab): hero variants B–D. A is Hero.
import { ArrowRight, ArrowUpRight, FileDown, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "lucide-legacy";
import { cv_url, pitch, role, social_links } from "@/config/personal.tsx";
import { Portrait } from "./shared";

function Actions() {
    const icon = "h-btn h-btn-secondary h-icon-btn";
    return (
        <div className="flex flex-wrap items-center gap-3">
            <a href={`mailto:${social_links.email}`} className="h-btn h-btn-primary"><Mail className="size-4" aria-hidden />Email me</a>
            <a href={cv_url} download className="h-btn h-btn-secondary"><FileDown className="size-4" aria-hidden />Download CV</a>
            <div className="flex gap-3">
                <a href={social_links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className={icon}><LinkedinIcon className="size-[18px]" aria-hidden /></a>
                <a href={social_links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className={icon}><GithubIcon className="size-[18px]" aria-hidden /></a>
            </div>
        </div>
    );
}

function Name({ className = "" }: { className?: string }) {
    return (
        <h1 className={`text-[clamp(2.75rem,6.4vw,4.75rem)] leading-[0.98] font-semibold tracking-[-0.045em] ${className}`}>
            Daniel<br />Freire Mendes
        </h1>
    );
}

// B: profile card, refined. Flat card on a hairline offset frame, facts as a divided row.
// Text always comes first, so on phones it sits above the picture.
export function HeroProfile() {
    const facts = [["Available", "Mar 2027"], ["Based in", "Lisbon"], ["GPA", "18.63 / 20"]];
    return (
        <section id="top" className="relative isolate overflow-hidden">
            <div aria-hidden className="h-graph h-graph-fade absolute inset-0 -z-10" />
            <div className="h-container pt-10 md:pt-16 pb-12 md:pb-16 grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16 items-center">
                <div className="rise">
                    <p className="text-[15px] font-medium text-[var(--h-accent)]">{role}</p>
                    <Name className="mt-3" />
                    <p className="mt-5 max-w-[54ch] text-[17px] leading-relaxed text-[var(--h-soft)] text-pretty">{pitch}</p>
                    <div className="mt-8"><Actions /></div>
                </div>

                <figure className="relative mx-auto w-full max-w-[320px] lg:max-w-none">
                    <div aria-hidden className="absolute inset-0 translate-x-[14px] translate-y-[14px] rounded-[28px] border border-[var(--h-line-strong)] bg-[var(--h-accent-subtle)]" />
                    <div className="relative rounded-[28px] bg-[var(--h-surface)] border border-[var(--h-line)] shadow-[var(--h-shadow-raise)] p-2">
                        <Portrait sizes="340px" className="block w-full aspect-[5/5.4] object-cover object-[50%_22%] rounded-[22px] bg-[var(--h-inset)]" />
                        <figcaption className="px-3 pt-4 pb-2">
                            <p className="text-[16px] font-semibold leading-tight">Daniel Freire Mendes</p>
                            <p className="mt-0.5 text-[13px] text-[var(--h-muted)]">MSc Business Analytics, Católica Lisbon</p>
                            <dl className="mt-4 grid grid-cols-3 divide-x divide-[var(--h-line)] border-t border-[var(--h-line)] pt-3">
                                {facts.map(([k, v], i) => (
                                    <div key={k} className={i === 0 ? "pr-3" : "px-3"}>
                                        <dt className="text-[11.5px] text-[var(--h-muted)]">{k}</dt>
                                        <dd className="tnum mt-0.5 text-[14px] font-semibold whitespace-nowrap">{v}</dd>
                                    </div>
                                ))}
                            </dl>
                        </figcaption>
                    </div>
                </figure>
            </div>
        </section>
    );
}

// C: bento. The hero is a grid of tiles: intro, portrait, availability, location, thesis, CV.
export function HeroBento() {
    const tile = "h-card rounded-[var(--h-r-panel)]";
    return (
        <section id="top" className="relative">
            <div className="h-container pt-6 md:pt-10 pb-10 md:pb-12 grid gap-3 grid-cols-2 lg:grid-cols-4 lg:auto-rows-[minmax(150px,auto)]">
                <div className={`${tile} rise col-span-2 lg:row-span-2 p-6 md:p-8 flex flex-col`}>
                    <p className="text-[14px] font-medium text-[var(--h-accent)]">{role}</p>
                    <Name className="mt-3 !text-[clamp(2.5rem,5vw,3.75rem)]" />
                    <p className="mt-4 text-[16px] leading-relaxed text-[var(--h-soft)] text-pretty">{pitch}</p>
                    <div className="mt-6 lg:mt-auto lg:pt-6"><Actions /></div>
                </div>
                <div className={`${tile} col-span-2 sm:col-span-1 lg:col-span-1 lg:row-span-2 overflow-hidden p-0 min-h-[280px]`}>
                    <Portrait sizes="(min-width: 1024px) 260px, 50vw" className="block size-full object-cover object-[50%_22%] bg-[var(--h-inset)]" />
                </div>
                <div className="rounded-[var(--h-r-panel)] p-5 flex flex-col justify-between bg-[var(--h-fg)] text-[var(--h-canvas)]">
                    <p className="text-[13px] opacity-70">Available from</p>
                    <p className="mt-6 text-[clamp(1.5rem,3vw,2rem)] leading-none font-semibold tracking-[-0.03em]">Mar 2027</p>
                    <p className="mt-2 text-[13px] opacity-70">Full-time</p>
                </div>
                <div className={`${tile} relative isolate overflow-hidden p-5 flex flex-col justify-between`}>
                    <div aria-hidden className="h-graph absolute inset-0 -z-10 opacity-80" />
                    <MapPin className="size-5 text-[var(--h-accent)]" aria-hidden />
                    <div className="mt-6">
                        <p className="text-[17px] font-semibold leading-tight">Lisbon</p>
                        <p className="mt-1 text-[13px] text-[var(--h-muted)]">Open to Lisbon or Hamburg</p>
                    </div>
                </div>
                <a href="#work" className={`${tile} group col-span-2 lg:col-span-3 p-5 md:p-6 flex items-center gap-5 hover:border-[var(--h-line-strong)] transition-colors`}>
                    <span className="tnum text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold tracking-[-0.04em] whitespace-nowrap">18.63<span className="text-[var(--h-muted)] text-[0.55em]"> / 20</span></span>
                    <span className="flex-1 min-w-0 text-[14px] leading-snug text-[var(--h-soft)]">
                        MSc GPA, top of the programme. Now writing my thesis: <span className="text-[var(--h-fg)] font-medium">Café BI</span>, self-service BI for small cafés.
                    </span>
                    <ArrowRight className="hidden sm:block size-5 shrink-0 text-[var(--h-muted)] group-hover:translate-x-1 group-hover:text-[var(--h-accent)] transition-transform" aria-hidden />
                </a>
                <a href={cv_url} download className="group rounded-[var(--h-r-panel)] col-span-2 lg:col-span-1 p-5 flex items-center justify-between gap-3 bg-[var(--h-accent)] text-[var(--h-on-accent)] hover:bg-[var(--h-accent-hover)] transition-colors">
                    <span>
                        <span className="block text-[17px] font-semibold">Download CV</span>
                        <span className="block text-[13px] opacity-80">PDF</span>
                    </span>
                    <FileDown className="size-6 transition-transform group-hover:translate-y-0.5" aria-hidden />
                </a>
            </div>
        </section>
    );
}

// D: arch. Portrait in a tall arch with a few facts floating around it.
export function HeroArch() {
    const chips = [
        { t: "SQL, Python, TypeScript", cls: "left-[-18%] top-[18%]", d: "0s" },
        { t: "GPA 18.63 / 20", cls: "right-[-16%] top-[42%]", d: "1.2s" },
        { t: "From Mar 2027", cls: "left-[-10%] bottom-[14%]", d: "2.1s" },
    ];
    return (
        <section id="top" className="relative isolate overflow-hidden">
            <div className="h-container pt-10 md:pt-16 pb-14 md:pb-20 grid gap-14 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16 items-center">
                <div className="rise">
                    <p className="inline-flex items-center gap-2 text-[14px] text-[var(--h-muted)]">
                        <span aria-hidden className="h-px w-8 bg-[var(--h-accent)]" />{role}
                    </p>
                    <Name className="mt-4" />
                    <p className="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-[var(--h-soft)] text-pretty">{pitch}</p>
                    <div className="mt-8"><Actions /></div>
                    <a href="#work" className="mt-8 inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--h-accent)] hover:underline underline-offset-4">
                        See the thesis project <ArrowUpRight className="size-4" aria-hidden />
                    </a>
                </div>

                <div className="relative mx-auto w-[230px] sm:w-[280px] lg:w-[300px]">
                    <div aria-hidden className="absolute -inset-5 rounded-t-full rounded-b-[36px] border border-dashed border-[color-mix(in_oklch,var(--h-accent)_45%,transparent)]" />
                    <div className="relative rounded-t-full rounded-b-[28px] overflow-hidden bg-[var(--h-accent-subtle)] shadow-[var(--h-shadow-raise)]">
                        <Portrait sizes="300px" className="block w-full aspect-[3/4] object-cover object-[50%_20%]" />
                    </div>
                    {chips.map((c) => (
                        <span
                            key={c.t}
                            className={`v-float absolute ${c.cls} inline-flex items-center h-9 px-3.5 rounded-full bg-[var(--h-surface)] border border-[var(--h-line)] shadow-[var(--h-shadow-raise)] text-[13px] font-medium whitespace-nowrap`}
                            style={{ animationDelay: c.d }}
                        >
                            {c.t}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}
