from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.database import get_db
from app.dependencies import require_user
from app.models.reading import Reading, ReadingCard
from app.models.user import User
from app.schemas.generation import CardResponse
from app.schemas.reading import (
    PaginatedReadings,
    ReadingDetail,
    ReadingListItem,
)

router = APIRouter(prefix="/readings", tags=["readings"])


@router.get("", response_model=PaginatedReadings)
async def list_readings(
    page: int = 1,
    limit: int = 20,
    user: User = Depends(require_user),
    db: AsyncSession = Depends(get_db),
):
    offset = (page - 1) * limit

    count_q = select(func.count()).select_from(Reading).where(Reading.user_id == user.id)
    total_result = await db.execute(count_q)
    total = total_result.scalar()

    q = (
        select(Reading)
        .where(Reading.user_id == user.id)
        .order_by(Reading.created_at.desc())
        .offset(offset)
        .limit(limit)
    )
    result = await db.execute(q)
    readings = result.scalars().all()

    items = []
    for r in readings:
        card_count_q = (
            select(func.count())
            .select_from(ReadingCard)
            .where(ReadingCard.reading_id == r.id)
        )
        cc_result = await db.execute(card_count_q)
        card_count = cc_result.scalar()

        items.append(
            ReadingListItem(
                id=r.id,
                spread_type=r.spread_type,
                art_style=r.art_style,
                deck_type=r.deck_type,
                is_demo=r.is_demo,
                card_count=card_count,
                created_at=r.created_at,
            )
        )

    return PaginatedReadings(readings=items, total=total, page=page, limit=limit)


@router.get("/{reading_id}", response_model=ReadingDetail)
async def get_reading(
    reading_id: str,
    user: User = Depends(require_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Reading)
        .where(Reading.id == reading_id, Reading.user_id == user.id)
        .options(selectinload(Reading.cards))
    )
    reading = result.scalar_one_or_none()
    if not reading:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Reading not found",
        )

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
            for c in reading.cards
        ],
    )


@router.delete("/{reading_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_reading(
    reading_id: str,
    user: User = Depends(require_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Reading).where(Reading.id == reading_id, Reading.user_id == user.id)
    )
    reading = result.scalar_one_or_none()
    if not reading:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Reading not found",
        )

    await db.delete(reading)
    await db.commit()
