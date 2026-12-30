import { profile } from "@/content/profile";

export function Contact({ cvHref, updated }: { cvHref?: string; updated: string }) {
    return (
        // Extra bottom room lets the tour's last stop scroll clear of the tour's panel.
        <section
            id="contact"
            className="scroll-mt-28 border-t border-rule pt-14 pb-40 sm:pt-20 sm:pb-52 lg:scroll-mt-20"
        >
            <h2 className="font-serif text-[1.75rem] leading-tight tracking-tight">Contact</h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-2">
                If my work fits yours, I&apos;d be glad to hear from you.
            </p>
            <div id="contact-actions" className="mt-6">
                <p>
                    <a
                        className="link font-serif text-[1.35rem] [overflow-wrap:anywhere] text-ink sm:text-[1.6rem]"
                        href={`mailto:${profile.email}`}
                    >
                        {profile.email}
                    </a>
                </p>
                <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[15px] text-ink-2">
                    {cvHref && (
                        <a className="link font-medium text-ink" href={cvHref}>
                            CV (PDF)
                        </a>
                    )}
                    {profile.links.map((l) => (
                        <a key={l.href} className="link" href={l.href}>
                            {l.label}
                        </a>
                    ))}
                </p>
            </div>
            <p className="mt-16 text-sm text-ink-3">
                Updated {updated}. The lung scan in the tour is from{" "}
                <a className="link" href="https://doi.org/10.5281/zenodo.3835682">
                    Learn2Reg Lung CT
                </a>
                , CC BY 4.0, with the outline drawn on top.
            </p>
        </section>
    );
}
