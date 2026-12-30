import Image from "next/image";

import { Prose } from "@/components/Prose";
import { about, profile } from "@/content/profile";

/** The opening of the page: who this is and how to reach them, beside a plain-language account of the research. */
export function About({ cvHref, photoSrc }: { cvHref?: string; photoSrc?: string }) {
    return (
        <section
            id="about"
            className="grid scroll-mt-28 gap-x-16 gap-y-10 pt-10 pb-16 sm:pt-16 sm:pb-20 lg:scroll-mt-20 lg:grid-cols-[250px_minmax(0,1fr)]"
        >
            <div id="current-work" className="scroll-mt-28 self-start">
                {photoSrc && (
                    <Image
                        src={photoSrc}
                        alt={`Portrait of ${profile.name}`}
                        width={200}
                        height={200}
                        priority
                        className="mb-6 h-[160px] w-[160px] object-cover lg:h-[200px] lg:w-[200px]"
                    />
                )}
                <h1 className="font-serif text-[2rem] leading-tight font-medium tracking-tight">{profile.name}</h1>
                <ul className="mt-2 space-y-1 text-[15px] leading-snug text-ink-2">
                    {profile.now.map((item) => (
                        <li key={item.org}>
                            {item.role},{" "}
                            {"href" in item ? (
                                <a className="link" href={item.href}>
                                    {item.org}
                                </a>
                            ) : (
                                item.org
                            )}
                            {"note" in item && <span className="block text-ink-3">{item.note}</span>}
                        </li>
                    ))}
                </ul>
                <p className="mt-5 text-[15px] leading-snug text-accent">{profile.seeking}</p>
                <ul className="mt-5 space-y-1 text-[15px]">
                    <li>
                        <a className="link [overflow-wrap:anywhere] text-ink" href={`mailto:${profile.email}`}>
                            {profile.email}
                        </a>
                    </li>
                    {cvHref && (
                        <li>
                            <a className="link font-medium text-ink" href={cvHref}>
                                CV (PDF)
                            </a>
                        </li>
                    )}
                    {profile.links.map((l) => (
                        <li key={l.href}>
                            <a className="link text-ink-2" href={l.href}>
                                {l.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>

            <div>
                <h2 className="font-serif text-[1.75rem] leading-tight tracking-tight">About</h2>
                <div className="mt-6 max-w-[68ch] space-y-5 text-[17px] leading-[1.75] text-ink-2">
                    {about.map((parts, i) => (
                        <p key={i}>
                            <Prose parts={parts} />
                        </p>
                    ))}
                    <p>
                        {cvHref ? (
                            <>
                                There&apos;s more in my{" "}
                                <a className="link text-ink" href={cvHref}>
                                    CV
                                </a>
                                .
                            </>
                        ) : (
                            <>
                                You can reach me at{" "}
                                <a className="link [overflow-wrap:anywhere] text-ink" href={`mailto:${profile.email}`}>
                                    {profile.email}
                                </a>
                                .
                            </>
                        )}
                    </p>
                </div>
            </div>
        </section>
    );
}
