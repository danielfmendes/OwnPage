import { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "lucide-legacy";
import { contact_blurb, location, social_links } from "@/config/personal.tsx";

const [mailUser, mailDomain] = social_links.email.split("@");

export function Contact() {
    const [copied, setCopied] = useState(false);
    const timer = useRef<number | undefined>(undefined);

    useEffect(() => () => window.clearTimeout(timer.current), []);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(social_links.email);
            setCopied(true);
            window.clearTimeout(timer.current);
            timer.current = window.setTimeout(() => setCopied(false), 1500);
        } catch {
            // Clipboard unavailable (insecure context); the mailto button still works.
        }
    };

    const row = "flex items-center gap-3 min-h-11 text-[15px] text-[var(--h-soft)]";
    const link = `${row} rounded-[var(--h-r-tag)] hover:text-[var(--h-fg)] transition-colors duration-[var(--h-dur)]`;

    return (
        <div className="h-card relative isolate overflow-hidden rounded-[var(--h-r-panel)] p-6 sm:p-8 md:p-12 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 [&>*]:min-w-0">
            {/* Same graph paper as the hero, so the page opens and closes on it */}
            <div aria-hidden className="h-graph absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_80%_at_0%_0%,#000_10%,transparent_70%)]" />
            <div>
                <h2 className="h-h2">Let's talk</h2>
                <p className="mt-3 max-w-[44ch] text-[17px] leading-relaxed text-[var(--h-soft)]">{contact_blurb}</p>
                <a href={`mailto:${social_links.email}`} className="h-btn h-btn-primary mt-8">
                    <Mail className="size-4" aria-hidden />
                    Email me
                </a>
            </div>

            <div className="lg:border-l lg:border-[var(--h-line)] lg:pl-10 flex flex-col justify-center">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="[overflow-wrap:anywhere] text-[15px] font-medium text-[var(--h-fg)]">
                        {/* Prefer breaking before the @ on narrow screens */}
                        {mailUser}<wbr />@{mailDomain}
                    </span>
                    <button
                        type="button"
                        onClick={copy}
                        aria-label="Copy email address"
                        className="h-btn h-btn-secondary h-btn-sm shrink-0 min-w-[5.5rem]"
                    >
                        {copied ? <Check className="size-3.5" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
                        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
                    </button>
                </div>
                <div className="mt-4 border-t border-[var(--h-line)] pt-3 flex flex-col">
                    <a href={social_links.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
                        <LinkedinIcon className="size-4" aria-hidden /> LinkedIn
                    </a>
                    <a href={social_links.github} target="_blank" rel="noopener noreferrer" className={link}>
                        <GithubIcon className="size-4" aria-hidden /> GitHub
                    </a>
                    <p className={row}>
                        <MapPin className="size-4" aria-hidden /> {location}
                    </p>
                </div>
            </div>
        </div>
    );
}
