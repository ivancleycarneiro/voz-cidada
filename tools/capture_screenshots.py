"""Capture desktop, mobile, simultaneous split-view, and dark-mode screenshots of VozCidadã."""

from __future__ import annotations

import functools
import http.server
import socket
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright

PROJECT_ROOT = Path(__file__).resolve().parent.parent
DIST_DIR = PROJECT_ROOT / "dist"
OUTPUT_DIR = PROJECT_ROOT / "outputs"


def find_free_port() -> int:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        sock.bind(("127.0.0.1", 0))
        return int(sock.getsockname()[1])


def start_server(port: int) -> http.server.ThreadingHTTPServer:
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(DIST_DIR))

    class QuietHandler(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *args, **kwargs):
            super().__init__(*args, directory=str(DIST_DIR), **kwargs)

        def log_message(self, format: str, *args) -> None:  # noqa: A002
            pass

    del handler
    server = http.server.ThreadingHTTPServer(("127.0.0.1", port), QuietHandler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    return server


def main() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    if not (DIST_DIR / "index.html").exists():
        raise FileNotFoundError(f"dist/index.html not found at {DIST_DIR}. Run npm run build first.")

    port = find_free_port()
    server = start_server(port)
    url = f"http://127.0.0.1:{port}/"
    console_errors: list[str] = []
    page_errors: list[str] = []

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()

            # Desktop context (1440x900)
            ctx_desktop = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1.5)
            page = ctx_desktop.new_page()
            page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
            page.on("pageerror", lambda err: page_errors.append(str(err)))
            page.goto(url, wait_until="networkidle")
            page.wait_for_timeout(600)

            # Force light mode consistently for initial shots
            page.evaluate("() => { document.documentElement.classList.remove('dark'); }")
            page.wait_for_timeout(200)
            page.screenshot(path=str(OUTPUT_DIR / "01_web_dashboard.png"), full_page=True)

            # Simultaneous Web + Mobile mode
            page.get_by_role("button", name="Web + Mobile").click()
            page.wait_for_timeout(500)
            page.screenshot(path=str(OUTPUT_DIR / "02_web_mobile_simultaneo.png"), full_page=False)

            # Test real-time sync: click vote inside mobile modal? Actually test voting on desktop poll and verify mobile updates!
            page.get_by_role("button", name="Fechar Mobile").click()
            page.wait_for_timeout(300)

            # Results / Charts view
            page.get_by_role("button", name="Resultados").first.click()
            page.wait_for_timeout(800)
            page.screenshot(path=str(OUTPUT_DIR / "04_web_resultados.png"), full_page=True)

            # Dark Mode check on Dashboard
            page.get_by_role("button", name="Início").first.click()
            page.wait_for_timeout(300)
            page.get_by_role("button", name="Ativar modo escuro").click()
            page.wait_for_timeout(400)
            page.screenshot(path=str(OUTPUT_DIR / "05_web_dark_mode.png"), full_page=False)

            ctx_desktop.close()

            # Mobile context (390x844)
            ctx_mobile = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2)
            m_page = ctx_mobile.new_page()
            m_page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
            m_page.on("pageerror", lambda err: page_errors.append(str(err)))
            m_page.goto(url, wait_until="networkidle")
            m_page.wait_for_timeout(600)
            m_page.evaluate("() => { document.documentElement.classList.remove('dark'); }")
            m_page.wait_for_timeout(200)
            m_page.screenshot(path=str(OUTPUT_DIR / "03_mobile_app.png"), full_page=False)

            # Open voting modal on mobile
            m_page.get_by_role("button", name="Votar na pauta em destaque").click()
            m_page.wait_for_timeout(400)
            m_page.screenshot(path=str(OUTPUT_DIR / "06_mobile_votacao.png"), full_page=False)

            ctx_mobile.close()
            browser.close()
    finally:
        server.shutdown()

    print(f"Screenshots saved in: {OUTPUT_DIR}")
    print(f"Console errors: {len(console_errors)}")
    for err in console_errors:
        print("  CONSOLE:", err)
    print(f"Page errors: {len(page_errors)}")
    for err in page_errors:
        print("  PAGE:", err)


if __name__ == "__main__":
    main()
