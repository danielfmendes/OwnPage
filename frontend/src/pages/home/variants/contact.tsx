// TEMP (variant lab): contact variants B–D. A is Contact.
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

// B: big type. One oversized line, the address as the call to action.
export function ContactBig() {
    const { copied, copy } = useCopy();
    return (
        <div className="border-t border-[var(--h-line-strong)] pt-10 md:pt-14">
            <p className="text-[14px] text-[var(--h-muted)]">{availability_detail}</p>
            <h2 className="mt-3 text-[clamp(2.5rem,8vw,6rem)] leading-[0.92] font-semibold tracking-[-0.05em]">
                Have data that<br />needs a story?
            </h2>
            <p className="mt-6 max-w-[52ch] text-[17px] leading-relaxed text-[var(--h-soft)]">{contact_blurb}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href={`mailto:${social_links.email}`} className="group inline-flex items-center gap-2 text-[clamp(1.125rem,3vw,1.75rem)] font-medium [overflow-wrap:anywhere] underline decoration-[var(--h-accent)] decoration-2 underline-offset-[6px] hover:text-[var(--h-accent)]">
                    {mailUser}<wbr />@{mailDomain}
                    <ArrowUpRight className="size-6 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </a>
                <button type="button" onClick={copy} aria-label="Copy email address" className="h-btn h-btn-secondary h-btn-sm min-w-[5.5rem]">
                    {copied ? <Check className="size-3.5" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
                    <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
                </button>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[15px] text-[var(--h-soft)]">
                <li><a href={social_links.linkedin} target="_blank" rel="noopener noreferrer" className="h-tap inline-flex items-center gap-2 hover:text-[var(--h-fg)]"><LinkedinIcon className="size-4" aria-hidden />LinkedIn</a></li>
                <li><a href={social_links.github} target="_blank" rel="noopener noreferrer" className="h-tap inline-flex items-center gap-2 hover:text-[var(--h-fg)]"><GithubIcon className="size-4" aria-hidden />GitHub</a></li>
                <li><a href={cv_url} download className="h-tap inline-flex items-center gap-2 hover:text-[var(--h-fg)]"><FileDown className="size-4" aria-hidden />CV (PDF)</a></li>
                <li className="h-tap inline-flex items-center gap-2"><MapPin className="size-4" aria-hidden />{location}</li>
            </ul>
        </div>
    );
}

// C: terminal. Commands and their output, dark in both themes.
export function ContactTerminal() {
    const { copied, copy } = useCopy();
    const prompt = <span className="text-[var(--h-positive)] select-none">~ $ </span>;
    const link = "underline decoration-[var(--h-line-strong)] underline-offset-4 hover:text-[var(--h-accent)] hover:decoration-[var(--h-accent)]";
    return (
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-12 items-center">
            <div>
                <h2 className="h-h2">Let's talk</h2>
                <p className="mt-3 max-w-[44ch] text-[17px] leading-relaxed text-[var(--h-soft)]">{contact_blurb}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                    <a href={`mailto:${social_links.email}`} className="h-btn h-btn-primary"><Mail className="size-4" aria-hidden />Email me</a>
                    <a href={cv_url} download className="h-btn h-btn-secondary"><FileDown className="size-4" aria-hidden />Download CV</a>
                </div>
            </div>
            <div className="v-force-dark rounded-[16px] bg-[var(--h-canvas)] border border-[var(--h-line-strong)] shadow-[var(--h-shadow-raise)] overflow-hidden text-[var(--h-fg)]">
                <div className="flex items-center gap-1.5 px-4 h-9 border-b border-[var(--h-line)]">
                    {["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} aria-hidden className="size-2.5 rounded-full" style={{ background: c }} />)}
                    <span className="v-mono ml-3 text-[12px] text-[var(--h-muted)]">contact.sh</span>
                </div>
                <div className="v-mono p-4 md:p-5 text-[13px] leading-7 overflow-x-auto">
                    <p>{prompt}whoami</p>
                    <p className="text-[var(--h-soft)]">daniel, data analyst + analytics engineer</p>
                    <p className="mt-2">{prompt}cat availability.txt</p>
                    <p className="text-[var(--h-soft)]">{availability_detail}</p>
                    <p className="mt-2">{prompt}contact --all</p>
                    <p className="flex flex-wrap items-center gap-x-3">
                        <span className="text-[var(--h-muted)]">email&nbsp;&nbsp;&nbsp;</span>
                        <a href={`mailto:${social_links.email}`} className={`${link} [overflow-wrap:anywhere]`}>{social_links.email}</a>
                        <button type="button" onClick={copy} aria-label="Copy email address" className="text-[var(--h-muted)] hover:text-[var(--h-fg)] inline-flex items-center gap-1">
                            {copied ? <Check className="size-3.5" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}<span aria-live="polite">{copied ? "copied" : "copy"}</span>
                        </button>
                    </p>
                    <p><span className="text-[var(--h-muted)]">linkedin </span><a href={social_links.linkedin} target="_blank" rel="noopener noreferrer" className={link}>in/daniel-freire-mendes</a></p>
                    <p><span className="text-[var(--h-muted)]">github&nbsp;&nbsp; </span><a href={social_links.github} target="_blank" rel="noopener noreferrer" className={link}>danielfmendes</a></p>
                    <p><span className="text-[var(--h-muted)]">location </span>{location}</p>
                    <p className="mt-2">{prompt}<span className="v-caret" aria-hidden /></p>
                </div>
            </div>
        </div>
    );
}

// D: split. An accent panel with the pitch, and big link rows beside it.
export function ContactSplit() {
    const { copied, copy } = useCopy();
    const rows = [
        { label: "LinkedIn", sub: "in/daniel-freire-mendes", href: social_links.linkedin, Icon: LinkedinIcon },
        { label: "GitHub", sub: "danielfmendes", href: social_links.github, Icon: GithubIcon },
        { label: "CV", sub: "PDF download", href: cv_url, Icon: FileDown, download: true },
    ];
    return (
        <div className="grid gap-3 lg:grid-cols-2">
            <div className="rounded-[var(--h-r-panel)] bg-[var(--h-accent)] text-[var(--h-on-accent)] p-7 md:p-10 flex flex-col relative isolate overflow-hidden">
                <div aria-hidden className="absolute -right-16 -bottom-16 size-64 rounded-full border-[28px] border-current opacity-10 -z-10" />
                <p className="text-[13px] font-medium opacity-80">{availability_detail}</p>
                <h2 className="mt-3 text-[clamp(2rem,4.5vw,3rem)] leading-[1] font-semibold tracking-[-0.04em]">Let's work<br />together.</h2>
                <p className="mt-4 max-w-[42ch] text-[16px] leading-relaxed opacity-90">{contact_blurb}</p>
                <div className="mt-8 lg:mt-auto lg:pt-10 flex flex-wrap items-center gap-3">
                    <a href={`mailto:${social_links.email}`} className="h-btn bg-[var(--h-on-accent)] text-[var(--h-accent)] hover:opacity-90"><Mail className="size-4" aria-hidden />Email me</a>
                    <button type="button" onClick={copy} className="h-btn border border-current/30 hover:bg-white/10 min-w-[8.5rem]">
                        {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
                        <span aria-live="polite">{copied ? "Copied" : "Copy address"}</span>
                    </button>
                </div>
            </div>
            <ul className="h-card rounded-[var(--h-r-panel)] divide-y divide-[var(--h-line)] overflow-hidden flex flex-col">
                {rows.map(({ label, sub, href, Icon, download }) => (
                    <li key={label} className="flex-1">
                        <a
                            href={href}
                            {...(download ? { download: true } : { target: "_blank", rel: "noopener noreferrer" })}
                            className="group h-full flex items-center gap-4 px-6 md:px-8 py-5 hover:bg-[var(--h-inset)] transition-colors"
                        >
                            <span aria-hidden className="grid place-items-center size-11 rounded-full bg-[var(--h-inset)] group-hover:bg-[var(--h-surface)]"><Icon className="size-5" /></span>
                            <span className="flex-1 min-w-0">
                                <span className="block text-[20px] md:text-[24px] font-semibold tracking-[-0.02em]">{label}</span>
                                <span className="block text-[13px] text-[var(--h-muted)] truncate">{sub}</span>
                            </span>
                            <ArrowUpRight className="size-5 text-[var(--h-muted)] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[var(--h-accent)]" aria-hidden />
                        </a>
                    </li>
                ))}
                <li className="flex items-center gap-4 px-6 md:px-8 py-5 text-[15px] text-[var(--h-soft)]">
                    <span aria-hidden className="grid place-items-center size-11 rounded-full bg-[var(--h-inset)]"><MapPin className="size-5" /></span>
                    {location}
                </li>
            </ul>
        </div>
    );
}
