import unittest
from datetime import datetime, timezone, timedelta
from content_access import may_read

NOW = datetime(2026, 12, 7, tzinfo=timezone.utc)

class ContentAccessTests(unittest.TestCase):
    def test_free(self):
        for lesson in ("a1-intro", "a1-bakery", "placement"):
            self.assertTrue(may_read(lesson, now=NOW))
    def test_premium_verified(self):
        self.assertTrue(may_read("a2-work", "account-1", NOW+timedelta(days=1), NOW))
    def test_premium_without_login(self):
        self.assertFalse(may_read("a2-work", None, NOW+timedelta(days=1), NOW))
    def test_expired_or_missing(self):
        for expiry in (None, NOW, NOW-timedelta(days=1), "2027-01-01", datetime(2027,1,1)):
            self.assertFalse(may_read("b2-reading", "account-1", expiry, NOW))
    def test_unknown_content(self):
        for lesson in ("../b2-reading", "unknown", "", None, []):
            self.assertFalse(may_read(lesson, "account-1", NOW+timedelta(days=1), NOW))
    def test_user_flags_not_accepted(self):
        self.assertFalse(may_read("culture-practice", "account-1", True, NOW))

if __name__ == "__main__":
    unittest.main()
