import replicate

from app.config import settings
from app.prompts.styles import STYLE_TEMPLATES, STYLE_STRENGTH

STYLES_WITH_STRENGTH = STYLE_STRENGTH


async def generate_card_image(
    user_image_url: str,
    card: dict,
    art_style: str,
) -> str:
    base_prompt = card["base_prompt"]
    style_prompt = STYLE_TEMPLATES[art_style].format(base_prompt=base_prompt)

    output = replicate.run(
        "stability-ai/stable-diffusion-3.5-large",
        input={
            "prompt": style_prompt,
            "negative_prompt": (
                "photorealistic, modern clothing, glasses, contemporary, "
                "ugly, deformed, blurry, low quality, text, watermark"
            ),
            "image": user_image_url,
            "strength": STYLES_WITH_STRENGTH.get(art_style, 0.75),
            "num_outputs": 1,
            "guidance_scale": 7.5,
            "num_inference_steps": 30,
            "aspect_ratio": "2:3",
        },
    )
    return output[0]
