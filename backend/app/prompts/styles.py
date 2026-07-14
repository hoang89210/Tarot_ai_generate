STYLE_TEMPLATES = {
    "classic": (
        "rider-waite tarot card illustration, {base_prompt}, "
        "medieval woodcut style, ornate gold border, occult symbols, "
        "parchment texture, vintage, detailed linework, muted earth tones"
    ),
    "cyberpunk": (
        "cyberpunk tarot card, {base_prompt}, neon pink and cyan lighting, "
        "holographic overlays, rain-slicked streets, dark atmosphere, "
        "glowing circuit details, futuristic cityscape, blade runner aesthetic"
    ),
    "watercolor": (
        "watercolor painting tarot card, {base_prompt}, soft pastel washes, "
        "boho style, ethereal light, gentle flowing brushstrokes, "
        "dreamy atmosphere, artistic, delicate paper texture"
    ),
    "anime": (
        "anime style tarot card, {base_prompt}, cel shaded, vibrant colors, "
        "manga illustration, dramatic lighting, detailed character design, "
        "japanese art style, floating magical particles, clean lineart"
    ),
}

STYLE_STRENGTH = {
    "classic": 0.75,
    "cyberpunk": 0.80,
    "watercolor": 0.70,
    "anime": 0.75,
}

STYLE_NAMES = list(STYLE_TEMPLATES.keys())
