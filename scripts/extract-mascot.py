"""Cuts the two supplied sprite sheets into aligned mascot assets. No resampling, no repainting.
Usage: python3 scripts/extract-mascot.py HEAD_SHEET.png BODY_SHEET.png   (needs Pillow, numpy, scipy)"""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage

def sheet(path):
    a = np.array(Image.open(path).convert('RGBA'))
    lab, n = ndimage.label(a[..., 3] > 12, structure=np.ones((3, 3)))
    centres = ndimage.center_of_mass(lab > 0, lab, range(1, n + 1))
    return a, lab, centres

def cell(s, x0, x1, y0, y1):
    """Every connected piece (character plus its marks) whose centre is inside the window."""
    a, lab, centres = s
    ids = [i + 1 for i, (y, x) in enumerate(centres) if x0 <= x < x1 and y0 <= y < y1]
    mask = ndimage.binary_dilation(np.isin(lab, ids)) & ((lab == 0) | np.isin(lab, ids))
    out = a.copy(); out[~mask | (a[..., 3] == 0)] = 0
    return out

def bounds(mask):
    ys, xs = np.nonzero(mask)
    return xs.min(), xs.max() + 1, ys.min(), ys.max() + 1

def place(img, cx, bottom, size):
    w, h = size
    l, r, t, b = bounds(img[..., 3] > 0)
    crop = Image.fromarray(img[t:b, l:r])
    x, y = int(round(w / 2 - (cx - l))), h - 4 - (bottom - t)
    assert x >= 0 and y >= 0 and x + crop.width <= w and y + crop.height <= h, ('clipped', x, y, crop.size)
    canvas = Image.new('RGBA', size); canvas.paste(crop, (x, y))
    return canvas

def save(img, name):
    img.save(f'public/mascot/{name}.webp', 'WEBP', lossless=True, method=6, exact=False)

def solid(img):
    """Alpha mask without the blue "zz" marks, so alignment follows the head itself."""
    r, g, b = (img[..., i].astype(int) for i in range(3))
    return (img[..., 3] > 128) & ~((b > r + 30) & (b > 120))

heads, body = sheet(sys.argv[1]), sheet(sys.argv[2])
NAMES = ['neutral', 'annoyed', 'crying', 'surprised', 'wink', 'love', 'sleepy', 'laughing', 'cool']
ROWS = [0, 120, 232, 344, 456, 568, 678, 796, 908, 1024]
aligned = {}
for i, name in enumerate(NAMES):
    img = cell(heads, 330, 490, ROWS[i], ROWS[i + 1])
    l, r, t, b = bounds(solid(img))
    aligned[name] = place(img, (l + r) / 2, b, (120, 120))
    save(aligned[name], f'heads/{name}')

img = cell(heads, 110, 290, ROWS[0], ROWS[1])          # three-quarter view, used as "curious"
l, r, t, b = bounds(solid(img))
save(place(img, (l + r) / 2, b, (120, 120)), 'heads/curious')

# Blink: the neutral head with the sleepy head's closed eyes. Only the two eye boxes change.
open_eyes, shut = np.array(aligned['neutral']), np.array(aligned['sleepy'])
r, g, b = (open_eyes[..., i].astype(int) for i in range(3))
dark = (r < 50) & (g < 45) & (b < 45) & (open_eyes[..., 3] > 200)
lab, n = ndimage.label(dark)
eyes = sorted(ndimage.find_objects(lab), key=lambda s: -(lab[s] > 0).sum())[:2]
blink = open_eyes.copy()
for ys, xs in eyes:
    box = (slice(ys.start - 2, ys.stop + 2), slice(xs.start - 3, xs.stop + 3))
    blink[box] = shut[box]
save(Image.fromarray(blink), 'heads/blink')

POSES = ['happy', 'angry', 'crying', 'surprised', 'sleeping', 'curious']
ROWS = [0, 196, 366, 512, 690, 832, 1024]
for i, name in enumerate(POSES):
    img = cell(body, 310, 520, ROWS[i], ROWS[i + 1])
    r, g, b = (img[..., k].astype(int) for k in range(3))
    brown = (img[..., 3] > 128) & (r >= g) & (g >= b) & (r - b < 120) & (r < 250)   # ignore marks
    lab, n = ndimage.label(brown)
    main = lab == 1 + np.argmax(ndimage.sum(brown, lab, range(1, n + 1)))
    l, rr, t, bb = bounds(main)
    save(place(img, (l + rr) / 2, bounds(img[..., 3] > 128)[3], (224, 192)), f'full-body/{name}')
