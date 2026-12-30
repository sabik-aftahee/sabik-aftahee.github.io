import brainTissueFigure from "@/assets/imaging/brain-tissue.webp";
import breastOutlines from "@/assets/imaging/breast-outlines.webp";
import breastFigure from "@/assets/imaging/breast-ultrasound.webp";
import fakdExample from "@/assets/imaging/fakd-lime.webp";
import fakdFigure from "@/assets/imaging/fakd-xai.webp";
import mriFigure from "@/assets/imaging/fast-mri.webp";
import heartFigure from "@/assets/imaging/heart-few-labels.webp";
import hippocampusFigure from "@/assets/imaging/hippocampus.webp";
import lungFigure from "@/assets/imaging/lung-registration.webp";
import mravitExample from "@/assets/imaging/mravit-lime.webp";
import mravitFigure from "@/assets/imaging/mravit-xai.webp";
import rerankFigure from "@/assets/imaging/rerank-rrg.webp";
import skinFigure from "@/assets/imaging/skin-lesion.webp";
import type { Link, Picture } from "@/content/more";

// The medical imaging part of the research section. Papers take their title, authors, venue and paper link from publications.ts.

export type Figure = Picture & { caption?: string };

type Body = {
    figure: Figure;
    /** Real images with the model's explanation, shown under the diagram. */
    example?: Figure;
    /** Shown on the card. The rest opens on request. */
    summary: string;
    problem: string;
    approach: string;
    /** Give the condition a number was measured under, not only the number. */
    result?: string;
    links: Link[];
};

export type ImagingPaper = Body & { pubId: string };
export type ImagingProject = Body & { id: string; title: string; meta: string };

const repo = (name: string) => `https://github.com/pr0ximaCent/${name}`;

export const imagingPapers: ImagingPaper[] = [
    {
        pubId: "rerank-rrg",
        figure: {
            src: rerankFigure,
            alt: "Rerank-RRG pipeline: phrase extraction, frozen encoders, candidate retrieval, cross-modal reranking and report generation",
        },
        summary:
            "Checks retrieved phrases against the X-ray before the report is written. Reports with unsupported content fell from 66.7% to 38.0%, but they also mention fewer of the real findings.",
        problem:
            "A language model that writes a chest X-ray report can describe findings the image doesn't show. Retrieving phrases from real reports first helps, but nothing checks those phrases against the image.",
        approach:
            "A small reranker re-scores 50 retrieved phrases while looking at 196 patches of the X-ray, and a frozen language model writes the findings from the best ones. Phrases that compare with an earlier scan are removed, because one image can't support them.",
        result: "On 639 test studies from IU X-Ray, compared with the same pipeline without reranking: phrase F1 at top 3 rose from 0.085 to 0.146, ROUGE-L from 0.164 to 0.188, and reports with unsupported content fell from 66.7% to 38.0%. The trade-off is coverage: agreement with the real report on five key findings fell from 0.268 to 0.157.",
        links: [
            { label: "Code", href: repo("LLM-radiology-Report-Generation") },
            { label: "Poster (PDF)", href: "/rerank-rrg-poster.pdf" },
        ],
    },
    {
        pubId: "mravit-xai",
        figure: {
            src: mravitFigure,
            alt: "MRAViT-XAI architecture: a vision transformer followed by multi-resolution attention, cross-scale attention and a classification head",
        },
        example: {
            src: mravitExample,
            alt: "Two lung cancer tissue images, each next to a copy with the regions that supported the prediction in green",
            caption: "Lung tissue and LIME explanations. Green regions pushed the model towards its answer.",
        },
        summary:
            "Reads lung and colon tissue at three scales. 99.90% accuracy, on a random split that is easier than it looks: the dataset holds altered copies of the same images.",
        problem:
            "In a tissue image, both the shape of single cells and their arrangement matter. A standard vision transformer cuts the image into patches of one size and has no built-in way to combine scales.",
        approach:
            "Two attention blocks on top of ViT-B/16 summarize the image at three scales, learn how much each should count, and let distant regions inform each other. LIME shows which regions drove each prediction.",
        result: "99.90% accuracy on 5,000 test images from LC25000 with a random split. The dataset holds altered copies of 1,250 original images, so a random split makes the test easier; the code includes a split that keeps the copies together.",
        links: [{ label: "Code", href: repo("MRAViT-XAI") }],
    },
    {
        pubId: "fakd-xai",
        figure: {
            src: fakdFigure,
            alt: "FAKD-XAI training: a ResNet-50 teacher guides a MobileNetV3 student through its outputs and its feature maps",
        },
        example: {
            src: fakdExample,
            alt: "A brain MRI slice with a glioma, and the regions that supported and opposed the prediction in green and red",
            caption:
                "A glioma and its LIME explanation. Green pushed towards the answer, red against. The green area only touches the tumor's edge, so a correct answer doesn't show that the model found the tumor.",
        },
        summary:
            "A small network learns from one more than five times its size. 99.47% accuracy on 1,311 brain scans, 103 of which also appear in the training folder.",
        problem:
            "Networks that classify brain tumors well in MRI are often too large for the hardware a small clinic has, and they don't show what a decision was based on.",
        approach:
            "A MobileNetV3 with 4.2 million parameters learns from the labels and from a ResNet-50 more than five times its size, matching both its outputs and its inner feature maps. LIME shows which regions drove each prediction.",
        result: "99.47% accuracy on 1,311 test scans across glioma, meningioma, pituitary tumor and no tumor. The public dataset repeats some images: 103 of these scans, 96 of them healthy, also appear in its training folder.",
        links: [{ label: "Code", href: repo("FAKD-XAI") }],
    },
];

