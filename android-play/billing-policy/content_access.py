"""Server-side access decision example. No network endpoints or content are deployed.

A trusted backend must construct the authenticated principal and verified expiry,
never use client-supplied flags, catalog metadata, or expiry. Private assets must
not be served from public GitHub Pages or a public object store.
"""
from datetime import datetime, timezone

# Proposed sample catalog: only these explicit content IDs are recognized.
CATALOG = {
    "a1-intro": "free",
    "a1-bakery": "free",
    "placement": "free",
    "a1-travel-extended": "premium",
    "a2-work": "premium",
    "b1-administration": "premium",
    "b2-reading": "premium",
    "culture-practice": "premium",
}

def may_read(content_id, principal_id=None, verified_expiry=None, now=None):
    if not isinstance(content_id, str):
        return False
    access = CATALOG.get(content_id)
    if access == "free":
        return True
    if access != "premium":
        return False
    if not isinstance(principal_id, str) or not principal_id.strip():
        return False
    if not isinstance(verified_expiry, datetime) or verified_expiry.tzinfo is None:
        return False
    now = now or datetime.now(timezone.utc)
    if not isinstance(now, datetime) or now.tzinfo is None:
        return False
    return verified_expiry > now
