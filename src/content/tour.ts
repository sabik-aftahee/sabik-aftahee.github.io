export type Expression = "smile" | "grin" | "look" | "think" | "happy";

export type TourStop = {
    /** id of the element to scroll to and outline. */
    target: string;
    text: string;
    expression: Expression;
    block?: ScrollLogicalPosition;
};

export const greeting =
    "Hi, I'm Sabik. I work on medical imaging, and on knowing when an AI system can be trusted. Want a one-minute tour?";

export const greetingExpression: Expression = "grin";

// What I do now, then the imaging work, then what comes next. Five stops at most, each short enough to read in one go.
// Tall targets align to the top so the panel at the bottom doesn't cover them.
export const tourStops: TourStop[] = [
    {
        target: "current-work",
        text: "Right now I'm an AI engineer at SysModeler and a research assistant at Deakin University, where I study how to judge AI explanations in cancer care.",
        expression: "smile",
        block: "start",
    },
    {
        target: "imaging-intro",
        text: "Medical imaging is what I want to specialize in. I've worked with X-ray, CT, MRI, ultrasound and tissue slides, in three papers and in projects of my own.",
        expression: "look",
        block: "start",
    },
    {
        target: "rerank-rrg",
        text: "This model writes chest X-ray reports and checks each phrase against the image first. Unsupported content became rarer, but it also mentions fewer real findings.",
        expression: "think",
        block: "start",
    },
    {
        target: "lung-ct-registration",
        text: "On my own I've rebuilt MRI scans, outlined hearts and brains, and matched lung CTs. In this one, the average error fell from 14.6 mm to 2.6 mm on three test patients.",
        expression: "grin",
        block: "start",
    },
    {
        target: "contact-actions",
        text: "Next, I want to go deeper into medical imaging through graduate studies, and work on models that are properly tested. I'd love to hear from you.",
        expression: "happy",
        block: "center",
    },
];
