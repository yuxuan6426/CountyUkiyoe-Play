from pathlib import Path
import tempfile
import unittest

from build import public_base
from release_checks import prepare_output
from tools.assemble_pages import assemble


class ReleaseTests(unittest.TestCase):
    def test_public_base(self):
        self.assertEqual(public_base(""), "")
        for addr in ("https://example.org/play", "https://example.org/play/", "https://example.org/play//"):
            self.assertEqual(public_base(addr), "https://example.org/play/")
        for addr in ("file:///test", "https://example.org/a b", "https://example.org:abc/",
                     "https://example.org/?s=2", "https://example.org/#card", "https://@example.org/"):
            with self.assertRaises(ValueError):
                public_base(addr)

    def test_nonempty_directory_stays_intact(self):
        with tempfile.TemporaryDirectory() as folder:
            p = Path(folder).resolve()
            note = p / "note.md"
            note.write_bytes(b"preserve")
            with self.assertRaises(ValueError):
                prepare_output(Path(__file__).resolve().parents[1], p)
            (p / "release.sha256").write_bytes(b"")
            with self.assertRaises(ValueError):
                assemble(p)
            self.assertEqual(note.read_bytes(), b"preserve")
