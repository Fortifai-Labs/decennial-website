"""Build the optimized webp set in src/assets/img from the originals in src/assets.

Run from anywhere:  python scripts/optimize-images.py          (everything)
                    python scripts/optimize-images.py team     (headshots only; also: photos, globe, logo)
Needs Pillow and numpy. Originals are never modified. Photos are never upscaled.

Headshots get three steps so the team grid reads as one set:
  1. Background. Every tile multiplies the photo into its tint, so the studio background has
     to be pure white (or transparent). The background is found by a flood from the top and
     side edges, modelled as a smooth surface, and lifted to white with a soft edge. The grey
     studio backgrounds in KNOCK_OUT are cut out to transparency instead.
  2. Framing. Each photo is cropped (and padded with background above the head where there is
     room) so the eye line and the head size land close to the same place in every tile.
  3. Export at 400x400.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

Image.MAX_IMAGE_PIXELS = None

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src" / "assets"
OUT = SRC / "img"
TEAM = OUT / "team"

# output name -> (original, width). Each also gets a 640px "-640" file for the srcset.
# Journey photos show at about 430 CSS px, platform tiles at about 540.
PHOTO_SMALL = 640
PHOTOS = {
    "fulton-market": ("Other/FultonMarketDistrict.jpg", 960),
    "lakeview-green": ("Other/LakeviewGreen.jpg", 960),
    "soli-3": ("Other/Soli3.jpg", 960),
    "digital-crossroads": ("Other/DigitalCrossroads.jpg", 960),
    "datacenter-1": ("Other/Datacenter1.jpg", 960),
    "datacenter-2": ("Other/Datacenter2.jpg", 960),
    "soli-1": ("Other/Soli1.png", 1200),
    "datacenter-3": ("Other/Datacenter3.jpg", 1200),
}

# output name (kebab first-last) -> original headshot file
HEADSHOTS = {
    "angela-arriaga": "angelaArriaga.png",
    "carter-barczak": "carterBarczak.png",
    "catherine-carter": "elizabethCarter.png",  # the old site maps Catherine to this file
    "william-carter": "williamCarter.png",
    "chase-cook": "chaseCook.png",
    "rob-cumbelich": "robCumbelich.png",
    "angela-duncan": "angelaDuncan.png",
    "nate-dziwulski": "nateDziwulski.png",
    "tate-ferguson": "tateFerguson.png",
    "scott-goodman": "scottGoodman.png",
    "scott-hagood": "scottHagood.png",
    "kosta-hontos": "kostaHontos.png",
    "john-kellam": "johnKellam.png",
    "kevin-kennedy": "kevinKennedy.png",
    "aj-krappman": "ajKrappman.png",
    "john-krappman": "John_Krappman.png",
    "joe-kreeger": "joeKreeger.png",
    "kaitlyn-leahy": "kaitlynLeahy.png",
    "luke-lyons": "lukeLyons.png",
    "owen-mccarthy": "owenMcCarthy.png",
    "david-pavlik": "David_Pavlik.png",
    "zachary-pena": "Zach_Pena.png",
    "adam-pleasant": "adamPleasant.png",
    "mark-pruitt": "markPruitt.png",
    "paul-rambo": "Paul_Rambo.png",
    "rebecca-rose": "rebeccaRose.png",
    "audrey-simpson": "audreySimpson.png",
    "ethan-summers": "ethanSummers.png",
    "will-webb": "willWebb.png",
    "malcolm-weems": "malcolmWeems.png",
}

# Grey or uneven studio backgrounds: cut out to transparency (RGBA output).
KNOCK_OUT = {"nate-dziwulski", "ethan-summers", "scott-hagood"}

# Face landmarks in the 400x400 originals: (eye line x, eye line y, mouth y).
# Measured once with OpenCV's YuNet face detector and kept here, so the script needs no model.
# A new headshot needs a row: the midpoint between the eyes and the height of the mouth.
FACES = {
    "angela-arriaga": (194, 141, 220),
    "carter-barczak": (183, 135, 201),
    "catherine-carter": (203, 157, 206),
    "william-carter": (209, 146, 223),
    "chase-cook": (191, 172, 244),
    "rob-cumbelich": (196, 217, 271),
    "angela-duncan": (196, 122, 174),
    "nate-dziwulski": (198, 146, 212),
    "tate-ferguson": (176, 139, 205),
    "scott-goodman": (176, 133, 200),
    "scott-hagood": (225, 106, 153),
    "kosta-hontos": (216, 190, 245),
    "john-kellam": (223, 150, 196),
    "kevin-kennedy": (214, 162, 233),
    "aj-krappman": (167, 134, 208),
    "john-krappman": (198, 145, 217),
    "joe-kreeger": (199, 141, 204),
    "kaitlyn-leahy": (194, 209, 276),
    "luke-lyons": (191, 142, 189),
    "owen-mccarthy": (202, 161, 238),
    "david-pavlik": (194, 149, 224),
    "zachary-pena": (204, 119, 184),
    "adam-pleasant": (193, 124, 197),
    "mark-pruitt": (196, 131, 187),
    "paul-rambo": (208, 131, 189),
    "rebecca-rose": (201, 123, 178),
    "audrey-simpson": (190, 123, 193),
    "ethan-summers": (187, 116, 164),
    "will-webb": (183, 140, 203),
    "malcolm-weems": (196, 125, 197),
}

HEAD = 400  # output size, square
EYE_LINE = 0.40  # where the eyes should sit, as a fraction of the tile height
EYE_TO_MOUTH = 70.0  # head size target: eye line to mouth, in output pixels
MAX_ZOOM = 1.45  # the originals are only 400px, so small heads are enlarged this far at most

OCEAN = np.array([0x24, 0x1A, 0x2A], dtype=np.float32)
LAND = np.array([0x5A, 0x44, 0x68], dtype=np.float32)
GOLD = np.array([0xEB, 0xBE, 0x07], dtype=np.float32)
LAND_LUM = 192.0  # the source land grey
LOGO_DARK = (0x31, 0x24, 0x39)  # brand aubergine, for the logo on light surfaces
GOLD_SAT = 0.90  # HSV saturation at which a pixel counts as fully gold (source gold is 0.95)


def fit_width(im: Image.Image, width: int) -> Image.Image:
    if im.width <= width:
        return im
    return im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)


def save(im: Image.Image, path: Path, **kw) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path, "WEBP", method=6, **kw)
    print(f"{path.relative_to(ROOT).as_posix():48s} {im.width}x{im.height}  {path.stat().st_size / 1024:7.0f} KB")


def photo(src: str, name: str, width: int, quality: int) -> None:
    im = Image.open(SRC / src).convert("RGB")
    save(fit_width(im, width), OUT / f"{name}.webp", quality=quality)
    save(fit_width(im, PHOTO_SMALL), OUT / f"{name}-{PHOTO_SMALL}.webp", quality=quality)


def has_alpha(im: Image.Image) -> bool:
    return im.mode == "RGBA" and im.getextrema()[3][0] < 255


def blur(a: np.ndarray, radius: float) -> np.ndarray:
    """Gaussian blur of a float image (2D or HxWx3), edges repeated."""
    reach = max(1, int(radius * 3 + 0.5))
    taps = np.exp(-0.5 * (np.arange(-reach, reach + 1) / radius) ** 2).astype(np.float32)
    taps /= taps.sum()
    out = a.astype(np.float32)
    for axis in (0, 1):
        pad = [(0, 0)] * out.ndim
        pad[axis] = (reach, reach)
        padded = np.pad(out, pad, mode="edge")
        out = np.zeros_like(out)
        for i, tap in enumerate(taps):
            window = [slice(None)] * out.ndim
            window[axis] = slice(i, i + out.shape[axis])
            out += tap * padded[tuple(window)]
    return out


def grow(mask: np.ndarray) -> np.ndarray:
    """The mask plus its 4-neighbours."""
    out = mask.copy()
    out[1:] |= mask[:-1]
    out[:-1] |= mask[1:]
    out[:, 1:] |= mask[:, :-1]
    out[:, :-1] |= mask[:, 1:]
    return out


def studio_background(rgb: np.ndarray, face: tuple[int, int, int]) -> tuple[np.ndarray, np.ndarray]:
    """Find the studio background of an opaque headshot.

    Returns (alpha, backdrop): alpha is 0 on the background and 1 on the person, soft at the
    edge; backdrop is the background color modelled under every pixel.
    """
    h, w = rgb.shape[:2]
    eye_x, eye_y, mouth_y = face
    lum = rgb.mean(axis=2)
    mx, mn = rgb.max(axis=2), rgb.min(axis=2)
    sat = (mx - mn) / np.maximum(mx, 1.0)
    gy, gx = np.gradient(blur(lum, 1.0))
    grad = np.hypot(gx, gy)

    # Background candidates: neutral, smooth, not dark. Studio backgrounds are all three;
    # skin and hair are colored, suits are dark, and every outline is a strong gradient.
    can = (sat < 0.14) & (grad < 5.0) & (lum > 90.0)

    # Flood in from the top and side edges (the bottom edge is always the person).
    bg = np.zeros((h, w), dtype=bool)
    bg[0, :] = can[0, :]
    bg[:, 0] = can[:, 0]
    bg[:, -1] = can[:, -1]
    while True:
        nxt = grow(bg) & can
        if nxt.sum() == bg.sum():
            break
        bg = nxt

    known = bg.astype(np.float32)
    if known.sum() < 0.02 * h * w:  # no studio background to speak of: leave the photo alone
        return np.ones((h, w), dtype=np.float32), np.full_like(rgb, 255.0)

    # Model the backdrop everywhere from the background pixels: a normalized blur at a
    # tight radius, falling back to a wide one, and to the mean deep inside the person.
    mean = rgb[bg].mean(axis=0)
    weight_near, weight_far = blur(known, 6), blur(known, 40)
    near = blur(rgb * known[..., None], 6) / np.maximum(weight_near, 1e-6)[..., None]
    far = blur(rgb * known[..., None], 40) / np.maximum(weight_far, 1e-6)[..., None]
    t_far = np.clip(weight_far / 0.05, 0.0, 1.0)[..., None]
    far = far * t_far + mean * (1.0 - t_far)
    t_near = np.clip(weight_near / 0.25, 0.0, 1.0)[..., None]
    backdrop = near * t_near + far * (1.0 - t_near)

    # Alpha: 0 on the flood, 1 away from it, and in the band between (the soft outline and
    # loose hair) by how far the pixel's color is from the backdrop behind it.
    diff = np.abs(rgb - backdrop).max(axis=2)
    by_color = np.clip((diff - 8.0) / 34.0, 0.0, 1.0)
    band = bg.copy()
    for _ in range(5):
        band = grow(band)
    alpha = np.where(bg, 0.0, np.where(band, by_color, 1.0)).astype(np.float32)
    alpha = np.where(bg, 0.0, blur(alpha, 0.7))
    return alpha.astype(np.float32), backdrop


def clean_background(im: Image.Image, name: str) -> Image.Image:
    """Step 1: white background (RGB), or a cut-out (RGBA) for the names in KNOCK_OUT."""
    rgb = np.asarray(im.convert("RGB"), dtype=np.float32)
    alpha, backdrop = studio_background(rgb, FACES[name])
    if name in KNOCK_OUT:
        # Take the backdrop's share back out of the soft edge, so no grey fringe is left.
        a = alpha[..., None]
        person = np.where(a > 0.04, (rgb - (1.0 - a) * backdrop) / np.maximum(a, 0.04), rgb)
        out = np.dstack([np.clip(person, 0, 255), alpha * 255.0])
        return Image.fromarray(np.clip(out + 0.5, 0, 255).astype(np.uint8), "RGBA")
    # The same matte laid over white: each pixel rises by what its backdrop lacks to white.
    out = rgb + (1.0 - alpha[..., None]) * (255.0 - backdrop)
    return Image.fromarray(np.clip(out + 0.5, 0, 255).astype(np.uint8), "RGB")


def frame(im: Image.Image, name: str) -> Image.Image:
    """Step 2: crop and pad so the eye line and head size match across the grid.

    The crop is a square of `side` source pixels whose top edge may sit above the photo when
    the photo's top edge is clear background (the gap is filled with background). It never
    reaches past the sides or the bottom, where the shoulders would be cut by a blank edge.
    """
    eye_x, eye_y, mouth_y = FACES[name]
    w, h = im.size
    step = float(mouth_y - eye_y)
    a = np.asarray(im)
    if im.mode == "RGBA":
        clear_top = bool(a[:3, :, 3].max() < 8)
    else:
        clear_top = bool(a[:3].min() > 250)

    best = None
    for side in range(int(min(w, h) / MAX_ZOOM), min(w, h) + 1):
        for eye in np.arange(0.30, 0.461, 0.005):
            top = eye_y - eye * side
            if top + side > h or (top < 0 and not clear_top) or top < -0.2 * side:
                continue
            size = step * HEAD / side
            # A head larger than the target costs more than one out of place: tight crops
            # (hair already at the top edge) are left alone instead of being enlarged further.
            oversize = 6.0 if size > EYE_TO_MOUTH else 1.0
            cost = oversize * (size / EYE_TO_MOUTH - 1.0) ** 2 + ((eye - EYE_LINE) / EYE_LINE) ** 2
            if best is None or cost < best[0]:
                best = (cost, side, top)
    if best is None:  # no better framing fits: keep the photo as it is
        print(f"    {name}: kept as framed")
        return im.resize((HEAD, HEAD), Image.LANCZOS)
    _, side, top = best
    left = int(round(min(max(eye_x - side / 2, 0), w - side)))
    top = int(round(top))
    fill = (255, 255, 255, 0) if im.mode == "RGBA" else (255, 255, 255)
    canvas = Image.new(im.mode, (side, side), fill)
    canvas.paste(im.crop((left, max(top, 0), left + side, top + side)), (0, max(-top, 0)))
    size = step * HEAD / side
    print(f"    {name}: crop {side}px from ({left}, {top}), zoom {HEAD / side:.2f}, eye to mouth {size:.0f}px")
    return canvas.resize((HEAD, HEAD), Image.LANCZOS)


def headshot(src: str, name: str) -> None:
    im = Image.open(SRC / "Headshots" / src)
    im = im.convert("RGBA") if has_alpha(im) else im.convert("RGB")
    if im.size != (HEAD, HEAD):
        raise SystemExit(f"{src}: expected a {HEAD}x{HEAD} original, the FACES table is in those pixels")
    # Some originals carry a one-pixel frame line: repeat the third row and column outward.
    px = np.array(im)
    px[:2], px[-2:] = px[2], px[-3]
    px[:, :2], px[:, -2:] = px[:, 2:3], px[:, -3:-2]
    im = Image.fromarray(px, im.mode)
    if im.mode == "RGB":
        im = clean_background(im, name)
    save(frame(im, name), TEAM / f"{name}.webp", quality=86, alpha_quality=100)


def globe_map() -> None:
    im = Image.open(SRC / "Other" / "Decennial_Global_Reach_Map.png").convert("RGB")
    im = fit_width(im, 4096)
    a = np.asarray(im, dtype=np.float32)
    mx = a.max(axis=2)
    mn = a.min(axis=2)
    sat = (mx - mn) / np.maximum(mx, 1.0)
    g = np.clip(sat / GOLD_SAT, 0.0, 1.0)[..., None]
    lum = 0.299 * a[..., 0] + 0.587 * a[..., 1] + 0.114 * a[..., 2]
    t = np.clip((lum - LAND_LUM) / (255.0 - LAND_LUM), 0.0, 1.0)[..., None]
    base = LAND * (1.0 - t) + OCEAN * t
    out = base * (1.0 - g) + GOLD * g
    save(Image.fromarray(np.clip(out + 0.5, 0, 255).astype(np.uint8), "RGB"), OUT / "globe-map.webp", quality=90)


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    only = set(sys.argv[1:])

    if not only or "photos" in only:
        hero = Image.open(SRC / "Other" / "DX-Phase3.jpg").convert("RGB")
        save(fit_width(hero, 2400), OUT / "hero.webp", quality=70)
        save(fit_width(hero, 1200), OUT / "hero-1200.webp", quality=74)

        for name, (src, width) in PHOTOS.items():
            photo(src, name, width, 78)

        grid = Image.open(SRC / "Other" / "PerpetualGrid.png").convert("RGBA")
        save(fit_width(grid, 1200), OUT / "perpetual-grid.webp", quality=84, alpha_quality=95)

        logo = Image.open(SRC / "Logos" / "Decennial_White_Horizontal.png").convert("RGBA")
        save(fit_width(logo, 620), OUT / "logo-white.webp", lossless=True)

    if not only or "photos" in only or "logo" in only:
        # The dark logo for light surfaces: the white horizontal logo with every pixel
        # recolored to the brand aubergine, alpha kept as it is.
        logo = fit_width(Image.open(SRC / "Logos" / "Decennial_White_Horizontal.png").convert("RGBA"), 620)
        px = np.array(logo)
        px[..., :3] = LOGO_DARK
        save(Image.fromarray(px, "RGBA"), OUT / "logo-dark.webp", lossless=True, exact=True)

    if not only or "team" in only:
        for name, src in HEADSHOTS.items():
            headshot(src, name)

    if not only or "globe" in only:
        globe_map()

    total = sum(p.stat().st_size for p in OUT.rglob("*.webp"))
    print(f"total src/assets/img: {total / 1024 / 1024:.2f} MB in {len(list(OUT.rglob('*.webp')))} files")


if __name__ == "__main__":
    main()
