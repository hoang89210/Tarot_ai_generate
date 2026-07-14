import uuid
from datetime import datetime

from sqlalchemy import Boolean, DateTime, ForeignKey, Integer, JSON, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class Reading(Base):
    __tablename__ = "readings"

    id: Mapped[str] = mapped_column(
        String(36), primary_key=True, default=lambda: str(uuid.uuid4())
    )
    user_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("users.id"), nullable=False
    )
    spread_type: Mapped[str | None] = mapped_column(String(50), nullable=True)
    art_style: Mapped[str] = mapped_column(String(50), nullable=False)
    deck_type: Mapped[str] = mapped_column(String(20), nullable=False)
    reading_text: Mapped[str | None] = mapped_column(Text, nullable=True)
    is_demo: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime, default=func.now()
    )

    user: Mapped["User"] = relationship("User", back_populates="readings")
    cards: Mapped[list["ReadingCard"]] = relationship(
        "ReadingCard", back_populates="reading", cascade="all, delete-orphan"
    )


class ReadingCard(Base):
    __tablename__ = "reading_cards"

    id: Mapped[str] = mapped_column(
        String(36), primary_key=True, default=lambda: str(uuid.uuid4())
    )
    reading_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("readings.id"), nullable=False
    )
    card_name: Mapped[str] = mapped_column(String(100), nullable=False)
    position: Mapped[str] = mapped_column(String(50), nullable=False)
    is_reversed: Mapped[bool] = mapped_column(Boolean, default=False)
    image_url: Mapped[str] = mapped_column(String(500), nullable=False)
    card_data: Mapped[dict] = mapped_column(JSON, default=dict)

    reading: Mapped["Reading"] = relationship("Reading", back_populates="cards")
