export type Expression = "neutral" | "wave" | "think" | "proud";

/** Optional drawn avatar (e.g. exported from Picrew): one image per expression plus an open-mouth "talk" frame. */
export type AvatarSprites = Record<Expression | "talk", string>;
export const spriteNames: (Expression | "talk")[] = ["neutral", "talk", "wave", "think", "proud"];

export type TourStop = {
    /** id of the element to scroll to and highlight. */
    target: string;
    text: string;
    expression: Expression;
    block?: ScrollLogicalPosition;
};

export const greeting = "Hi, I'm Sabik. Want a 30-second tour of this page?";

export const tourStops: TourStop[] = [
    {
        target: "question",
        text: "Everything I work on comes back to one question: can we rely on AI when its mistakes are costly?",
        expression: "neutral",
        block: "center",
    },
    {
        target: "trajectory",
        text: "I work on it in steps: measure whether a model holds up, check what evidence it uses, and keep what it writes tied to its input.",
        expression: "think",
        // Tall targets align to the top so the speech bubble at the bottom doesn't cover them.
        block: "start",
    },
    {
        target: "step-ground",
        text: "My latest paper checks each phrase against the X-ray before a report is written. Reports with unsupported content fell from 66.7% to 38%.",
        expression: "proud",
        block: "center",
    },
    {
        target: "imaging-intro",
        text: "I also test models on open MRI, CT and ultrasound scans. One looked too good in a second hospital, until I saw that the drawn outlines gave the answer away.",
        expression: "think",
        block: "start",
    },
    {
        target: "contact-actions",
        text: "That's the short version. Thanks for stopping by, and I'd love to hear from you!",
        expression: "wave",
        block: "center",
    },
];
