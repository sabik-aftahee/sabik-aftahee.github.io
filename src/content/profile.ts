export const profile = {
    name: "Sabik Aftahee",
    firstName: "Sabik",
    /** Used for the page description and the share image. */
    lede: "AI engineer and researcher working on medical imaging and on AI that can be trusted in healthcare.",
    /** The goal, as an aim: it doesn't say "looking for". */
    seeking:
        "Aiming to do research on AI for medical imaging and healthcare that is reliable, well evaluated and safe where errors have real consequences",
    email: "sabikaftahee.official@gmail.com",
    /** Files in /public. Each one is linked only if it exists at build time. */
    cvFile: "Sabik_Aftahee_CV.pdf",
    photoFile: "photo.jpg",
    links: [
        { label: "Google Scholar", href: "https://scholar.google.com/citations?user=O97Up08AAAAJ&hl=en" },
        { label: "GitHub", href: "https://github.com/pr0ximaCent" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/sabik-aftahee-2017a617b/" },
        { label: "ResearchGate", href: "https://www.researchgate.net/profile/Sabik-Aftahee" },
    ],
    /** The identity column beside the About text. */
    now: [
        { role: "AI Engineer", org: "SysModeler", href: "https://sysmodeler.ai" },
        { role: "Research Assistant", org: "Deakin University", note: "with Dr. Akbar Husnoo" },
        { role: "B.Sc. in CSE", org: "CUET", note: "CGPA 3.71 / 4.00" },
    ],
};

/** A paragraph of the About text: plain strings with optional inline links. */
export type Prose = (string | { text: string; href: string })[];

// Plain-language account of the research, in the user's own framing (from the research statement and CV).
// The closing line with the CV link is added by the component, since the CV may not exist yet.
export const about: Prose[] = [
    [
        "I'm an AI engineer at ",
        { text: "SysModeler", href: "https://sysmodeler.ai" },
        " and a research assistant at ",
        { text: "Deakin University", href: "https://www.deakin.edu.au" },
        "'s School of IT, where I work with Dr. Akbar Husnoo. I studied Computer Science and Engineering at ",
        { text: "CUET", href: "https://www.cuet.ac.bd" },
        " in Bangladesh.",
    ],
    [
        "My interests are medical imaging and trustworthy AI in healthcare. One question connects them: when can we rely on an AI system whose mistakes carry real costs?",
    ],
    [
        "Today's models score well on benchmarks, yet they still fail in ways that matter. An image classifier can reach the right diagnosis without using the evidence a doctor would look at. A report generator can describe findings the X-ray doesn't show. A language model can answer a legal question fluently and still be wrong. Most of my work so far catches failures like these: I measure reliability against human experts, test whether a model's explanations reflect real evidence, and ground what models generate in their input.",
    ],
    [
        "I also put this into production. At SysModeler, engineers upload aerospace and automotive specifications and get back SysML v2 requirements models that compile; the extraction pipeline I built cut hallucinated requirements from about 86% to under 5%.",
    ],
    [
        "Next, I want to go deeper into medical imaging through graduate studies. In my own projects I've rebuilt MRI scans, matched lung CTs, and outlined hearts and brain structures, with a close look at what a good score can hide. I want to learn the field properly, from how a scan is made to how a model should be tested before it is used on patients.",
    ],
];

/** One step of the research path. The body links to the paper's entry in the publication list, which has the details. */
export type Step = {
    id: string;
    verb: string;
    question: string;
    body: Prose;
    /** The step that hasn't happened yet. */
    next?: boolean;
};

export const research = {
    question:
        "How can we build intelligent systems that stay reliable when conditions are uncertain and the stakes are high?",
};

export const steps: Step[] = [
    {
        id: "measure",
        verb: "Measure",
        question: "Does the model hold up?",
        body: [
            "I tested language models on ",
            { text: "real Bangladeshi legal questions", href: "#pub-legal-llm" },
            ", comparing automated metrics and LLM judges with the ratings of licensed lawyers.",
        ],
    },
    {
        id: "explain",
        verb: "Explain",
        question: "Does it use the right evidence?",
        body: [
            "Explainable models for ",
            { text: "lung and colon cancer", href: "#pub-mravit-xai" },
            " and ",
            { text: "brain tumors", href: "#pub-fakd-xai" },
            ", and a ",
            { text: "framework", href: "#pub-onco-xai" },
            " for deciding when an explanation can be trusted.",
        ],
    },
    {
        id: "ground",
        verb: "Ground",
        question: "Is every claim supported by the input?",
        body: [
            { text: "Rerank-RRG", href: "#pub-rerank-rrg" },
            " checks retrieved phrases against the X-ray before a radiology report is written. Reports with unsupported content fell from 66.7% to 38.0%, though they also mention fewer of the real findings.",
        ],
    },
    {
        id: "apply",
        verb: "Apply",
        question: "Will it still work in a real hospital?",
        body: [
            "In graduate studies, I want to work on medical imaging models that are tested on patients from other hospitals and scanners, and that say when they are unsure.",
        ],
        next: true,
    },
];

/** Opens the medical imaging part of the research section. */
export const imagingIntro =
    "Papers and independent projects on X-rays, CT, MRI, ultrasound and tissue slides, with a close look at what a good score can hide.";

export const experience = {
    research: [
        {
            org: "Deakin University, School of IT",
            role: "Research Assistant (remote)",
            with: "Dr. Akbar Husnoo",
            period: "May 2026 – present",
            body: "Co-authored a taxonomy and evaluation framework for trustworthy explainable AI in oncology: 3 dimensions, 12 categories, 36 criteria and 132 candidate metrics.",
        },
        {
            org: "SocialMind Lab",
            role: "Research Assistant",
            period: "Feb 2025 – Dec 2025",
            body: "LLM reliability in low-resource legal domains. Ran evaluations with licensed lawyers and validated results statistically.",
        },
        {
            org: "CUET NLP Lab",
            role: "Research Apprentice",
            period: "Sep 2024 – Mar 2025",
            body: "Multilingual text classification for low-resource languages. Shared tasks at NAACL and ACL workshops.",
        },
    ],
    industry: [
        {
            org: "SysModeler, Inc.",
            role: "AI Engineer",
            period: "Nov 2025 – present",
            body: "Designed the AI agent for engineering models: a router, six specialist agents and retrieval over more than 220 domain documents. Raised requirement coverage from 13% to 96% and cut hallucinations from 86% to under 5%.",
        },
        {
            org: "RoboFication LLC",
            role: "Junior Software Engineer",
            period: "Jul 2025 – Nov 2025",
            body: "Grounded a tool-calling chatbot with vector search and a knowledge graph, and built validated, tested FastAPI services around it.",
        },
    ],
    education: [
        {
            org: "Chittagong University of Engineering and Technology (CUET)",
            role: "B.Sc. in Computer Science & Engineering",
            period: "2020 – 2025",
            body: "CGPA 3.71 / 4.00. Thesis on multimodal natural-disaster identification with transformers and multimodal fusion.",
        },
        {
            org: "Adamjee Cantonment College",
            role: "Higher Secondary Certificate (Science)",
            period: "",
            body: "GPA 5.00 / 5.00. Government scholarship.",
        },
        {
            org: "Shamsul Hoque Khan School & College",
            role: "Secondary School Certificate (Science)",
            period: "",
            body: "GPA 5.00 / 5.00. Government scholarship.",
        },
    ],
};

/** The short list on the home page; the full archive is on /honors. */
export const honors = [
    { title: "Top 10 Poster Presenter Award", event: "ICCIT 2026, for Rerank-RRG", year: "2026" },
    { title: "International Merit Award", event: "International Blockchain Olympiad (IBCOL)", year: "2023" },
    {
        title: "National Champion, 1st of 156 teams",
        event: "Climate Justice Solution, ActionAid × The Daily Star",
        year: "2024",
    },
    { title: "Global runner-up", event: "HackCSB Hackathon, for the Grey Matter research platform" },
    { title: "5th place in two tasks", event: "LT-EDI 2025 shared tasks", year: "2025" },
    { title: "7th (Tamil) and 12th (Malayalam)", event: "DravidianLangTech 2025 shared task", year: "2025" },
    { title: "Top 50, on-site national round", event: "NASA Space Apps Challenge", year: "2024" },
];
