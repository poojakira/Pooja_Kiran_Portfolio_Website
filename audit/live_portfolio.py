"""Browser acceptance for the real public site, not a local preview."""
import hashlib
import json
import subprocess
import os
import time
from pathlib import Path
from urllib.parse import urljoin

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://poojakira.github.io/Pooja_Kiran_Portfolio_Website/"
OUT = ROOT / "audit/live-evidence"
OUT.mkdir(parents=True, exist_ok=True)
report = {"url": BASE, "viewports": [], "downloads": [], "findings": []}
roles = json.loads((ROOT / "resume/public-resumes.json").read_text())
posters = json.loads((ROOT / "docs/poster_sources.json").read_text())["sources"]

def require(value, message):
    if not value:
        report["findings"].append(message)
        print("FAIL:", message)

with sync_playwright() as pw:
    request = pw.request.new_context(extra_http_headers={"Cache-Control": "no-cache"})
    expected = os.environ.get("EXPECTED_SOURCE_COMMIT")
    if expected:
        for attempt in range(30):
            version = request.get(urljoin(BASE, "build-provenance.json") + "?commit=" + expected, timeout=15000)
            try:
                matches = version.ok and version.json().get("source_commit") == expected
            except ValueError:
                matches = False
            if matches:
                break
            time.sleep(10)
        else:
            raise SystemExit("Live deployment does not match the expected commit")
    browser = pw.chromium.launch()
    for width, height in [(1440, 900), (1024, 768), (768, 1024), (390, 844), (320, 568)]:
        context = browser.new_context(viewport={"width": width, "height": height},
                                      device_scale_factor=1, reduced_motion="reduce",
                                      is_mobile=width<500, has_touch=width<500)
        page = context.new_page()
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        response = page.goto(BASE, wait_until="networkidle", timeout=60000)
        require(response is not None and response.ok, f"{width}: homepage HTTP failed")
        page.locator("h1").wait_for()
        heading = page.locator("h1").inner_text()
        require("Technical Program Manager" in heading, f"{width}: stale headline")
        require(page.get_by_role("heading", level=1).count()==1, f"{width}: duplicate H1")
        require(page.locator(".hero-proof-strip").get_by_text(">92%", exact=True).count()==1, f"{width}: delivery outcome missing")
        require(page.locator(".hero-proof-strip").get_by_text("12+", exact=True).count()==1, f"{width}: delivery scope missing")
        require("All four release assessments remain partial" in page.locator("#work .work-proof").inner_text(), f"{width}: release boundary missing")
        require("3 squads" not in page.locator("main").inner_text().lower(), f"{width}: obsolete squad claim")
        require(page.locator(".hero-proof-strip").count()==1, f"{width}: duplicate metric strip")
        require(page.locator(".leadership-highlights-grid").count()==0, f"{width}: duplicate leadership grid")
        if width <= 920:
            menu = page.locator(".mobile-navigation summary")
            require(menu.is_visible(), f"{width}: mobile menu missing")
            menu.focus()
            menu.press("Enter")
            require(page.get_by_role("navigation", name="Mobile navigation").is_visible(), f"{width}: menu did not open")
            page.keyboard.press("Escape")
            require(not page.locator(".mobile-navigation").get_attribute("open"), f"{width}: Escape failed")
            menu.click()
            page.get_by_role("navigation", name="Mobile navigation").get_by_role("link", name="Experience", exact=True).click()
            require(page.evaluate("location.hash")=="#experience", f"{width}: mobile nav link failed")
            require(page.locator(".mobile-navigation").get_attribute("open") is None, f"{width}: menu did not close")
        else:
            require(page.get_by_role("navigation", name="Primary navigation").is_visible(),
                    f"{width}: desktop navigation missing")
        require(page.locator("main").get_by_text("Private Company (Confidential Employer)", exact=False).count()>0,
                f"{width}: Private Company (Confidential Employer) missing")
        require(page.locator(".role-option-action").count()==len(roles), f"{width}: resume count")
        anchors = page.locator('a[href^="#"]').evaluate_all(
            "(links) => links.map(a => a.getAttribute('href')).filter(h=>h.length>1)"
        )
        for target in set(anchors):
            require(page.locator(target).count()==1, f"{width}: missing or duplicate {target}")
        primary_resume = page.get_by_role("link", name="View TPM resume", exact=True)
        require(primary_resume.is_visible() and
                urljoin(BASE, primary_resume.get_attribute("href") or "") == urljoin(BASE, "Pooja_Kiran_TPM_Resume.pdf"),
                f"{width}: direct TPM resume link failed")
        page.get_by_role("link", name="Delivery case study", exact=True).click()
        require(page.evaluate("location.hash")=="#delivery", f"{width}: delivery case navigation failed")
        page.get_by_role("link", name="Resumes by role", exact=True).click()
        page.locator("#explore").scroll_into_view_if_needed()
        require(page.locator("#explore").is_visible(), f"{width}: resume navigation failed")
        page.screenshot(path=str(OUT/f"resumes-{width}.png"), animations="disabled")
        for section in ["#work","#experience","#research","#contact"]:
            locator=page.locator(section)
            require(locator.count()==1, f"{width}: section missing {section}")
            if locator.count()==1:
                locator.scroll_into_view_if_needed()
        require(page.locator(".leadership-project .poster-object").count()==0, f"{width}: legacy poster still visible")
        require(page.locator(".leadership-project:visible").count()==2, f"{width}: featured project count")
        require(page.locator(".role-option-action:visible").count()==1, f"{width}: primary resume priority")
        page.locator(".additional-projects > summary").click()
        disclosures = page.locator(".project-details summary")
        for disclosure in disclosures.all():
            disclosure.click()
            require(disclosure.evaluate("(e) => e.parentElement.open"), f"{width}: project details failed to expand")
        explorers = page.locator(".architecture-explorer")
        require(explorers.count()==4, f"{width}: architecture explorer count")
        for explorer in explorers.all():
            nodes = explorer.locator(".architecture-nodes button")
            require(nodes.count()==6, f"{width}: incorrect architecture stage count")
            initial = explorer.locator(".architecture-detail h5").inner_text()
            nodes.nth(2).focus()
            nodes.nth(2).press("Enter")
            require(nodes.nth(2).get_attribute("aria-pressed")=="true", f"{width}: stage selection failed")
            require(explorer.locator(".architecture-detail h5").inner_text()!=initial, f"{width}: stage details did not change")
            explorer.get_by_role("button", name="Next stage").click()
            require(nodes.nth(3).get_attribute("aria-pressed")=="true", f"{width}: next stage failed")
            explorer.get_by_role("button", name="Previous").click()
            require(nodes.nth(2).get_attribute("aria-pressed")=="true", f"{width}: previous stage failed")
            nodes.last.click()
            require(explorer.get_by_role("button", name="Next stage").is_disabled(), f"{width}: end state failed")
            nodes.first.click()
            require(explorer.get_by_role("button", name="Previous").is_disabled(), f"{width}: initial state failed")
        page.locator(".architecture-explorer").first.screenshot(path=str(OUT/f"architecture-{width}.png"), animations="disabled")
        for disclosure in disclosures.all():
            disclosure.click()
            require(not disclosure.evaluate("(e) => e.parentElement.open"), f"{width}: project details failed to collapse")
        page.locator(".additional-projects > summary").click()
        page.locator(".resume-alternatives > summary").click()
        require(page.locator(".resume-alternatives .role-option-action:visible").count()==3, f"{width}: alternate resumes inaccessible")
        page.locator(".resume-alternatives > summary").click()
        page.locator("main img").evaluate_all("(imgs) => imgs.forEach(i => i.loading = 'eager')")
        page.wait_for_function("Array.from(document.querySelectorAll('main img')).every(i=>i.complete && i.naturalWidth>0)")
        page.evaluate("window.scrollTo(0,0)")
        page.screenshot(path=str(OUT/f"full-{width}.png"), full_page=True, animations="disabled")
        page.screenshot(path=str(OUT/f"hero-{width}.png"), animations="disabled")
        dimensions = page.evaluate("({width:innerWidth,scroll:document.documentElement.scrollWidth})")
        require(dimensions["scroll"] <= dimensions["width"]+2, f"{width}: horizontal overflow {dimensions}")
        images=page.locator("main img").evaluate_all("(imgs) => imgs.map(i => ({src:i.src,loaded:i.complete&&i.naturalWidth>0,alt:i.alt}))")
        for image in images:
            require(image["loaded"] and image["alt"], f"{width}: image load/alt {image['src']}")
        require(not errors, f"{width}: JS errors: {errors}")
        report["viewports"].append({"width":width,"height":height,"headline":heading,
                                    "dimensions":dimensions,"images":images,"page_errors":errors})
        context.close()
    for role in roles:
        name=role["filename"]
        response=pw.request.new_context().get(urljoin(BASE,name),timeout=30000)
        data=response.body()
        require(response.ok and data.startswith(b"%PDF-"),f"PDF HTTP/type {name}")
        require(data==(ROOT/"public"/name).read_bytes(),f"Live PDF stale {name}")
        (OUT/name).write_bytes(data)
        subprocess.run(["pdftoppm","-r","110","-png",str(OUT/name),str(OUT/name[:-4])],check=True)
        report["downloads"].append({"file":name,"status":response.status,"sha256":hashlib.sha256(data).hexdigest()})
    for retired in ["Pooja_Kiran_Security_Engineer_Resume.pdf", "Pooja_Kiran_Software_Engineer_Resume.pdf"]:
        response = request.get(urljoin(BASE, retired) + "?retired=20261201", timeout=30000)
        require(not response.ok, f"Retired PDF still served: {retired}")
    for poster in posters:
        name=poster["file"]
        response=pw.request.new_context().get(urljoin(BASE,name),timeout=30000)
        data=response.body()
        require(response.ok and data==(ROOT/"public"/name).read_bytes(),f"Live poster differs {name}")
        report["downloads"].append({"file":name,"status":response.status,"sha256":hashlib.sha256(data).hexdigest()})
    browser.close()

(OUT/"report.json").write_text(json.dumps(report,indent=2))
print(json.dumps(report,indent=2))
if report["findings"]:
    raise SystemExit("Browser acceptance findings: "+str(len(report["findings"])))
print("Live browser and exact asset checks passed; screenshots are supplied for visual review.")
