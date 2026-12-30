import fs from "node:fs";
import path from "node:path";

import { profile } from "@/content/profile";

/** Checked at build time so the page never links to a CV or photo that hasn't been added yet. */
export function publicFileExists(file: string): boolean {
    return fs.existsSync(path.join(process.cwd(), "public", file));
}

export function getAssets() {
    return {
        cvHref: publicFileExists(profile.cvFile) ? `/${profile.cvFile}` : undefined,
        photoSrc: publicFileExists(profile.photoFile) ? `/${profile.photoFile}` : undefined,
    };
}
