import { FileDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "lucide-legacy";
import { availability, cv_url, pitch, role, social_links } from "@/config/personal.tsx";

const portraitSet = (ext: "avif" | "webp") =>
    `/img/portrait/portrait-400.${ext} 400w, /img/portrait/portrait-800.${ext} 800w`;
const portraitSizes = "(min-width: 768px) 280px, 200px";

export function Hero() {
    return (
        <section id="top" className="h-container pt-12 md:pt-24 pb-14 md:pb-20">
            <div className="flex flex-col gap-10 lg:grid lg:grid-cols-[1fr_auto] lg:gap-12 lg:items-center">
                <div className="rise order-2 lg:order-1">
                    <p className="inline-flex items-center gap-2 rounded-[14px] border border-[var(--h-line-strong)] bg-[var(--h-surface)] px-3 min-h-7 py-1 text-[13px] leading-snug text-[var(--h-soft)] text-balance">
                        <span aria-hidden className="shrink-0 size-2 rounded-full bg-[var(--h-positive)] text-[var(--h-positive)] live-ring" />
                        {availability}
                    </p>

                    <h1 className="mt-6 text-[clamp(2.5rem,5vw,4rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-balance">
                        Daniel Freire Mendes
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

                <div className="order-1 lg:order-2">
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
                            className="w-[200px] md:w-[280px] h-auto aspect-[4/5] object-cover rounded-[var(--h-r-panel)] bg-[var(--h-inset)] ring-1 ring-[var(--h-line)]"
                        />
                    </picture>
                </div>
            </div>
        </section>
    );
}
