import { FileDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "lucide-legacy";
import { availability, cv_url, pitch, role, social_links } from "@/config/personal.tsx";

const portraitSet = (ext: "avif" | "webp") =>
    `/img/portrait/portrait-400.${ext} 400w, /img/portrait/portrait-800.${ext} 800w`;
const portraitSizes = "(min-width: 768px) 300px, 208px";

export function Hero() {
    return (
        <section id="top" className="relative isolate overflow-hidden">
            <div aria-hidden className="h-graph h-graph-fade absolute inset-0 -z-10" />
            <div className="h-container pt-14 md:pt-24 pb-12 md:pb-16 flex flex-col gap-12 lg:grid lg:grid-cols-[1fr_auto] lg:gap-16 lg:items-center">
                <div className="rise order-2 lg:order-1">
                    <p className="inline-flex items-center gap-2 rounded-[14px] border border-[var(--h-line-strong)] bg-[var(--h-surface)] px-3 min-h-7 py-1 text-[13px] leading-snug text-[var(--h-soft)] text-balance">
                        <span aria-hidden className="shrink-0 size-2 rounded-full bg-[var(--h-positive)] text-[var(--h-positive)] live-ring" />
                        {availability}
                    </p>

                    <h1 className="mt-6 text-[clamp(2.75rem,6.4vw,4.75rem)] leading-[0.98] font-semibold tracking-[-0.045em]">
                        Daniel<br />Freire Mendes
                    </h1>
                    <p className="mt-3 text-[20px] leading-snug text-[var(--h-soft)]">{role}</p>
                    <p className="mt-5 max-w-[54ch] text-[17px] leading-relaxed text-[var(--h-soft)] text-pretty">{pitch}</p>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <a href={`mailto:${social_links.email}`} className="h-btn h-btn-primary">
                            <Mail className="size-4" aria-hidden />
                            Email me
                        </a>
                        <a href={cv_url} download className="h-btn h-btn-secondary">
                            <FileDown className="size-4" aria-hidden />
                            <span className="sm:hidden">CV</span>
                            <span className="hidden sm:inline">Download CV</span>
                        </a>
                        {/* Grouped so the two icon buttons never wrap apart */}
                        <div className="flex gap-3">
                            <a
                                href={social_links.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn profile"
                                className="h-btn h-btn-secondary h-icon-btn"
                            >
                                <LinkedinIcon className="size-[18px]" aria-hidden />
                            </a>
                            <a
                                href={social_links.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub profile"
                                className="h-btn h-btn-secondary h-icon-btn"
                            >
                                <GithubIcon className="size-[18px]" aria-hidden />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="order-1 lg:order-2 relative self-center lg:mr-4 m-[18px]">
                    <span aria-hidden className="h-orbit" />
                    <picture>
                        <source type="image/avif" srcSet={portraitSet("avif")} sizes={portraitSizes} />
                        <source type="image/webp" srcSet={portraitSet("webp")} sizes={portraitSizes} />
                        <img
                            src="/img/portrait/portrait-800.jpg"
                            width={800}
                            height={1000}
                            alt="Portrait of Daniel Freire Mendes"
                            fetchPriority="high"
                            decoding="async"
                            className="relative block size-[208px] md:size-[300px] object-cover object-[50%_22%] rounded-full bg-[var(--h-inset)] border-[6px] md:border-8 border-[var(--h-surface)] shadow-[var(--h-shadow-raise)]"
                        />
                    </picture>
                </div>
            </div>
        </section>
    );
}
