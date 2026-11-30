// TEMP (variant lab): contact variants C–D. A (and B, your pick) is Contact.
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, FileDown, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "lucide-legacy";
import { availability_detail, contact_blurb, cv_url, location, social_links } from "@/config/personal.tsx";

function useCopy() {
    const [copied, setCopied] = useState(false);
    const t = useRef<number | undefined>(undefined);
    useEffect(() => () => window.clearTimeout(t.current), []);
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(social_links.email);
            setCopied(true);
            window.clearTimeout(t.current);
            t.current = window.setTimeout(() => setCopied(false), 1500);
        } catch { /* clipboard unavailable */ }
    };
    return { copied, copy };
}

const [mailUser, mailDomain] = social_links.email.split("@");

function CopyButton() {
    const { copied, copy } = useCopy();
    return (
        <button type="button" onClick={copy} aria-label="Copy email address" className="h-btn h-btn-secondary h-btn-sm shrink-0 min-w-[5.5rem]">
            {copied ? <Check className="size-3.5" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
            <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
    );
}

// C: postcard. Message on the left, address lines and a stamp on the right, split by a rule.
export function ContactPostcard() {
    const line = "flex items-center gap-3 min-h-11 border-b border-dashed border-[var(--h-line-strong)] text-[15px]";
    return (
        <div className="relative">
            <div aria-hidden className="absolute inset-0 translate-x-2 translate-y-2 rounded-[var(--h-r-panel)] bg-[var(--h-inset)] border border-[var(--h-line)]" />
            <div className="relative h-card rounded-[var(--h-r-panel)] p-6 sm:p-8 md:p-12 grid gap-10 lg:grid-cols-2 lg:gap-0">
                <div className="lg:pr-12">
                    <h2 className="h-h2">Let's talk</h2>
                    <p className="mt-4 max-w-[44ch] text-[17px] leading-relaxed text-[var(--h-soft)]">{contact_blurb}</p>
                    <p className="mt-6 text-[15px] italic text-[var(--h-muted)]">Daniel</p>
                    <a href={`mailto:${social_links.email}`} className="h-btn h-btn-primary mt-8"><Mail className="size-4" aria-hidden />Email me</a>
                </div>
                <div className="relative lg:border-l lg:border-[var(--h-line-strong)] lg:pl-12 flex flex-col">
                    {/* Stamp: the availability, with a perforated edge */}
                    <div className="self-end v-stamp grid place-items-center w-[104px] h-[124px] rotate-[3deg] text-center">
                        <div className="w-[84px] h-[104px] rounded-[4px] border-2 border-[var(--h-accent)] text-[var(--h-accent)] flex flex-col items-center justify-center px-1">
                            <span className="text-[10px] font-semibold">AVAILABLE</span>
                            <span className="tnum text-[22px] leading-none font-semibold mt-1">03</span>
                            <span className="tnum text-[13px] font-semibold">2027</span>
                            <span className="text-[9.5px] mt-1.5 leading-tight">LIS / HAM</span>
                        </div>
                    </div>
                    <div className="mt-6 lg:mt-auto space-y-1">
                        <div className={`${line} flex-wrap py-1`}>
                            <Mail className="size-4 text-[var(--h-muted)]" aria-hidden />
                            <a href={`mailto:${social_links.email}`} className="[overflow-wrap:anywhere] font-medium hover:text-[var(--h-accent)]">{mailUser}<wbr />@{mailDomain}</a>
                            <CopyButton />
                        </div>
                        <a href={social_links.linkedin} target="_blank" rel="noopener noreferrer" className={`${line} hover:text-[var(--h-accent)]`}><LinkedinIcon className="size-4 text-[var(--h-muted)]" aria-hidden />LinkedIn</a>
                        <a href={social_links.github} target="_blank" rel="noopener noreferrer" className={`${line} hover:text-[var(--h-accent)]`}><GithubIcon className="size-4 text-[var(--h-muted)]" aria-hidden />GitHub</a>
                        <p className={line}><MapPin className="size-4 text-[var(--h-muted)]" aria-hidden />{location}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

// D: calendar. March 2027 with the start highlighted, next to the email and links.
export function ContactCalendar() {
    // March 2027 starts on a Monday and has 31 days.
    const days = Array.from({ length: 31 }, (_, i) => i + 1);
    const link = "group flex items-center justify-between gap-3 min-h-12 px-4 rounded-[var(--h-r-control)] hover:bg-[var(--h-inset)] transition-colors text-[15px]";
    return (
        <div className="h-card rounded-[var(--h-r-panel)] p-6 sm:p-8 md:p-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14 items-center">
            <div>
                <h2 className="h-h2">Let's talk</h2>
                <p className="mt-3 max-w-[48ch] text-[17px] leading-relaxed text-[var(--h-soft)]">{contact_blurb}</p>
                <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <a href={`mailto:${social_links.email}`} className="h-btn h-btn-primary"><Mail className="size-4" aria-hidden />Email me</a>
                    <CopyButton />
                </div>
                <ul className="mt-6 grid sm:grid-cols-3 gap-1 -mx-4">
                    <li><a href={social_links.linkedin} target="_blank" rel="noopener noreferrer" className={link}><span className="inline-flex items-center gap-2.5"><LinkedinIcon className="size-4" aria-hidden />LinkedIn</span><ArrowUpRight className="size-4 text-[var(--h-muted)] group-hover:text-[var(--h-accent)]" aria-hidden /></a></li>
                    <li><a href={social_links.github} target="_blank" rel="noopener noreferrer" className={link}><span className="inline-flex items-center gap-2.5"><GithubIcon className="size-4" aria-hidden />GitHub</span><ArrowUpRight className="size-4 text-[var(--h-muted)] group-hover:text-[var(--h-accent)]" aria-hidden /></a></li>
                    <li><a href={cv_url} download className={link}><span className="inline-flex items-center gap-2.5"><FileDown className="size-4" aria-hidden />CV</span><ArrowUpRight className="size-4 text-[var(--h-muted)] group-hover:text-[var(--h-accent)]" aria-hidden /></a></li>
                </ul>
            </div>
            <figure className="rounded-[var(--h-r-card)] border border-[var(--h-line)] bg-[var(--h-inset)] p-5" aria-label={availability_detail}>
                <figcaption className="flex items-baseline justify-between">
                    <span className="text-[15px] font-semibold">March 2027</span>
                    <span className="text-[12px] text-[var(--h-muted)]">Lisbon or Hamburg</span>
                </figcaption>
                <div aria-hidden className="mt-4 grid grid-cols-7 gap-1 text-center">
                    {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <span key={i} className="text-[11px] text-[var(--h-muted)] pb-1">{d}</span>)}
                    {days.map((d) => (
                        <span
                            key={d}
className="tnum grid place-items-center aspect-square rounded-[8px] text-[13px] bg-[var(--h-accent-subtle)] text-[var(--h-fg)]"
                        >
                            {d}
                        </span>
                    ))}
                </div>
                <p className="mt-4 flex items-center gap-2 text-[13px] text-[var(--h-soft)]">
                    <span aria-hidden className="size-2.5 rounded-full bg-[var(--h-accent)]" />Full-time from March 2027
                </p>
            </figure>
        </div>
    );
}
