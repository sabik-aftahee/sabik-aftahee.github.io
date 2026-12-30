import type { Metadata } from "next";
import { IBM_Plex_Sans, Newsreader } from "next/font/google";

import { profile, research } from "@/content/profile";
import { siteUrl } from "@/lib/site";

import "./globals.css";

const newsreader = Newsreader({
    variable: "--font-newsreader",
    subsets: ["latin"],
    style: ["normal", "italic"],
    axes: ["opsz"],
});

const plexSans = IBM_Plex_Sans({
    variable: "--font-plex-sans",
    subsets: ["latin"],
    weight: ["400", "500", "600"],
    style: ["normal", "italic"],
});

const shareImage = { url: "/og.png", width: 1200, height: 630, alt: `${profile.name}: ${research.question}` };

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: `${profile.name}: medical imaging and trustworthy AI`,
    description: profile.lede,
    authors: [{ name: profile.name }],
    openGraph: {
        title: profile.name,
        description: profile.lede,
        type: "profile",
        images: [shareImage],
    },
    twitter: { card: "summary_large_image", title: profile.name, description: profile.lede, images: [shareImage] },
};

// Runs before paint so a saved theme choice doesn't flash the wrong colors.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="en" suppressHydrationWarning className={`${newsreader.variable} ${plexSans.variable}`}>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>
            <body className="min-h-screen">{children}</body>
        </html>
    );
}
