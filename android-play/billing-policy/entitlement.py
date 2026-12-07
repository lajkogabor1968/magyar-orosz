"""Pure entitlement policy for a future authenticated Play verification backend.

Only pass responses obtained directly from the Google Play Developer API.
This module does NOT authenticate clients, call Google, bind purchase tokens,
acknowledge purchases, issue access tokens or provide a deployed backend.
"""
from datetime import datetime, timezone

PRODUCT = "tanmuhely_premium"
PLANS = frozenset({"monthly", "yearly"})
ACCESS_STATES = frozenset({
    "SUBSCRIPTION_STATE_ACTIVE",
    "SUBSCRIPTION_STATE_IN_GRACE_PERIOD",
    "SUBSCRIPTION_STATE_CANCELED",  # cancellation permits access until expiry
})

def entitlement(response, now=None):
    """Return verified-product expiry or None; unknown states fail closed."""
    now = now or datetime.now(timezone.utc)
    if not isinstance(response, dict) or response.get("subscriptionState") not in ACCESS_STATES:
        return None
    if response.get("acknowledgementState") != "ACKNOWLEDGEMENT_STATE_ACKNOWLEDGED":
        return None
    items = response.get("lineItems", [])
    if not isinstance(items, list):
        return None
    expiries = []
    for item in items:
        if not isinstance(item, dict) or item.get("productId") != PRODUCT:
            continue
        offer = item.get("offerDetails")
        if not isinstance(offer, dict) or offer.get("basePlanId") not in PLANS:
            continue
        try:
            expiry = datetime.fromisoformat(item["expiryTime"].replace("Z", "+00:00"))
            if expiry.tzinfo is not None and expiry > now:
                expiries.append(expiry)
        except (KeyError, ValueError, TypeError, AttributeError):
            continue
    return max(expiries) if expiries else None
