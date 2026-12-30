import { ImagingCard } from "@/components/ImagingCard";
import { imagingPapers, imagingProjects } from "@/content/imaging";
import { imagingIntro } from "@/content/profile";

/** Papers and projects that show at once; the rest open on request, which keeps the home page short. */
const SHOWN = 6;

/** The medical imaging part of the research section. */
export function MedicalImaging() {
    const entries = [...imagingPapers, ...imagingProjects];
    const grid = "grid gap-5 sm:grid-cols-2 lg:grid-cols-3";
    const card = (entry: (typeof entries)[number], i: number) => (
        <ImagingCard key={"pubId" in entry ? entry.pubId : entry.id} entry={entry} eager={i < SHOWN} />
    );

    return (
        <div id="medical-imaging" className="mt-14 scroll-mt-28 lg:mt-16 lg:scroll-mt-20">
            <div id="imaging-intro" className="scroll-mt-28 lg:grid lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-x-16">
                <h3 className="font-serif text-[1.4rem] leading-tight tracking-tight">Medical imaging</h3>
                <p className="mt-2 max-w-[68ch] text-[15px] leading-relaxed text-ink-2 lg:mt-0">{imagingIntro}</p>
            </div>
            <div className={`mt-7 ${grid}`}>{entries.slice(0, SHOWN).map(card)}</div>
            <details className="group mt-5">
                <summary className="w-fit cursor-pointer text-[15px] text-ink underline-offset-4 hover:underline">
                    <span className="group-open:hidden">Show {entries.length - SHOWN} more projects</span>
                    <span className="hidden group-open:inline">Show fewer</span>
                </summary>
                <div className={`mt-5 ${grid}`}>{entries.slice(SHOWN).map((e) => card(e, SHOWN))}</div>
            </details>
        </div>
    );
}
