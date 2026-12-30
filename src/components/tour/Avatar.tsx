import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";

import calm from "@/assets/tour/calm.svg";
import coffee from "@/assets/tour/coffee.svg";
import laptop from "@/assets/tour/laptop.svg";
import shirt from "@/assets/tour/shirt.svg";
import smile from "@/assets/tour/smile.svg";
import type { Pose } from "@/content/tour";

// Drawn by hand by Pablo Stanley (Open Peeps, CC0). Bodies and heads share one canvas, so any two fit together.
const bodies = { shirt, laptop, coffee };
const heads = { smile, calm };

const BLINK_MS = 140;

function Layers<K extends string>({ drawings, shown }: { drawings: Record<K, StaticImageData>; shown: K }) {
    // All drawings stay loaded, so a new pose appears at once.
    return (Object.keys(drawings) as K[]).map((name) => (
        <Image
            key={name}
            src={drawings[name]}
            alt=""
            loading="eager"
            unoptimized
            className={`absolute bottom-0 left-0 h-auto w-full max-w-none ${name === shown ? "" : "invisible"}`}
        />
    ));
}

/** Sabik as a line drawing. To change pose he closes his eyes, and when they open he is in the new one. */
export function Avatar({ pose, still }: { pose: Pose; still: boolean }) {
    const [shown, setShown] = useState(pose);
    const changing = shown !== pose && !still;
    const current = still ? pose : shown;

    useEffect(() => {
        if (shown === pose) return;
        const timer = window.setTimeout(() => setShown(pose), BLINK_MS);
        return () => window.clearTimeout(timer);
    }, [shown, pose]);

    return (
        <span className="relative block aspect-[1030/1100] w-full" aria-hidden="true">
            <Layers drawings={bodies} shown={current.body} />
            <Layers drawings={heads} shown={changing ? "calm" : current.head} />
        </span>
    );
}
