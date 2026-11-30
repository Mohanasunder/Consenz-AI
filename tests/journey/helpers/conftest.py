# Journey test shared fixtures (Playwright Python)
# Framework: Playwright Python 1.58.0
# Base URL: env var APP_BASE_URL (default http://localhost:8000/dev)
# Auth: env var TEST_USER_EMAIL + OTP flow (automated OTP not yet wired — see helpers/README.md)
import os
import pytest
from playwright.sync_api import sync_playwright

BASE_URL = os.environ.get("APP_BASE_URL", "http://localhost:8000/dev")


@pytest.fixture(scope="session")
def browser_context():
    """Session-scoped Playwright browser context. Shares one browser across all journey tests."""
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(base_url=BASE_URL)
        yield context
        browser.close()


@pytest.fixture
def page(browser_context):
    """Function-scoped page. Opens a fresh page for each test, closes it after."""
    page = browser_context.new_page()
    yield page
    page.close()
