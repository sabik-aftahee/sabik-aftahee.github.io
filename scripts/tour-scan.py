"""Make the strip of CT slices that the tour scrolls through (src/assets/tour/lung-slices.webp).

Usage: python scripts/tour-scan.py <LungCT folder> <output.webp>
Data: Learn2Reg Lung CT, CC BY 4.0, https://doi.org/10.5281/zenodo.3835682
Needs numpy, nibabel, scipy and Pillow. Change FRAMES or the size here and in src/components/tour/Scan.tsx together.
"""

import sys
from pathlib import Path

import nibabel as nib
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

CASE = "LungCT_0001_0001.nii.gz"  # breathed in
FRAMES, WIDTH, HEIGHT = 25, 240, 240
FRONT, BACK = 0.74, 0.24  # share of the depth: from the heart to the spine
OUTLINE = (240, 119, 63)


def load(path):
    image = nib.as_closest_canonical(nib.load(path))
    return np.asanyarray(image.dataobj).astype(np.float32), image.header.get_zooms()[:3]


def view(volume, depth):
    """A front view, blended between neighbouring slices, with the patient's right side on the left as on any chest film."""
    low = int(depth)
    mixed = volume[:, low] * (1 - depth + low) + volume[:, low + 1] * (depth - low)
    return mixed.T[::-1, ::-1]


def resize(array, size, box):
    return Image.fromarray(array).resize(size, Image.Resampling.BICUBIC, box=box)


root, out = Path(sys.argv[1]), Path(sys.argv[2])
scan, (dx, dy, dz) = load(root / "imagesTr" / CASE)
mask, _ = load(root / "masksTr" / CASE)

# Drop the empty slices above and below the patient.
filled = np.flatnonzero((scan > -500).mean((0, 1)) > 0.05)
scan, mask = scan[:, :, filled[0] : filled[-1] + 1], mask[:, :, filled[0] : filled[-1] + 1]

# Crop around the lungs, keeping real proportions.
found = np.argwhere(mask > 0)
(x0, _, z0), (x1, _, z1) = found.min(0), found.max(0)
centre_x = scan.shape[0] - (x0 + x1) / 2
centre_z = scan.shape[2] - (z0 + z1) / 2
tall = min((z1 - z0) * dz * 1.14, scan.shape[2] * dz)
wide = tall * WIDTH / HEIGHT
if wide < (x1 - x0) * dx * 1.1:
    wide = (x1 - x0) * dx * 1.1
    tall = wide * HEIGHT / WIDTH
left = np.clip(centre_x - wide / dx / 2, 0, scan.shape[0] - wide / dx)
top = np.clip(centre_z - tall / dz / 2, 0, max(0, scan.shape[2] - tall / dz))
box = (left, top, left + wide / dx, min(top + tall / dz, scan.shape[2]))

strip = Image.new("RGB", (WIDTH, HEIGHT * FRAMES))
for i, share in enumerate(np.linspace(FRONT, BACK, FRAMES)):
    depth = share * scan.shape[1]
    grey = np.clip((view(scan, depth) + 1000) / 1350, 0, 1) ** 1.25 * 235
    frame = resize(grey.astype(np.float32), (WIDTH, HEIGHT), box).convert("L").convert("RGB")
    # The outline is drawn at four times the size and shrunk, which gives a smooth thin line.
    big = resize(view((mask > 0).astype(np.float32), depth), (WIDTH * 4, HEIGHT * 4), box)
    inside = ndimage.gaussian_filter(np.asarray(big), 5) > 0.5
    labels, count = ndimage.label(inside)
    if count:
        sizes = ndimage.sum(inside, labels, range(1, count + 1))
        inside = np.isin(labels, 1 + np.flatnonzero(sizes > 2500))
    inside = ndimage.binary_fill_holes(inside)
    edge = ndimage.binary_dilation(inside, iterations=5) & ~ndimage.binary_erosion(inside, iterations=5)
    line = Image.fromarray((edge * 255).astype(np.uint8)).resize((WIDTH, HEIGHT), Image.Resampling.LANCZOS)
    frame.paste(OUTLINE, (0, 0), line)
    strip.paste(frame, (0, HEIGHT * i))

out.parent.mkdir(parents=True, exist_ok=True)
strip.save(out, quality=72, method=6)
print(out, strip.size, out.stat().st_size // 1024, "KB")
