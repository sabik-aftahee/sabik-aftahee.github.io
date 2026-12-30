import { MedicalImaging } from "@/components/MedicalImaging";
import { Prose } from "@/components/Prose";
import { research, steps } from "@/content/profile";

/** The research question and the four steps of the work, one short row each, then the medical imaging work. */
export function ResearchPath() {
    return (
        <section id="research" className="scroll-mt-28 border-t border-rule py-14 sm:py-20 lg:scroll-mt-20">
            <div className="lg:grid lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-x-16">
                <h2 className="font-serif text-[1.75rem] leading-tight tracking-tight">Research</h2>
                <div className="mt-6 max-w-[68ch] lg:mt-0">
                    <p
                        id="question"
                        className="scroll-mt-28 font-serif text-[clamp(1.45rem,2.6vw,1.8rem)] leading-[1.25] tracking-[-0.01em] text-ink"
                    >
                        {research.question}
                    </p>

                    <ol id="trajectory" className="mt-9 scroll-mt-28 lg:scroll-mt-24">
                        {steps.map((step, i) => (
                            <li key={step.id} className="grid grid-cols-[0.75rem_minmax(0,1fr)] gap-x-5">
                                <div className="flex flex-col items-center" aria-hidden="true">
                                    <span
                                        className={`mt-2 h-3 w-3 shrink-0 rounded-full border-2 ${
                                            step.next ? "border-accent bg-paper" : "border-ink bg-ink"
                                        }`}
                                    />
                                    {i < steps.length - 1 && (
                                        <span
                                            className={`-mb-2 flex-1 border-l ${
                                                steps[i + 1].next ? "border-dashed border-accent" : "border-ink-3"
                                            }`}
                                        />
                                    )}
                                </div>
                                <div className={i < steps.length - 1 ? "pb-7" : ""}>
                                    {/* the tour outlines this box, so it leaves out the space below */}
                                    <div id={`step-${step.id}`} className="scroll-mt-28">
                                        <h3 className="font-serif text-[1.25rem] leading-snug">
                                            {step.verb}
                                            <span className="ml-2.5 text-[1.05rem] text-ink-2 italic">
                                                {step.question}
                                            </span>
                                            {step.next && (
                                                <span className="ml-2.5 font-sans text-sm text-accent">Next</span>
                                            )}
                                        </h3>
                                        <p className="mt-1.5 text-[15px] leading-relaxed text-ink-2">
                                            <Prose parts={step.body} />
                                        </p>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
            <MedicalImaging />
        </section>
    );
}
