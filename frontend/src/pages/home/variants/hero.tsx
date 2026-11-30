// TEMP (variant lab): hero variants B–D. A is Hero.
import { useEffect, useState } from "react";
import { ArrowDown, FileDown, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "lucide-legacy";
import { availability_detail, availability_label, cv_url, pitch, role, social_links } from "@/config/personal.tsx";
import { Portrait } from "./shared";

function Ping() {
    return (
        <span aria-hidden className="relative flex size-2">
            <span className="h-ping absolute inset-0 rounded-full bg-current" />
            <span className="relative size-2 rounded-full bg-current" />
        </span>
    );
}

function Actions({ center }: { center?: boolean }) {
    const icon = "h-btn h-btn-secondary h-icon-btn";
    return (
        <div className={`flex flex-wrap items-center gap-3 ${center ? "justify-center" : ""}`}>
            <a href={`mailto:${social_links.email}`} className="h-btn h-btn-primary"><Mail className="size-4" aria-hidden />Email me</a>
            <a href={cv_url} download className="h-btn h-btn-secondary"><FileDown className="size-4" aria-hidden />Download CV</a>
            <div className="flex gap-3">
                <a href={social_links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className={icon}><LinkedinIcon className="size-[18px]" aria-hidden /></a>
                <a href={social_links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className={icon}><GithubIcon className="size-[18px]" aria-hidden /></a>
            </div>
        </div>
    );
}

// B: editorial. The name runs the full width; portrait as a tall rounded crop beside the pitch.
export function HeroEditorial() {
    const facts = [
        ["Role", role],
        ["Based in", "Lisbon, Portugal"],
        ["Available", "March 2027"],
        ["Looking at", "Lisbon or Hamburg"],
    ];
    return (
        <section id="top" className="relative isolate overflow-hidden">
            <div className="h-container pt-10 md:pt-16 pb-10 md:pb-14">
                <p className="rise inline-flex items-center gap-2 text-[13px] font-medium text-[var(--h-positive)]">
                    <Ping /> {availability_label}
                </p>
                <h1 className="rise mt-4 text-[clamp(3rem,11.5vw,8.75rem)] leading-[0.88] font-semibold tracking-[-0.055em]">
                    Daniel Freire<br />
                    <span className="text-[var(--h-muted)]">Mendes</span>
                    {/* Portrait set into the headline as a pill */}
                    <span className="relative inline-block align-[-0.06em] ml-[0.12em] h-[0.78em] w-[1.55em] rounded-full overflow-hidden bg-[var(--h-inset)] shadow-[var(--h-shadow-raise)] [&_img]:size-full [&_img]:object-cover [&_img]:object-[50%_28%]">
                        <Portrait sizes="240px" className="" />
                    </span>
                </h1>

                <div className="mt-10 md:mt-12 grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:gap-12 md:items-end">
                    <p className="max-w-[46ch] text-[clamp(1.125rem,2vw,1.375rem)] leading-snug text-[var(--h-soft)] text-pretty">{pitch}</p>
                    <div className="flex flex-col gap-3 md:items-end">
                        <Actions />
                        <span className="inline-flex items-center gap-1.5 text-[13px] text-[var(--h-muted)]">
                            <MapPin className="size-3.5 text-[var(--h-accent)]" aria-hidden /> Lisbon, Portugal
                        </span>
                    </div>
                </div>

                <dl className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-t border-[var(--h-line-strong)]">
                    {facts.map(([k, v], i) => (
                        <div key={k} className={`pt-4 pb-1 pr-4 ${i > 0 ? "lg:pl-5 lg:border-l border-[var(--h-line)]" : ""} ${i % 2 === 1 ? "pl-5 border-l lg:border-l" : ""}`}>
                            <dt className="text-[12px] text-[var(--h-muted)]">{k}</dt>
                            <dd className="mt-1 text-[15px] font-medium leading-snug">{v}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}

// C: profile card. A tilted ID-style card with the portrait, stacked on a second card.
export function HeroCard() {
    return (
        <section id="top" className="relative isolate overflow-hidden">
            <div aria-hidden className="h-graph h-graph-fade absolute inset-0 -z-10" />
            <div className="h-container pt-10 md:pt-16 pb-12 md:pb-16 grid gap-12 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-16 items-center">
                <div className="rise">
                    <p className="text-[14px] text-[var(--h-muted)]">Hi, I'm</p>
                    <h1 className="mt-2 text-[clamp(2.75rem,6.4vw,4.75rem)] leading-[0.98] font-semibold tracking-[-0.045em]">
                        Daniel<br />Freire Mendes
                    </h1>
                    <p className="mt-4 text-[20px] leading-snug">
                        <span className="v-highlight">{role}</span>
                    </p>
                    <p className="mt-5 max-w-[54ch] text-[17px] leading-relaxed text-[var(--h-soft)] text-pretty">{pitch}</p>
                    <div className="mt-8"><Actions /></div>
                </div>

                <div className="relative mx-auto w-full max-w-[340px] lg:max-w-none">
                    <div aria-hidden className="absolute inset-0 rounded-[24px] bg-[var(--h-accent)] rotate-[5deg] opacity-90" />
                    <figure className="v-card-tilt relative rounded-[24px] bg-[var(--h-surface)] border border-[var(--h-line)] shadow-[var(--h-shadow-raise)] p-3">
                        <div className="relative">
                            <Portrait sizes="340px" className="block w-full aspect-[4/4.2] object-cover object-[50%_22%] rounded-[16px] bg-[var(--h-inset)]" />
                            <span className="absolute left-3 top-3 inline-flex items-center gap-2 h-7 px-2.5 rounded-full bg-[var(--h-surface)] text-[var(--h-positive)] text-[12px] font-medium shadow-[var(--h-shadow-rest)]">
                                <Ping /> {availability_label}
                            </span>
                        </div>
                        <figcaption className="px-2 pt-4 pb-2">
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <p className="text-[17px] font-semibold leading-tight">Daniel Freire Mendes</p>
                                    <p className="mt-0.5 text-[13px] text-[var(--h-muted)]">MSc Business Analytics, Católica</p>
                                </div>
                                <span className="v-mono text-[11px] text-[var(--h-muted)] pt-1">#2027</span>
                            </div>
                            <dl className="mt-4 grid grid-cols-3 gap-2 text-[12px]">
                                {[["From", "Mar 2027"], ["Where", "LIS / HAM"], ["GPA", "18.63"]].map(([k, v]) => (
                                    <div key={k} className="rounded-[10px] bg-[var(--h-inset)] px-2.5 py-2">
                                        <dt className="text-[var(--h-muted)]">{k}</dt>
                                        <dd className="tnum mt-0.5 text-[14px] font-semibold text-[var(--h-fg)]">{v}</dd>
                                    </div>
                                ))}
                            </dl>
                        </figcaption>
                    </figure>
                </div>
            </div>
        </section>
    );
}

// D: query. Centred name; availability answered by a SQL query that "runs" on load.
export function HeroQuery() {
    const [ran, setRan] = useState(false);
    useEffect(() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const t = window.setTimeout(() => setRan(true), reduce ? 0 : 700);
        return () => window.clearTimeout(t);
    }, []);

    const rows: [string, string][] = [
        ["role", role],
        ["status", availability_label.toLowerCase()],
        ["available_from", "2027-03"],
        ["location", "Lisbon | Hamburg"],
    ];

    return (
        <section id="top" className="relative isolate overflow-hidden">
            <div aria-hidden className="h-graph absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_30%,#000_20%,transparent_75%)]" />
            <div className="h-container pt-10 md:pt-14 pb-12 md:pb-16 flex flex-col items-center text-center">
                <div className="relative m-[14px]">
                    <span aria-hidden className="h-orbit !-inset-[14px]" />
                    <Portrait sizes="144px" className="relative block size-[120px] md:size-[144px] object-cover object-[50%_22%] rounded-full bg-[var(--h-inset)] border-[5px] border-[var(--h-surface)] shadow-[var(--h-shadow-raise)]" />
                </div>
                <h1 className="rise mt-6 text-[clamp(2.5rem,7vw,5rem)] leading-[0.95] font-semibold tracking-[-0.05em]">Daniel Freire Mendes</h1>
                <p className="mt-5 max-w-[58ch] text-[17px] leading-relaxed text-[var(--h-soft)] text-pretty">{pitch}</p>

                <div className="mt-8 w-full max-w-[620px] text-left rounded-[16px] bg-[var(--h-surface)] border border-[var(--h-line)] shadow-[var(--h-shadow-raise)] overflow-hidden">
                    <div className="flex items-center justify-between gap-3 px-4 h-10 border-b border-[var(--h-line)] bg-[var(--h-inset)]">
                        <span className="v-mono text-[12px] text-[var(--h-muted)]">query.sql</span>
                        <span className={`inline-flex items-center gap-1.5 text-[12px] ${ran ? "text-[var(--h-positive)]" : "text-[var(--h-muted)]"}`}>
                            <span className={`size-1.5 rounded-full ${ran ? "bg-[var(--h-positive)]" : "bg-[var(--h-muted)] animate-pulse"}`} aria-hidden />
                            {ran ? "1 row" : "running"}
                        </span>
                    </div>
                    <pre className="v-mono px-4 py-3.5 text-[13px] leading-6 overflow-x-auto">
                        <span className="text-[var(--h-accent)]">SELECT</span> role, status, available_from, location{"\n"}
                        <span className="text-[var(--h-accent)]">FROM</span>   candidates{"\n"}
                        <span className="text-[var(--h-accent)]">WHERE</span>  name = <span className="text-[var(--h-positive)]">'Daniel Freire Mendes'</span>;
                    </pre>
                    <dl className={`border-t border-[var(--h-line)] grid sm:grid-cols-2 transition-opacity duration-500 ${ran ? "opacity-100" : "opacity-0"}`}>
                        {rows.map(([k, v], i) => (
                            <div key={k} className={`px-4 py-2.5 border-[var(--h-line)] ${i > 0 ? "border-t" : ""} ${i === 1 ? "sm:border-t-0 sm:border-l" : ""} ${i === 3 ? "sm:border-l" : ""}`}>
                                <dt className="v-mono text-[11px] text-[var(--h-muted)]">{k}</dt>
                                <dd className="mt-0.5 text-[14px] font-medium">{v}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
                <p className="sr-only">{availability_label}: {availability_detail}</p>

                <div className="mt-8"><Actions center /></div>
                <a href="#work" className="mt-10 inline-flex items-center gap-1.5 text-[13px] text-[var(--h-muted)] hover:text-[var(--h-fg)]">
                    See the work <ArrowDown className="size-3.5" aria-hidden />
                </a>
            </div>
        </section>
    );
}
