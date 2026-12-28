import { CalendarCheck, FileText, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "lucide-legacy";
import { availability_detail, availability_label, cv_url, pitch, role, social_links } from "@/config/personal.tsx";
import { Portrait } from "./shared";

// Text on the left, round portrait with a dashed orbit on the right.
// The text comes first in the markup, so on phones it sits above the photo.
export function Hero() {
    const icon = "h-btn h-btn-secondary h-icon-btn";
    return (
        <section id="top" className="relative isolate overflow-hidden">
            <div className="h-container pt-10 md:pt-16 pb-12 md:pb-16 flex flex-col items-center gap-8 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16 lg:items-center">
                <div className="rise w-full">
                    <p className="text-[15px] font-medium text-[var(--h-accent)]">{role}</p>
                    <h1 className="mt-3 text-[clamp(2.75rem,6.4vw,4.75rem)] leading-[0.98] font-semibold tracking-[-0.045em]">
                        Daniel<br />Freire Mendes
                    </h1>
                    <p className="mt-5 max-w-[54ch] text-[17px] leading-relaxed text-[var(--h-soft)] text-pretty">{pitch}</p>

                    {/* Phones: one row, the two main buttons share the width with the icon buttons */}
                    <div className="mt-8 grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto_auto] gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                        <a href={`mailto:${social_links.email}`} className="h-btn h-btn-primary h-btn-fit">
                            <Mail className="size-4 max-[379px]:hidden" aria-hidden />Email me
                        </a>
                        {/* Opens the PDF in a new tab; the browser's viewer offers the download */}
                        <a href={cv_url} target="_blank" rel="noopener noreferrer" aria-label="View CV (PDF, opens in a new tab)" className="h-btn h-btn-secondary h-btn-fit">
                            <FileText className="size-4 max-[379px]:hidden" aria-hidden />View CV
                        </a>
                        <a href={social_links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className={icon}>
                            <LinkedinIcon className="size-[18px]" aria-hidden />
                        </a>
                        <a href={social_links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className={icon}>
                            <GithubIcon className="size-[18px]" aria-hidden />
                        </a>
                    </div>

                    <p className="mt-6 flex items-start gap-2 text-[14px] leading-snug text-[var(--h-muted)]">
                        <CalendarCheck className="size-4 mt-px shrink-0 text-[var(--h-accent)]" aria-hidden />
                        <span>{availability_label}, {availability_detail}.</span>
                    </p>
                </div>

                <div className="relative m-[18px] lg:mr-4 shrink-0">
                    <span aria-hidden className="h-orbit" />
                    <Portrait
                        sizes="(min-width: 1600px) 17vw, (min-width: 768px) 300px, 176px"
                        className="relative block size-[176px] md:size-[300px] object-cover object-[50%_22%] rounded-full bg-[var(--h-inset)] border-[5px] md:border-8 border-[var(--h-surface)] shadow-[var(--h-shadow-raise)]"
                    />
                </div>
            </div>
        </section>
    );
}
