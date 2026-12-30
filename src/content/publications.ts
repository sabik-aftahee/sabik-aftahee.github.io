/** "presented": given at the conference, proceedings not out yet. */
/** "accepted": accepted, but not known here to have been presented or published. */
export type PubStatus =
    "published" | "presented" | "accepted" | "submitted" | "under-review" | "in-preparation" | "ongoing";

export type Publication = {
    id: string;
    title: string;
    /** Empty while the paper is under double-blind review. */
    authors: string[];
    venue: string;
    /** Short label for tight places. */
    venueShort: string;
    year: number;
    pages?: string;
    status: PubStatus;
    href?: string;
    /** Shared-task placing or similar, shown next to the entry. */
    note?: string;
};

export const ME = "Sabik Aftahee";

// ACL links checked against the anthology's BibTeX on 2026-11-02. The FAKD-XAI author list was checked in Crossref.
export const publications: Publication[] = [
    {
        id: "rerank-rrg",
        title: "Rerank-RRG: Cross-Modal Phrase Reranking for Retrieval-Augmented Radiology Report Generation",
        authors: [ME, "Md. Abdur Rahman", "Md. Musa Kalimullah Ratul", "Mohammed Moshiul Hoque"],
        venue: "29th International Conference on Computer and Information Technology (ICCIT 2026), presented December 2026",
        venueShort: "ICCIT 2026",
        year: 2026,
        status: "presented",
        note: "Top 10 Poster Presenter Award",
    },
    {
        id: "legal-llm",
        title: "Assessing the Reliability of Large Language Models in the Bengali Legal Context: A Comparative Evaluation Using LLM-as-Judge and Legal Experts",
        authors: [
            ME,
            "A. F. M. Farhad",
            "Arpita Mallik",
            "Ratnajit Dhar",
            "Jawadul Karim",
            "Nahiyan Bin Noor",
            "Ishmam Ahmed Solaiman",
        ],
        venue: "29th International Conference on Computer and Information Technology (ICCIT 2026), accepted",
        venueShort: "ICCIT 2026, accepted",
        year: 2026,
        status: "accepted",
        href: "https://arxiv.org/abs/2511.05627",
    },
    {
        id: "onco-xai",
        title: "Beyond Explainability: A Taxonomy and Evaluation Framework for Trustworthy AI Explanations in Oncology",
        authors: ["Adiba Juoairia", "Arpita Mallik", ME, "Akbar Husnoo"],
        venue: "Under review at Artificial Intelligence in Medicine (Elsevier)",
        venueShort: "AIIM, under review",
        year: 2026,
        status: "under-review",
    },
    {
        id: "mravit-xai",
        title: "MRAViT-XAI: A Novel Multi-Resolution Attention Vision Transformer Framework with Explainable AI for Enhanced Lung and Colon Cancer Classification",
        authors: ["Md. Abdur Rahman", ME, "Lamim Zakir Pronay", "Md. Ashiqur Rahman"],
        venue: "2025 IEEE International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN)",
        venueShort: "IEEE QPAIN 2025",
        year: 2025,
        pages: "1–6",
        status: "published",
        href: "https://doi.org/10.1109/QPAIN66474.2025.11172105",
    },
    {
        id: "fakd-xai",
        title: "FAKD-XAI: Feature-Aligned Knowledge Distillation with Explainable AI for Efficient Brain Tumor Classification",
        authors: ["Md. Abdur Rahman", ME, "Md. Ashiqur Rahman", "Lamim Zakir Pronay"],
        venue: "Data Science, AI and Applications (ICDSAIA 2025), Communications in Computer and Information Science, vol. 2681, Springer Nature",
        venueShort: "Springer CCIS 2025",
        year: 2025,
        pages: "438–452",
        status: "published",
        href: "https://doi.org/10.1007/978-3-032-11335-1_30",
    },
    {
        id: "dravidian-reviews",
        title: "CUET_NetworkSociety@DravidianLangTech 2025: A Transformer-Based Approach for Detecting AI-Generated Product Reviews in Low-Resource Dravidian Languages",
        authors: [ME, "Tofayel Ahmmed Babu", "Md. Musa Kalimullah Ratul", "Jawad Hossain", "Mohammed Moshiul Hoque"],
        venue: "Fifth Workshop on Speech, Vision, and Language Technologies for Dravidian Languages, ACL",
        venueShort: "DravidianLangTech 2025",
        year: 2025,
        pages: "522–528",
        status: "published",
        href: "https://aclanthology.org/2025.dravidianlangtech-1.91/",
    },
    {
        id: "bea-tutors",
        title: "SmolLab_SEU at BEA 2025 Shared Task: A Transformer-Based Framework for Multi-Track Pedagogical Evaluation of AI-Powered Tutors",
        authors: ["Md. Abdur Rahman", "Md. Al Amin", ME, "Muhammad Junayed", "Md. Ashiqur Rahman"],
        venue: "20th Workshop on Innovative Use of NLP for Building Educational Applications (BEA 2025), ACL",
        venueShort: "BEA 2025",
        year: 2025,
        pages: "1127–1134",
        status: "published",
        href: "https://aclanthology.org/2025.bea-1.88/",
    },
    {
        id: "semeval-emotion",
        title: "Zero_Shot at SemEval-2025 Task 11: Fine-Tuning Deep Learning and Transformer-based Models for Emotion Detection in Multi-label Classification, Intensity Estimation, and Cross-lingual Adaptation",
        authors: ["Ashraful Islam Paran", ME, "Md. Refaj Hossan", "Jawad Hossain", "Mohammed Moshiul Hoque"],
        venue: "19th International Workshop on Semantic Evaluation (SemEval-2025), ACL",
        venueShort: "SemEval 2025",
        year: 2025,
        pages: "1890–1904",
        status: "published",
        href: "https://aclanthology.org/2025.semeval-1.247/",
    },
    {
        id: "ltedi-caste",
        title: "Hinterwelt@LT-EDI 2025: A Transformer-Based Detection of Caste and Migration Hate Speech in Tamil Social Media",
        authors: ["Md. Al Amin", ME, "Md. Abdur Rahman", "Md. Sajid Hossain Khan", "Md. Ashiqur Rahman"],
        venue: "Fifth Workshop on Language Technology for Equality, Diversity, and Inclusion (LT-EDI 2025), LDK 2025",
        venueShort: "LT-EDI 2025",
        year: 2025,
        pages: "140–145",
        status: "published",
        href: "https://aclanthology.org/2025.ltedi-1.24/",
        note: "5th place",
    },
    {
        id: "ltedi-hoax",
        title: "Hinterwelt@LT-EDI 2025: A Transformer-Based Approach for Identifying Racial Hoaxes in Code-Mixed Hindi-English Social Media Narratives",
        authors: ["Md. Abdur Rahman", "Md. Al Amin", ME, "Md. Ashiqur Rahman"],
        venue: "Fifth Workshop on Language Technology for Equality, Diversity, and Inclusion (LT-EDI 2025), LDK 2025",
        venueShort: "LT-EDI 2025",
        year: 2025,
        pages: "121–126",
        status: "published",
        href: "https://aclanthology.org/2025.ltedi-1.21/",
        note: "5th place",
    },
    {
        id: "dravidian-misogyny",
        title: "CUET_NetworkSociety@DravidianLangTech 2025: A Multimodal Framework to Detect Misogyny Meme in Dravidian Languages",
        authors: ["Md. Musa Kalimullah Ratul", ME, "Tofayel Ahmmed Babu", "Jawad Hossain", "Mohammed Moshiul Hoque"],
        venue: "Fifth Workshop on Speech, Vision, and Language Technologies for Dravidian Languages, ACL",
        venueShort: "DravidianLangTech 2025",
        year: 2025,
        pages: "529–535",
        status: "published",
        href: "https://aclanthology.org/2025.dravidianlangtech-1.92/",
        note: "7th Tamil · 12th Malayalam",
    },
    {
        id: "dravidian-sentiment",
        title: "CUET_NetworkSociety@DravidianLangTech 2025: A Transformer-Driven Approach to Political Sentiment Analysis of Tamil X (Twitter) Comments",
        authors: ["Tofayel Ahmmed Babu", "Md. Musa Kalimullah Ratul", ME, "Jawad Hossain", "Mohammed Moshiul Hoque"],
        venue: "Fifth Workshop on Speech, Vision, and Language Technologies for Dravidian Languages, ACL",
        venueShort: "DravidianLangTech 2025",
        year: 2025,
        pages: "536–542",
        status: "published",
        href: "https://aclanthology.org/2025.dravidianlangtech-1.93/",
    },
];

export const thesis = {
    title: "A Transformer-Based Approach for Identification of Natural Disasters from Multimodal Contents with Multimodal Fusion",
    authors: [ME, "Md. Monjur Ul Hasan"],
    note: "Undergraduate thesis, being extended into a journal paper",
    href: "https://drive.google.com/file/d/15sE3Mcfk-4P5pULJ65l3hw1-kkG7Zxz7/view?usp=sharing",
};

export function pubById(id: string): Publication {
    const pub = publications.find((p) => p.id === id);
    if (!pub) throw new Error(`Unknown publication id: ${id}`);
    return pub;
}

export const pubStats = {
    published: publications.filter((p) => p.status === "published").length,
    presented: publications.filter((p) => p.status === "presented").length,
    accepted: publications.filter((p) => p.status === "accepted").length,
    inReview: publications.filter((p) => p.status === "submitted" || p.status === "under-review").length,
    sharedTaskPlacings: 4,
};
