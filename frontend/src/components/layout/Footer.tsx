import {Link, NavLink, useLocation} from "react-router-dom";
import {useTranslation} from "react-i18next";
import {GithubIcon, LinkedinIcon} from "lucide-legacy";
import {social_links} from "@/config/personal.tsx";

export function Footer() {
    const location = useLocation();
    const isHomePage = location.pathname === "/";
    const isDwhContext = location.pathname.startsWith("/dwh") || location.state?.fromDwh === true;
    const {t} = useTranslation();
    const year = new Date().getFullYear();

    const getNavLinkClass = (isActive: boolean) =>
        `hover:text-foreground transition-colors ${
            isActive ? "text-foreground font-medium" : ""
        }`;

    return (
        <footer className="border-t bg-background">
            <div
                className={`${isHomePage ? "max-w-(--wide-text) md:px-8" : "max-w-(--wide-app)"} mx-auto px-6 py-4 md:py-0 md:h-14 flex flex-col md:flex-row items-center justify-between text-xs text-muted-foreground gap-4 md:gap-0`}>

                <div className="flex items-center gap-2">
                    {isHomePage ? (
                        <span className="font-semibold text-foreground whitespace-nowrap">
                            Daniel Freire Mendes
                        </span>
                    ) : (
                        <Link
                            to="/"
                            className="font-semibold text-foreground whitespace-nowrap hover:text-primary transition-colors"
                        >
                            Daniel Freire Mendes
                        </Link>
                    )}
                    <span className="hidden sm:inline">|</span>
                    <span className="whitespace-nowrap">&copy; {year} {t("label.rightsReserved")}</span>
                </div>

                <div className="flex items-center gap-4 sm:gap-6">
                    <nav className="flex items-center gap-3 sm:gap-4">
                        <NavLink
                            to="/legal"
                            state={{fromDwh: isDwhContext}}
                            className={({isActive}) => `pointer-coarse:py-3.5 pointer-coarse:-my-3.5 ${getNavLinkClass(isActive)}`}
                        >
                            Legal &amp; Privacy
                        </NavLink>
                    </nav>

                    <div className="w-px h-4 bg-border"/>

                    <div className="flex items-center gap-3 pointer-coarse:gap-7">
                        <a href={social_links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"
                           className="pointer-coarse:p-3.5 pointer-coarse:-m-3.5 hover:text-foreground transition-colors">
                            <GithubIcon size="1rem"/>
                        </a>
                        <a href={social_links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"
                           className="pointer-coarse:p-3.5 pointer-coarse:-m-3.5 hover:text-foreground transition-colors">
                            <LinkedinIcon size="1rem"/>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}