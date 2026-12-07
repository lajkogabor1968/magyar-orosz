import unittest
from datetime import datetime, timezone
from entitlement import entitlement

NOW = datetime(2026, 12, 7, tzinfo=timezone.utc)

def purchase(state="ACTIVE", expiry="2027-01-01T00:00:00Z", product="tanmuhely_premium", plan="monthly", ack="ACKNOWLEDGED"):
    return {"subscriptionState": "SUBSCRIPTION_STATE_"+state,
            "acknowledgementState": "ACKNOWLEDGEMENT_STATE_"+ack,
            "lineItems": [{"productId": product, "offerDetails": {"basePlanId": plan}, "expiryTime": expiry}]}

class EntitlementTests(unittest.TestCase):
    def test_allowed(self):
        for state in ("ACTIVE", "IN_GRACE_PERIOD", "CANCELED"):
            for plan in ("monthly", "yearly"):
                self.assertIsNotNone(entitlement(purchase(state=state, plan=plan), NOW))
    def test_denied(self):
        for state in ("PENDING", "EXPIRED", "ON_HOLD", "PAUSED", "UNSPECIFIED", "PENDING_PURCHASE_CANCELED", "UNKNOWN"):
            self.assertIsNone(entitlement(purchase(state=state), NOW))
    def test_expiry(self):
        for value in ("2026-12-07T00:00:00Z", "2026-12-06T00:00:00Z", "invalid", "2027-01-01", None):
            self.assertIsNone(entitlement(purchase(expiry=value), NOW))
    def test_wrong_product_plan(self):
        self.assertIsNone(entitlement(purchase(product="other"), NOW))
        self.assertIsNone(entitlement(purchase(plan="unknown"), NOW))
    def test_acknowledgement(self):
        self.assertIsNone(entitlement(purchase(ack="PENDING"), NOW))
    def test_malformed(self):
        for value in (None, {}, [], {"subscriptionState": "SUBSCRIPTION_STATE_ACTIVE"}):
            self.assertIsNone(entitlement(value, NOW))

if __name__ == "__main__":
    unittest.main()
