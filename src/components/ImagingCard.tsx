import Image from "next/image";

import { LinkButtons } from "@/components/LinkButtons";
import type { Figure, ImagingPaper, ImagingProject } from "@/content/imaging";
import type { Link } from "@/content/more";
import { pubById } from "@/content/publications";

/** Papers take their title, authors, venue and paper link from the publication list; projects carry their own. */
function describe(entry: ImagingPaper | ImagingProject) {
    if (!("pubId" in entry))
        return { id: entry.id, title: entry.title, meta: entry.meta, links: entry.links, award: undefined };
    const pub = pubById(entry.pubId);
    const links: Link[] = pub.href ? [{ label: "Paper", href: pub.href }, ...entry.links] : entry.links;
    return {
        id: pub.id,
        title: pub.title,
        meta: `Paper · ${pub.venueShort}`,
        award: pub.note,
        links,
    };
}

/** Links to the full-size picture. `eager` pictures load right away, so nobody scrolls past an empty frame. */
function Picture({ figure, className, eager }: { figure: Figure; className: string; eager?: boolean }) {
    return (
        <a href={figure.src.src} className="block">
            <Image
                src={figure.src}
                alt={figure.alt}
                loading={eager ? "eager" : "lazy"}
                placeholder="blur"
                className={className}
            />
        </a>
    );
}

function Point({ label, children }: { label: string; children: string }) {
    return (
        <p>
            <strong className="font-semibold text-ink">{label}.</strong> {children}
        </p>
    );
}

/** One piece of imaging work: picture, venue, title, the finding in a sentence or two, and links. Details fold out. */
export function ImagingCard({ entry, eager }: { entry: ImagingPaper | ImagingProject; eager?: boolean }) {
    const { id, title, meta, links, award } = describe(entry);
    const { figure, example } = entry;
    const caption = example?.caption ?? figure.caption;

    return (
        <article id={id} className="flex scroll-mt-28 flex-col border border-rule lg:scroll-mt-20">
            {/* Diagrams have dark lines on white, so the picture area stays white in dark mode. */}
            <div className="border-b border-rule bg-white">
                <Picture figure={figure} eager={eager} className="aspect-[15/8] h-auto w-full object-contain p-2.5" />
            </div>
            <div className="flex flex-1 flex-col p-5">
                <p className="text-sm text-ink-2">{meta}</p>
                {award && <p className="text-sm font-medium text-ink">{award}</p>}
                <h4 className="mt-1 font-serif text-[1.15rem] leading-snug">{title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-2">{entry.summary}</p>
                <details className="mt-3 mb-5 text-sm leading-relaxed text-ink-2">
                    <summary className="w-fit cursor-pointer text-ink underline-offset-4 hover:underline">
                        Details
                    </summary>
                    <div className="mt-3 space-y-3">
                        <Point label="Problem">{entry.problem}</Point>
                        <Point label="Approach">{entry.approach}</Point>
                        {entry.result && <Point label="Result">{entry.result}</Point>}
                        {example && (
                            <div className="border border-rule bg-white p-2">
                                <Picture figure={example} className="h-auto w-full" />
                            </div>
                        )}
                        {caption && <p className="leading-snug text-ink-3">{caption}</p>}
                    </div>
                </details>
                <div className="mt-auto">
                    <LinkButtons links={links} about={title} />
                </div>
            </div>
        </article>
    );
}
