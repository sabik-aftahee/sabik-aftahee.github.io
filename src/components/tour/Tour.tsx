"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { Avatar } from "@/components/tour/Avatar";
import { greeting, greetingExpression, tourStops } from "@/content/tour";

type Phase = "hidden" | "greet" | "tour" | "parked";

const SEEN_KEY = "tour-seen";
/** Space between an element and the line drawn around it. */
const OUTLINE_GAP = 12;

function subscribeReducedMotion(onChange: () => void) {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
}

function useReducedMotion() {
    return useSyncExternalStore(
        subscribeReducedMotion,
        () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        () => false,
    );
}

function readSeen(): boolean {
    try {
        return localStorage.getItem(SEEN_KEY) === "1";
    } catch {
        return false;
    }
}

function markSeen() {
    try {
        localStorage.setItem(SEEN_KEY, "1");
    } catch {
        // Storage can be blocked (private mode); the tour just offers itself again next time.
    }
}

/** Draws a line around an element and keeps it in place when the page's layout changes. Returns the cleanup. */
function outline(el: HTMLElement) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    const path = document.createElementNS(ns, "path");
    svg.setAttribute("class", "tour-outline no-print");
    svg.setAttribute("aria-hidden", "true");
    path.setAttribute("pathLength", "1");
    svg.append(path);

    const place = () => {
        const box = el.getBoundingClientRect();
        const [w, h] = [box.width + 2 * OUTLINE_GAP, box.height + 2 * OUTLINE_GAP];
        svg.style.left = `${box.left + window.scrollX - OUTLINE_GAP}px`;
        svg.style.top = `${box.top + window.scrollY - OUTLINE_GAP}px`;
        svg.setAttribute("width", String(w));
        svg.setAttribute("height", String(h));
        path.setAttribute("d", `M0 0 H${w} V${h} H0 Z`);
    };
    place();
    document.body.append(svg);

    const observer = new ResizeObserver(place);
    observer.observe(document.body);
    observer.observe(el);
    return () => {
        observer.disconnect();
        svg.remove();
    };
}

/** A short guided tour, led by a portrait of Sabik with an expression for every stop. Nothing moves between stops. */
export function Tour() {
    const reduced = useReducedMotion();
    const [phase, setPhase] = useState<Phase>("hidden");
    const [step, setStep] = useState(0);
    const nextRef = useRef<HTMLButtonElement>(null);

    const stop = tourStops[step];
    const last = step === tourStops.length - 1;

    // First visit: offer the tour. Returning visitors just get the small button.
    useEffect(() => {
        const seen = readSeen();
        const timer = window.setTimeout(() => setPhase(seen ? "parked" : "greet"), seen ? 400 : 1400);
        return () => window.clearTimeout(timer);
    }, []);

    // Scroll the page to what the tour is talking about and outline it; the target is outside this component.
    useEffect(() => {
        if (phase !== "tour") return;
        const el = document.getElementById(stop.target);
        if (!el) return;
        el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: stop.block ?? "start" });
        return outline(el);
    }, [phase, stop, reduced]);

    const park = () => {
        markSeen();
        setPhase("parked");
    };

    const next = () => {
        if (phase === "greet") {
            setStep(0);
            setPhase("tour");
            nextRef.current?.focus();
        } else if (last) park();
        else setStep(step + 1);
    };

    const back = () => setStep(Math.max(0, step - 1));

    // Keyboard control while the panel is open: → / Enter next, ← back, Esc close.
    useEffect(() => {
        if (phase !== "greet" && phase !== "tour") return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") park();
            else if (phase === "tour" && e.key === "ArrowRight") next();
            else if (phase === "tour" && e.key === "ArrowLeft") back();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    });

    if (phase === "hidden") return null;

    const corner = "no-print fixed bottom-3 left-3 z-50 border border-ink bg-paper sm:bottom-6 sm:left-6";

    if (phase === "parked") {
        return (
            <button
                type="button"
                onClick={() => setPhase("greet")}
                className={`${corner} flex cursor-pointer items-center text-sm text-ink hover:bg-paper-2`}
            >
                {/* only his head fits in the small button */}
                <span className="block h-11 w-11 overflow-hidden bg-[#f4f4f1] pt-1 sm:h-14 sm:w-14">
                    <span className="-ml-[8%] block w-[116%]">
                        <Avatar expression={greetingExpression} still />
                    </span>
                </span>
                <span className="px-3">Tour</span>
            </button>
        );
    }

    const quiet = "cursor-pointer px-3 py-1.5 text-sm text-ink-2 hover:bg-paper-2 hover:text-ink";

    return (
        <div
            role="dialog"
            aria-label="Guided tour"
            className={`${corner} flex w-[calc(100vw-1.5rem)] max-w-[500px] items-stretch`}
        >
            {/* Light in both themes, so his dark hair stands out. */}
            <div className="flex w-[112px] shrink-0 items-end bg-[#f4f4f1] sm:w-[164px]">
                <Avatar expression={phase === "tour" ? stop.expression : greetingExpression} still={reduced} />
            </div>

            <div className="flex min-w-0 flex-1 flex-col p-3.5 sm:p-4">
                <p className="pr-6 text-[15px] leading-normal text-ink" aria-live="polite">
                    {phase === "greet" ? greeting : stop.text}
                </p>
                <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                    {phase === "greet" ? (
                        <button type="button" onClick={park} className={`${quiet} -ml-3`}>
                            Not now
                        </button>
                    ) : (
                        <span className="text-sm text-ink-3">
                            {step + 1} of {tourStops.length}
                        </span>
                    )}
                    <div className="flex items-center gap-1">
                        {phase === "tour" && step > 0 && (
                            <button type="button" onClick={back} className={quiet}>
                                Back
                            </button>
                        )}
                        <button
                            ref={nextRef}
                            type="button"
                            onClick={next}
                            className="cursor-pointer bg-ink px-3.5 py-1.5 text-sm font-medium text-paper hover:opacity-90"
                        >
                            {phase === "greet" ? "Show me" : last ? "Done" : "Next"}
                        </button>
                    </div>
                </div>
            </div>

            <button
                type="button"
                onClick={park}
                aria-label="Close tour"
                className="absolute top-1.5 right-1.5 grid h-7 w-7 cursor-pointer place-items-center text-ink-3 hover:bg-paper-2 hover:text-ink"
            >
                <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
                    <path d="M2 2 L10 10 M10 2 L2 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
            </button>
        </div>
    );
}
