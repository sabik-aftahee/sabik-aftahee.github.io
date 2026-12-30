import Image from "next/image";

import lungSlices from "@/assets/tour/lung-slices.webp";

/** Slices in the strip, from the front of the chest to the spine. Made by scripts/tour-scan.py. */
export const SLICES = 25;

/** One slice of a real lung CT, with the lungs outlined. The strip holds all slices in one picture, one below the other. */
export function Scan({ slice, className }: { slice: number; className: string }) {
    return (
        <span className={`block aspect-square overflow-hidden ${className}`} aria-hidden="true">
            <Image
                src={lungSlices}
                alt=""
                loading="eager"
                className="h-auto w-full max-w-none"
                style={{ transform: `translateY(${(-100 * slice) / SLICES}%)` }}
            />
        </span>
    );
}
