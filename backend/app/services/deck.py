import json
import random
from pathlib import Path

DATA_DIR = Path(__file__).resolve().parent.parent / "data"


class DeckService:
    def __init__(self):
        self.major_arcana = self._load("major_arcana.json")
        self.minor_arcana = self._load("minor_arcana.json")

    def _load(self, filename: str) -> list[dict]:
        path = DATA_DIR / filename
        with open(path, encoding="utf-8") as f:
            return json.load(f)

    def pick_cards(
        self, *, deck_type: str, count: int, seed: str | None = None
    ) -> list[dict]:
        rng = random.Random(seed)

        if deck_type == "major":
            pool = self.major_arcana
        elif deck_type == "full":
            pool = self.major_arcana + self.minor_arcana
        else:
            pool = self.major_arcana

        count = min(count, len(pool))
        cards = rng.sample(pool, count)

        result = []
        for card in cards:
            result.append({**card, "is_reversed": rng.random() < 0.3})

        return result
