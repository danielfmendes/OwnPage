import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import ContentLayout from "@/components/layout/ContentLayout";
import { social_links } from "@/config/personal.tsx";
import { SiteNav } from "@/pages/home/SiteNav";
import "@/pages/home/home.css";

const LAST_UPDATED = "30 November 2026";

function Block({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section className="grid gap-2 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-8 py-6 first:pt-0">
            <h2 className="text-[15px] leading-6 font-semibold text-[var(--h-fg,var(--foreground))]">{title}</h2>
            <div className="space-y-2">{children}</div>
        </section>
    );
}

export default function LegalPage() {
    const location = useLocation();
    const isFromDwh = location.state?.fromDwh;
    const mail = (
        <a href={`mailto:${social_links.email}`} className="text-[var(--h-accent,var(--foreground))] underline underline-offset-4 [overflow-wrap:anywhere]">
            {social_links.email}
        </a>
    );

    const content = (
        <div className="mx-auto max-w-(--wide-text) px-6 md:px-8 py-12 md:py-20">
            <h1 className="text-[clamp(2rem,4vw,2.75rem)] leading-tight font-semibold tracking-[-0.03em] text-[var(--h-fg,var(--foreground))]">
                Legal notice &amp; privacy
            </h1>
            <p className="mt-2 text-sm text-[var(--h-muted,var(--muted-foreground))]">Last updated: {LAST_UPDATED}</p>

            <div className="mt-10 md:mt-14 divide-y divide-[var(--h-line,var(--border))] text-[15px] leading-relaxed text-[var(--h-soft,var(--muted-foreground))] [&_p]:max-w-[68ch]">
                <Block title="Who runs this site">
                    <p>
                        This is the personal, non-commercial portfolio of Daniel Freire Mendes. It shows my CV and
                        demo projects. Contact: {mail}.
                    </p>
                </Block>

                <Block title="Hosting">
                    <p>
                        The site and its API run on Cloudflare (Pages, Workers, D1). When you visit, Cloudflare
                        processes technical data such as your IP address, browser and the requested page to deliver
                        and protect the site. I do not use analytics, tracking or advertising cookies.
                    </p>
                </Block>

                <Block title="Demo accounts (login for the chat and data-warehouse demos)">
                    <p>
                        If you register, I store your username, email address, date of birth and a hashed password
                        (bcrypt) in a Cloudflare D1 database, only so you can log in to the demos. If email
                        confirmation is enabled, your address is passed to the email service Resend to send the
                        confirmation link. After login, a strictly necessary cookie (<code>authToken</code>, HttpOnly,
                        valid for 15 minutes) keeps you signed in.
                    </p>
                </Block>

                <Block title="Chat demo">
                    <p>
                        Messages you send in the chat demo are processed by Cloudflare Workers AI to generate the
                        answer and are stored with your chat session so you can see your history. Please don't
                        enter personal or sensitive information.
                    </p>
                </Block>

                <Block title="Surveys and project demos">
                    <p>
                        The causality survey stores your answers and the optional details you give (age,
                        nationality, profession, device type) without your name or email. The other project demos
                        do not store personal data. Theme, language and quiz progress are saved only in your
                        browser&apos;s local storage.
                    </p>
                </Block>

                <Block title="Your rights">
                    <p>
                        Under the GDPR you can ask for access to, correction or deletion of your data, and object to
                        its processing. Write to {mail} and I will handle it, for example by deleting your demo
                        account. You can also complain to a data protection authority.
                    </p>
                </Block>
            </div>
        </div>
    );

    if (isFromDwh) return <ContentLayout>{content}</ContentLayout>;
    return (
        <div className="home min-h-screen">
            <SiteNav variant="page" />
            {content}
        </div>
    );
}
