from typing import NamedTuple


class Summary(NamedTuple):
    summary: str
    words: int


def normalize_summary(text: str) -> Summary:
    cleaned = " ".join(text.strip().split())
    return Summary(summary=cleaned, words=len(cleaned.split()))
