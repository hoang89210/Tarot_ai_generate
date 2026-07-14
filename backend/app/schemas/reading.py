from datetime import datetime

from pydantic import BaseModel

from app.schemas.generation import CardResponse


class ReadingListItem(BaseModel):
    id: str
    spread_type: str | None
    art_style: str
    deck_type: str
    is_demo: bool
    card_count: int
    created_at: datetime

    class Config:
        from_attributes = True


class ReadingDetail(BaseModel):
    id: str
    spread_type: str | None
    art_style: str
    deck_type: str
    is_demo: bool
    created_at: datetime
    cards: list[CardResponse]

    class Config:
        from_attributes = True


class PaginatedReadings(BaseModel):
    readings: list[ReadingListItem]
    total: int
    page: int
    limit: int
