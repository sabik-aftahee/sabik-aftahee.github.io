import { useEffect, useState } from "react";

import { Portrait } from "@/components/tour/Portrait";
import type { Expression } from "@/content/tour";

const BLINK_MS = 140;

/** Sabik's portrait. To change expression he blinks: his eyes close, and open in the new one. */
export function Avatar({ expression, still }: { expression: Expression; still: boolean }) {
    const [shown, setShown] = useState(expression);

    useEffect(() => {
        if (shown === expression) return;
        const timer = window.setTimeout(() => setShown(expression), BLINK_MS);
        return () => window.clearTimeout(timer);
    }, [shown, expression]);

    return <Portrait expression={still ? expression : shown} closed={!still && shown !== expression} />;
}