export const imagingProjects: ImagingProject[] = [
    {
        id: "fast-mri-reconstruction",
        title: "Faster MRI scans, and what they can hide",
        meta: "Independent project · MRI reconstruction",
        figure: {
            src: mriFigure,
            alt: "A brain slice with a small dark spot: visible in the full scan, gone in the U-Net's picture, visible again with the unrolled network",
            caption:
                "Four times faster scan. Top: the slice. Bottom: a dark spot added before the simulated scan. From left: full scan, U-Net, unrolled network. Data: OASIS-1.",
        },
        summary:
            "At 8 times faster, a U-Net's pictures score better than the naive ones but keep less of a small lesion: 24% against 34% of its contrast.",
        problem:
            "Measuring only a quarter of the data makes an MRI scan four times shorter, but the picture has to be completed. A good quality score doesn't say whether something small was wiped out.",
        approach:
            "Four reconstructions get exactly the same measurements: zero-filling, compressed sensing with total variation, a U-Net and an unrolled network. A faint spot is added to every test slice to see how much of it is left.",
        result: "On simulated scans of 83 unseen people at 8 times faster, the U-Net's pictures scored 4.3 dB higher than the naive ones but kept less of the spot (24% against 34% of its contrast). At 4 times faster, the unrolled network was best at both: 33.2 dB and 81%.",
        links: [{ label: "Code", href: repo("fast-mri-reconstruction") }],
    },
    {
        id: "lung-ct-registration",
        title: "Matching breathed-out and breathed-in lungs",
        meta: "Independent project · CT registration",
        figure: {
            src: lungFigure,
            alt: "Two lung scans on top of each other before and after registration, and a map of how much each part of the lung grows",
            caption: "A test patient. Orange and blue show where the two scans disagree. Data: Learn2Reg, CC BY 4.0.",
        },
        summary:
            "Matching two scans of one lung. The average error fell from 14.6 mm to 2.6 mm on three test patients with hand-placed points.",
        problem:
            "Places inside the lung move by centimetres when a patient breathes in. Radiotherapy and follow-up scans need to know where each place went.",
        approach:
            "A B-spline method, direct optimisation of each pair and a coarse-to-fine network trained on 14 patients are compared on points placed by hand, in millimetres, with a check that no tissue folds over itself.",
        result: "On three test patients with hand-placed points, the average error fell from 14.6 mm to 2.6 mm with optimisation, 4.7 mm with the best network and 5.9 mm with B-splines. Optimisation was better than those two in all 12 test patients; the network was about 50 times faster.",
        links: [{ label: "Code", href: repo("lung-ct-registration") }],
    },
    {
        id: "breast-ultrasound-external-test",
        title: "Does a breast ultrasound model work in another hospital?",
        meta: "Independent project · External validation",
        figure: {
            src: breastFigure,
            alt: "Ultrasound images of benign and malignant breast lesions from two hospitals, with outlines",
        },
        example: {
            src: breastOutlines,
            alt: "Randomly picked lesion outlines: in the second hospital benign ones are smooth and malignant ones jagged",
            caption:
                "Bottom: outlines picked at random. In the second hospital, the drawn shape alone gives the diagnosis away. Data: BUS-BRA and BUSI, CC BY 4.0.",
        },
        summary:
            "An AUC of 0.984 in a second hospital came from how the outlines were drawn. With plain ovals it fell to 0.828.",
        problem:
            "Models are usually tested on patients from the hospital they learned from. Another hospital has other machines and patients, and other people drawing the outlines.",
        approach:
            "Models trained on 1,064 patients in Brazil are tested unchanged on images from Egypt. One kind measures the drawn outline, the other looks at the picture. A control replaces every outline with a plain oval.",
        result: "The outline-based model reached an AUC of 0.984 in the new hospital, better than at home (0.926), because of how the outlines were drawn. With ovals it fell to 0.828. The network, which only sees the picture, stayed level: 0.916 and 0.915.",
        links: [{ label: "Code", href: repo("breast-ultrasound-external-test") }],
    },
    {
        id: "brain-tissue-segmentation",
        title: "How many labelled brain scans does a network need?",
        meta: "Independent project · MRI segmentation",
        figure: {
            src: brainTissueFigure,
            alt: "A brain slice with uneven brightness, the reference tissue labels, and the answers of two networks",
            caption:
                "A test slice with simulated coil shading, and networks trained on 30 scans. Blue: cortex. Orange: deep grey matter. White: white matter. Red: fluid. Data: OASIS-1.",
        },
        summary:
            "On normal scans, three labelled examples were enough for a network to beat an older statistical method. One example was a gamble.",
        problem:
            "Labelling brain tissue by hand is slow, and a network trained on one scanner can fail on the next. An older statistical method needs few labels and measures brightness again for every scan.",
        approach:
            "The statistical method and two U-Nets get the same 1 to 290 labelled scans. All are tested on 83 other people, on normal scans and with simulated changes of contrast, shading and noise.",
        result: "On normal scans, the U-Nets beat the statistical method for only two of three choices of a single labelled scan, and every time from three scans on. With 290 scans the normal U-Net fell from 0.94 to about 0.90 Dice on the changed scans. Varying the training images kept it at 0.92 or higher.",
        links: [{ label: "Code", href: repo("brain-tissue-segmentation") }],
    },
    {
        id: "heart-segmentation-few-labels",
        title: "Outlining the heart from one, three or ten examples",
        meta: "Independent project · 3D segmentation and uncertainty",
        figure: {
            src: heartFigure,
            alt: "Worst, median and best heart scan with the expert's and the network's outline",
            caption:
                "Worst, median and best test scan of networks trained on three examples. Yellow: expert. Blue: network. Data: Medical Segmentation Decathlon, CC BY-SA 4.0.",
        },
        summary: "Three outlines gave a Dice of 0.87. Learning from unlabelled scans first did not reliably help.",
        problem:
            "Outlining the left atrium by hand is slow, so labelled scans are rare. Learning from unlabelled scans first is a popular answer, and a network should also say when it is unsure.",
        approach:
            "3D U-Nets learn from 1, 3 or 10 outlines, with and without first filling in hidden parts of unlabelled hearts. Each network outlines a scan ten times, and where the answers differ it is unsure. Every setting is run six times.",
        result: "Three outlines gave a Dice of 0.87. Pre-training did not reliably help: it was better in 4 of 6 runs with one outline, 1 of 6 with three and 2 of 6 with ten. With three outlines, checking the two least certain of ten scans found the worst one in 5 of 6 runs. The probabilities were too confident.",
        links: [{ label: "Code", href: repo("heart-segmentation-few-labels") }],
    },
    {
        id: "hippocampus-3d-segmentation",
        title: "Hippocampus segmentation in 3D MRI",
        meta: "Independent project · 3D segmentation and volume",
        figure: {
            src: hippocampusFigure,
            alt: "The worst test scan: hippocampus outlined by the expert and by the model, on a slice and as 3D shapes",
            caption:
                "The worst of 42 test scans. Blue: front part. Orange: back part. Data: Medical Segmentation Decathlon, CC BY-SA 4.0; image shared under the same license.",
        },
        summary: "A Dice of 0.87 on 26 unseen people, but the smallest hippocampi came out 6.5% too large.",
        problem:
            "The volume of the hippocampus matters because it shrinks in conditions such as Alzheimer's disease. One average overlap score can hide a few very bad scans, and a good score doesn't guarantee a correct volume.",
        approach:
            "A small 3D U-Net outlines the front and back parts. The evaluation always shows the worst scan next to the typical and best ones, and compares measured volume with the expert's, scan by scan.",
        result: "On 42 scans of 26 unseen people the mean Dice was 0.87, and 0.79 on the worst scan. The volume came out 3.6% too large on average, and 6.5% for the smallest third. The scans turned out to be pairs from the same brain, so the data had to be split by person.",
        links: [{ label: "Code", href: repo("hippocampus-3d-segmentation") }],
    },
    {
        id: "skin-lesion-xai-check",
        title: "Is the heatmap looking at the lesion?",
        meta: "Independent project · Code complete, full experiment not run yet",
        figure: {
            src: skinFigure,
            alt: "A skin lesion photo, an expert's outline, and two heatmaps drawn over the lesion",
            caption:
                "Format example: these heatmaps come from a general photo model, before any training on skin images.",
        },
        summary: "Three checks that a meaningless heatmap should fail.",
        problem:
            "A heatmap over a skin lesion looks convincing even when it means nothing. Lesions usually sit in the middle of the photo, so a blob drawn in the center would find most of them too.",
        approach:
            "Three checks a meaningless heatmap should fail: does it point at the lesion better than a center blob, does it fall apart when the model's weights are scrambled, and does the model's confidence match its accuracy?",
        links: [{ label: "Code", href: repo("skin-lesion-xai-check") }],
    },
];
