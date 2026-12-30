import Link from "next/link";

import { ThemeToggle } from "@/components/ThemeToggle";
import { profile } from "@/content/profile";

export type PageKey = "home" | "projects" | "activities" | "honors";

const nav: { label: string; href: string; page?: PageKey }[] = [
    { label: "About", href: "/#about" },
    { label: "Research", href: "/#research" },
    { label: "Medical imaging", href: "/#medical-imaging" },
    { label: "Publications", href: "/#publications" },
    { label: "Projects", href: "/projects", page: "projects" },
    { label: "Activities", href: "/activities", page: "activities" },
    { label: "Honors", href: "/honors", page: "honors" },
];

export function SiteHeader({ cvHref, current = "home" }: { cvHref?: string; current?: PageKey }) {
    const links = nav.map((item) => {
        const active = item.page === current;
        return (
            <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap hover:text-ink ${
                    active ? "text-ink underline decoration-accent decoration-2 underline-offset-[6px]" : ""
                }`}
            >
                {item.label}
            </Link>
        );
    });

    return (
        <header className="no-print sticky top-0 z-40 border-b border-rule bg-paper">
            <div className="mx-auto flex h-14 max-w-[1080px] items-center justify-between px-5 sm:px-8">
                <Link href="/" className="font-serif text-lg tracking-tight">
                    {profile.name}
                </Link>
                <div className="flex items-center gap-4 text-sm text-ink-2 sm:gap-6">
                    <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
                        {links}
                    </nav>
                    {cvHref && (
                        <a href={cvHref} className="link font-medium whitespace-nowrap text-ink">
                            CV (PDF)
                        </a>
                    )}
                    <ThemeToggle />
                </div>
            </div>
            <nav
                aria-label="Main"
                className="flex gap-5 overflow-x-auto border-t border-rule px-5 py-2.5 text-sm text-ink-2 sm:px-8 lg:hidden"
            >
                {links}
            </nav>
        </header>
    );
}
