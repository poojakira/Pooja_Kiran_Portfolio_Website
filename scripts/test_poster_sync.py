"""Check retry boundaries without trusting network availability."""

import unittest
from io import BytesIO
from unittest.mock import patch
from urllib.error import HTTPError
from urllib.request import Request

from sync_poster_assets import fetch_image


class RetryTests(unittest.TestCase):
    @patch("sync_poster_assets.time.sleep")
    @patch("sync_poster_assets.urlopen")
    def test_transient_error_retries_only_until_response(self, fetch, sleep):
        fetch.side_effect = [HTTPError("", 503, "busy", {}, None), BytesIO(b"<svg />")]
        self.assertEqual(fetch_image(Request("https://example.org")), b"<svg />")
        sleep.assert_called_once_with(1)

    @patch("sync_poster_assets.time.sleep")
    @patch("sync_poster_assets.urlopen")
    def test_never_accepts_failed_downloads(self, fetch, sleep):
        for status, attempts in [(404, 1), (503, 3)]:
            fetch.reset_mock()
            fetch.side_effect = HTTPError("", status, "unavailable", {}, None)
            with self.assertRaises(HTTPError):
                fetch_image(Request("https://example.org"))
            self.assertEqual(fetch.call_count, attempts)


if __name__ == "__main__":
    unittest.main()
