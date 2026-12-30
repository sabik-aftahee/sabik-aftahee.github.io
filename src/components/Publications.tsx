import { Section, SubHeading } from "@/components/Section";
import { ME, type Publication, pubStats, publications, thesis } from "@/content/publications";

function Authors({ authors }: { authors: string[] }) {
    if (authors.length === 0) return <span className="italic">Authors withheld for double-blind review</span>;
    return (
        <>
            {authors.map((a, i) => (
                <span key={a}>
                    {a === ME ? <strong className="font-semibold text-ink">{a}</strong> : a}
                    {i < authors.length - 1 && ", "}
                </span>
            ))}
        </>
    );
}

function Entry({ pub, n }: { pub: Publication; n: number }) {
    const notes = [pub.authors[0] === ME && "first author", pub.note].filter(Boolean);
    return (
        <li id={`pub-${pub.id}`} className="grid scroll-mt-28 grid-cols-[2.25rem_minmax(0,1fr)] py-4">
            <span className="text-sm text-ink-3">[{n}]</span>
            <div>
                <p className="text-[15px] leading-snug text-ink">
                    {pub.href ? (
                        <a className="link" href={pub.href}>
                            {pub.title}
                        </a>
                    ) : (
                        pub.title
                    )}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink-2">
                    <Authors authors={pub.authors} />
                </p>
                <p className="mt-0.5 text-sm text-ink-2">
                    <span className="italic">
                        {pub.venue}
                        {pub.pages && `, pp. ${pub.pages}`}
                    </span>
                    {notes.length > 0 && ` · ${notes.join(" · ")}`}
                </p>
            </div>
        </li>
    );
}

export function Publications() {
    // One list: papers without published proceedings first, then published ones. Each entry's venue line states its status.
    const pending = publications.filter((p) => p.status !== "published");
    const ordered = [...pending, ...publications.filter((p) => p.status === "published")];

    return (
        <Section id="publications" title="Publications">
            <p className="text-[15px] text-ink-2">
                {pubStats.published} published in 2025, {pubStats.presented} presented and {pubStats.accepted} accepted
                in 2026, {pubStats.inReview} under review.
            </p>

            <ol className="mt-6 divide-y divide-rule">
                {ordered.map((pub, i) => (
                    <Entry key={pub.id} pub={pub} n={i + 1} />
                ))}
            </ol>

            <div className="mt-8">
                <SubHeading>Undergraduate thesis</SubHeading>
                <div className="py-4 pl-9">
                    <p className="text-[15px] leading-snug text-ink">
                        <a className="link" href={thesis.href}>
                            {thesis.title}
                        </a>
                    </p>
                    <p className="mt-1 text-sm text-ink-2">
                        <Authors authors={thesis.authors} />
                    </p>
                    <p className="mt-0.5 text-sm text-ink-2 italic">{thesis.note}</p>
                </div>
            </div>
        </Section>
    );
}
