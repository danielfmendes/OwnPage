import { useState, useEffect } from "react";
import { SidebarProvider, useSidebar } from "@/components/ui/sidebar";
import { DwhSidebar } from "@/components/layout/DwhSidebar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Menu } from "lucide-react";
import { useIsMobile } from "@/utils/use-mobile";

const SIDEBAR_COOKIE_KEY = "sidebar_state";

interface ContentLayoutProps {
    title?: string;
    children: React.ReactNode;
    className?: string;
}

export default function ContentLayout({ title, children, className }: ContentLayoutProps) {
    // Default to open unless the stored value is explicitly "false"
    const [isOpen, setIsOpen] = useState(() => localStorage.getItem(SIDEBAR_COOKIE_KEY) !== "false");

    return (
        <SidebarProvider open={isOpen}>
            <LayoutContent title={title} isOpen={isOpen} setIsOpen={setIsOpen}>
                <div className={`${className ? ` ${className}` : ""}`}>
                    {children}
                </div>
            </LayoutContent>
        </SidebarProvider>
    );
}

interface LayoutContentProps {
    title?: string;
    isOpen: boolean;
    setIsOpen: (val: boolean) => void;
    children: React.ReactNode;
}

function LayoutContent({ title, isOpen, setIsOpen, children }: LayoutContentProps) {
    const { toggleSidebar, openMobile } = useSidebar();
    const isMobile = useIsMobile();
    const leftPosition = isOpen ? "16rem" : "3rem";

    const updateSidebarState = (next: boolean) => {
        localStorage.setItem(SIDEBAR_COOKIE_KEY, String(next));
        setIsOpen(next);
    };

    useEffect(() => {
        if (isMobile) {
            updateSidebarState(openMobile);
        }
    }, [isMobile, openMobile]); // eslint-disable-line react-hooks/exhaustive-deps -- follows the viewport and the mobile sheet; setIsOpen is stable in practice

    const handleToggleSidebar = () => {
        const next = !isOpen;
        updateSidebarState(next);
        toggleSidebar();
    };

    return (
        <>
            <DwhSidebar isOpen={isOpen} />
            <div className="flex flex-col flex-1">
                <Navbar title={title}>
                    {isMobile && (
                        <Button
                            onClick={handleToggleSidebar}
                            variant="outline"
                            size="icon"
                            aria-label="Toggle Sidebar"
                        >
                            <Menu className="h-4 w-4" />
                        </Button>
                    )}
                </Navbar>

                {!isMobile && (
                    <Button
                        onClick={handleToggleSidebar}
                        aria-label="Toggle Sidebar"
                        className="fixed top-10 -translate-x-1/2 rounded-md border border-input shadow-sm
                                   bg-background
                                   dark:bg-[var(--sidebar)]
                                   dark:hover:bg-muted
                                   text-foreground hover:text-accent-foreground
                                   focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring
                                   disabled:pointer-events-none disabled:opacity-50
                                   w-8 h-8 flex items-center justify-center"
                        style={{ zIndex: 50, left: leftPosition }}
                        variant="outline"
                        size="icon"
                        data-sidebar="trigger"
                        data-slot="sidebar-trigger"
                    >
                        {isOpen ? (
                            <ChevronLeft className="h-4 w-4" />
                        ) : (
                            <ChevronRight className="h-4 w-4" />
                        )}
                    </Button>
                )}

                <main className="flex-1 py-4 px-8">{children}</main>
                <Footer />
            </div>
        </>
    );
}
