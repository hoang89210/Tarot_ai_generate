import asyncio
import uuid
from datetime import date

from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import settings
from app.database import get_db
from app.dependencies import get_current_user
from app.models.reading import Reading, ReadingCard
from app.models.user import User
from app.schemas.generation import CardResponse, GenerateRequest, GenerateResponse
from app.services.deck import DeckService
from app.services.image_gen import generate_card_image
from app.schemas.reading import ReadingDetail, ReadingListItem

router = APIRouter(prefix="/generate", tags=["generate"])
deck_service = DeckService()

POSITIONS = {
    "single": ["The Card"],
    "three_card": ["Past", "Present", "Future"],
}


@router.post("", response_model=GenerateResponse)
async def generate(
    body: GenerateRequest,
    request: Request,
    db: AsyncSession = Depends(get_db),
    user: User | None = Depends(get_current_user),
):
    is_demo = user is None

    if is_demo:
        card_count = 4
        deck_type = "major"
    else:
        card_count = _get_card_count(body.spread_type)
        deck_type = body.deck_type

    seed = str(user.id if user else request.client.host) + str(date.today())
    cards = deck_service.pick_cards(deck_type=deck_type, count=card_count, seed=seed)

    positions = POSITIONS.get(body.spread_type, [f"Card {i+1}" for i in range(card_count)])
    if len(cards) > len(positions):
        positions = [f"Card {i+1}" for i in range(len(cards))]

    tasks = [
        generate_card_image(body.image_url, card, body.art_style)
        for card in cards
    ]
    try:
        image_urls = await asyncio.gather(*tasks, return_exceptions=True)
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Image generation failed. Please try again.",
        )

    reading = Reading(
        user_id=user.id if user else str(uuid.uuid4()),
        spread_type=body.spread_type,
        art_style=body.art_style,
        deck_type=deck_type,
        is_demo=is_demo,
    )
    db.add(reading)
    await db.flush()

    response_cards = []
    for i, (card, image_url_or_err) in enumerate(zip(cards, image_urls)):
        if isinstance(image_url_or_err, Exception):
            continue
        position = positions[i] if i < len(positions) else f"Card {i+1}"

        card_record = ReadingCard(
            reading_id=reading.id,
            card_name=card["name"],
            position=position,
            is_reversed=card["is_reversed"],
            image_url=image_url_or_err,
            card_data=card,
        )
        db.add(card_record)

        response_cards.append(
            CardResponse(
                name=card["name"],
                image_url=image_url_or_err,
                position=position,
                is_reversed=card["is_reversed"],
                upright=card["upright"],
                reversed=card["reversed"],
                card_data=card,
            )
        )

    if not is_demo and user:
        user.readings_count += 1

    await db.commit()
    await db.refresh(reading)

    return GenerateResponse(
        reading_id=str(reading.id),
        cards=response_cards,
        is_demo=is_demo,
    )


@router.get("/{reading_id}")
async def get_reading(
    reading_id: str,
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Reading).where(Reading.id == reading_id)
    )
    reading = result.scalar_one_or_none()
    if not reading:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Reading not found")

    result = await db.execute(
        select(ReadingCard).where(ReadingCard.reading_id == reading_id)
    )
    cards = result.scalars().all()

    return ReadingDetail(
        id=reading.id,
        spread_type=reading.spread_type,
        art_style=reading.art_style,
        deck_type=reading.deck_type,
        is_demo=reading.is_demo,
        created_at=reading.created_at,
        cards=[
            CardResponse(
                name=c.card_name,
                image_url=c.image_url,
                position=c.position,
                is_reversed=c.is_reversed,
                upright=c.card_data.get("upright", ""),
                reversed=c.card_data.get("reversed", ""),
                card_data=c.card_data,
            )
            for c in cards
        ],
    )


def _get_card_count(spread_type: str | None) -> int:
    if spread_type == "single":
        return 1
    elif spread_type == "three_card":
        return 3
    else:
        return 3
