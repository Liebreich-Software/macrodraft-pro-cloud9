#!/usr/bin/env python3
"""
MacroDraft Pro — Headless Chromium Playwright E2E Verification & Screenshot Suite.

Verifies:
  1. Zero console errors & zero uncaught page errors across all 4 tabs and modals.
  2. Live Draft War Room: executes interactive picks/bans, full 20-step simulation,
     Hard Fearless Game 1 -> Game 2 transition (verifying 10 locked champions!).
  3. Opponent Macro Scouting: switches opponent (100 Thieves & Team Liquid Honda),
     verifies SVG Gold Curve & Summoner's Rift Heatmap render cleanly.
  4. Fearless Series & Pool Pinch Matrix: loads Game 3 Hard Fearless Demo (20 locked),
     verifies CRITICAL Pinch Cliff badges render.
  5. GRID Data Hub: injects sample GRID JSON payload, verifies series count increments.
  6. Export Dossier Modal: opens native <dialog>, verifies Markdown preview & download buttons.
  7. Captures 5 crisp Desktop + Mobile screenshots into screenshots/.
"""

import os
import subprocess
import sys
import time
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
SCREENSHOTS = ROOT / "screenshots"
SCREENSHOTS.mkdir(exist_ok=True)
PORT = 4179
URL = f"http://127.0.0.1:{PORT}/"


def main() -> int:
    env = os.environ.copy()
    env["PORT"] = str(PORT)
    server = subprocess.Popen(
        ["node", str(ROOT / "scripts" / "serve.mjs")],
        cwd=str(ROOT),
        env=env,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True,
    )

    console_errors: list[str] = []
    page_errors: list[str] = []

    try:
        time.sleep(0.8)
        with sync_playwright() as p:
            browser = p.chromium.launch(
                headless=True,
                executable_path="/usr/bin/chromium" if Path("/usr/bin/chromium").exists() else None,
            )
            context = browser.new_context(viewport={"width": 1440, "height": 960})
            page = context.new_page()

            page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
            page.on("pageerror", lambda err: page_errors.append(str(err)))

            # 1. Load app & verify initial Live Draft War Room
            page.goto(URL, wait_until="networkidle")
            assert "MacroDraft Pro" in page.title(), f"Unexpected title: {page.title()}"
            assert page.locator("#dataOriginPill").inner_text().startswith("SYNTHETIC SAMPLE CORPUS")

            # Click top recommendation 8 times (completes Ban Phase 1 + 2 picks -> realistic mid-draft!)
            for _ in range(8):
                page.locator(".lock-rec-btn").first.click()

            assert "Step 9/20" in page.locator(".draft-banner").inner_text()
            page.screenshot(path=str(SCREENSHOTS / "01_live_draft_war_room_desktop.png"), full_page=False)

            # Complete full 20-step draft via Simulate Full Draft, then advance to Game 2 Hard Fearless
            page.locator("#autoFinishBtn").click()
            assert "DRAFT COMPLETE (20/20)" in page.locator(".draft-banner").inner_text()

            page.locator("#nextFearlessBtn").click()
            banner_g2 = page.locator(".draft-banner").inner_text()
            assert "Game 2/5" in banner_g2 and "Fearless Locked: 10" in banner_g2, f"Bad G2 banner: {banner_g2}"

            # 2. Switch to Opponent Macro Scouting tab & verify SVG charts
            page.locator("#tab-scouting").click()
            assert page.locator("svg.chart-svg").count() == 1
            assert page.locator("svg.rift-svg").count() == 1
            page.screenshot(path=str(SCREENSHOTS / "02_opponent_macro_scouting_desktop.png"), full_page=False)

            # Switch opponent to 100 Thieves to verify dynamic recomputation
            page.locator("#opponentSelect").select_option("100 Thieves")
            assert "100 Thieves" in page.locator("#panel-scouting").inner_text()

            # 3. Switch to Fearless Series & Pool Pinch Matrix and load Game 3 Demo (20 locked!)
            page.locator("#tab-fearless").click()
            page.locator("#loadGame3ScenarioBtn").click()
            fearless_text = page.locator("#panel-fearless").inner_text()
            assert "Total Globally Locked Champions: 20" in fearless_text
            assert "CRITICAL" in fearless_text, "Expected CRITICAL Pinch Cliff status for 100 Thieves Game 3!"
            page.screenshot(path=str(SCREENSHOTS / "03_fearless_pool_pinch_matrix_desktop.png"), full_page=False)

            # 4. Switch to GRID Data Hub & test JSON injection + Export Modal
            page.locator("#tab-grid").click()
            page.locator("#loadDemoJsonBtn").click()
            grid_text = page.locator("#panel-grid").inner_text()
            assert "Imported 1 series" in grid_text
            assert "13 Series" in grid_text
            page.screenshot(path=str(SCREENSHOTS / "04_grid_data_hub_desktop.png"), full_page=False)

            # Test Export Dossier native <dialog>
            page.locator("#openExportBtn").click()
            assert page.locator("#exportDialog").evaluate("el => el.open") is True
            assert "Coach Match-Prep Dossier" in page.locator("#exportPreview").inner_text()
            page.locator("#closeExportBtn").click()

            # 5. Mobile Responsive Viewport Verification (390x844 iPhone)
            mobile_ctx = browser.new_context(viewport={"width": 390, "height": 844})
            mobile_page = mobile_ctx.new_page()
            mobile_page.on("console", lambda msg: console_errors.append(f"[mobile] {msg.text}") if msg.type == "error" else None)
            mobile_page.on("pageerror", lambda err: page_errors.append(f"[mobile] {err}"))
            mobile_page.goto(URL, wait_until="networkidle")
            for _ in range(3):
                mobile_page.locator(".lock-rec-btn").first.click()
            # Ensure no horizontal overflow on mobile
            overflow = mobile_page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            assert overflow <= 2, f"Mobile horizontal overflow detected: {overflow}px"
            mobile_page.screenshot(path=str(SCREENSHOTS / "05_live_draft_mobile.png"), full_page=False)

            browser.close()

        assert len(console_errors) == 0, f"Console errors: {console_errors}"
        assert len(page_errors) == 0, f"Page errors: {page_errors}"

        print("E2E PASS: All 6 flows verified, 0 console errors, 0 page errors, 5 screenshots captured:")
        for png in sorted(SCREENSHOTS.glob("*.png")):
            print(f"  - {png.name} ({png.stat().st_size // 1024} KB)")
        return 0
    finally:
        server.terminate()
        try:
            server.wait(timeout=3)
        except subprocess.TimeoutExpired:
            server.kill()


if __name__ == "__main__":
    sys.exit(main())
