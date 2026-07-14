from pydantic import BaseModel


class GenerateRequest(BaseModel):
    image_url: str
    art_style: str
    deck_type: str = "major"
    spread_type: str | None = None


class CardResponse(BaseModel):
    name: str
    image_url: str
    position: str
    is_reversed: bool
    upright: str
    reversed: str
    card_data: dict


class GenerateResponse(BaseModel):
    reading_id: str
    cards: list[CardResponse]
    is_demo: bool
