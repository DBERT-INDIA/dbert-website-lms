"""
Phase 6 Responsive Viewport Matrix (320..1920 CSS px), Console Error & A11y Checks
Covers: QA-010, P6-003..P6-009
"""
import pytest
from playwright.sync_api import sync_playwright

from app import app as flask_app
from tests.test_challenger_m3_2 import setup_browser_routes

VIEWPORTS = [320, 360, 375, 390, 414, 768, 1024, 1280, 1440, 1920]


@pytest.mark.parametrize("path", ["/", "/program", "/terms", "/privacy"])
def test_responsive_viewport_matrix_no_horizontal_overflow_or_js_errors(path):
    flask_app.config["TESTING"] = True
    with flask_app.test_client() as c:
        res = c.get(path)
        assert res.status_code == 200
        html = res.get_data(as_text=True)

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context()
        page = context.new_page()
        js_errors = []
        page.on("pageerror", lambda err: js_errors.append(str(err)))
        setup_browser_routes(page, html, path)

        for width in VIEWPORTS:
            page.set_viewport_size({"width": width, "height": 800})
            page.goto(f"https://lms.dbert.in{path}")
            page.wait_for_load_state("domcontentloaded")
            metrics = page.evaluate("""() => ({
                scrollWidth: document.documentElement.scrollWidth,
                innerWidth: window.innerWidth,
                h1Count: document.querySelectorAll('h1').length,
                htmlLang: document.documentElement.getAttribute('lang') || ''
            })""")
            assert metrics["htmlLang"].lower().startswith("en"), f"Missing lang attribute on {path}"
            assert metrics["h1Count"] >= 1, f"Missing <h1> heading on {path}"
            assert metrics["scrollWidth"] <= metrics["innerWidth"] + 2, (
                f"Horizontal overflow on {path} at {width}px: scrollWidth={metrics['scrollWidth']} > innerWidth={metrics['innerWidth']}"
            )

        assert js_errors == [], f"Uncaught JS errors on {path}: {js_errors}"
        context.close()
        browser.close()
