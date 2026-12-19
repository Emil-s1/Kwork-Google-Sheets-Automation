from pathlib import Path
import unittest

SOURCE = Path(__file__).resolve().parents[1] / "Code.gs"
TEXT = SOURCE.read_text(encoding="utf-8")

class AppsScriptSourceTests(unittest.TestCase):
    def test_required_functions_exist(self):
        for name in (
            "setupProjectSpreadsheet",
            "fillMainSheet_",
            "fillMaterialsSheet_",
            "fillInfoSheet_",
            "onOpen",
        ):
            with self.subTest(name=name):
                self.assertIn(f"function {name}(", TEXT)

    def test_three_tabs_are_configured(self):
        for name in ("Главная", "Материалы", "Информация"):
            with self.subTest(name=name):
                self.assertIn(f"name: '{name}'", TEXT)

    def test_three_screenshot_slots_exist(self):
        self.assertIn("Скриншот 1", TEXT)
        self.assertIn("Скриншот 2", TEXT)
        self.assertIn("Скриншот 3", TEXT)

    def test_drive_links_are_generated(self):
        self.assertIn("https://drive.google.com/open?id=", TEXT)

if __name__ == "__main__":
    unittest.main()
