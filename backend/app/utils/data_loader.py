"""Structured JSON data loader with validation and caching."""

import json
from functools import lru_cache
from pathlib import Path
from typing import Any

from app.core.exceptions import DataSourceError

DATA_DIR = Path(__file__).resolve().parent.parent / "data"


@lru_cache
def load_json_data(filename: str) -> dict[str, Any]:
    """Load and parse a JSON data file from app/data/."""
    file_path = DATA_DIR / filename
    if not file_path.is_file():
        raise DataSourceError(f"Required data file '{filename}' is missing.")
    try:
        with file_path.open("r", encoding="utf-8") as handle:
            payload = json.load(handle)
    except (OSError, json.JSONDecodeError) as exc:
        raise DataSourceError(f"Failed to load data file '{filename}'.") from exc

    if not isinstance(payload, dict):
        raise DataSourceError(f"Data file '{filename}' must contain a JSON object.")
    return payload
