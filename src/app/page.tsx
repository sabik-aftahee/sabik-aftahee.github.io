import { Contact } from "@/components/Contact";
import { About } from "@/components/About";
import { Publications } from "@/components/Publications";
import { Experience, Honors } from "@/components/Record";
import { ResearchPath } from "@/components/ResearchPath";
import { SiteHeader } from "@/components/SiteHeader";
import { Tour } from "@/components/tour/Tour";
import { experience, profile } from "@/content/profile";
import { getAssets } from "@/lib/files";
import { siteUrl } from "@/lib/site";

// Evaluated when the static page is built, so it tracks the last deploy.
const updated = new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" });

const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: siteUrl,
    email: `mailto:${profile.email}`,
    jobTitle: "AI Engineer",
    worksFor: { "@type": "Organization", name: "SysModeler, Inc." },
    alumniOf: { "@type": "CollegeOrUniversity", name: experience.education[0].org },
    sameAs: profile.links.map((l) => l.href),
    knowsAbout: ["Trustworthy AI", "Explainable AI", "Medical imaging", "LLM evaluation", "NeuroAI"],
};

export default function Home() {
    const { cvHref, photoSrc } = getAssets();

    return (
        <>
            <a
                href="#main"
                className="sr-only z-50 bg-ink px-3 py-2 text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
            >
                Skip to content
            </a>
            <SiteHeader cvHref={cvHref} />
            <main id="main" className="mx-auto max-w-[1080px] px-5 sm:px-8">
                <About cvHref={cvHref} photoSrc={photoSrc} />
                <ResearchPath />
                <Publications />
                <Experience />
                <Honors />
                <Contact cvHref={cvHref} updated={updated} />
            </main>
            <Tour />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        </>
    );
}
