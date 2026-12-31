"""Browser acceptance for a source-pinned static preview or deployed public site."""
import hashlib
import json
import subprocess
import os
import time
from pathlib import Path
from urllib.parse import urljoin

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
BASE = os.environ.get("PORTFOLIO_BASE_URL", "https://poojakira.github.io/Pooja_Kiran_Portfolio_Website/")
OUT = Path(os.environ.get("PORTFOLIO_EVIDENCE", ROOT / "audit/live-evidence"))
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
    engine = os.environ.get("PORTFOLIO_BROWSER", "chromium")
    browser = {"chromium": pw.chromium, "firefox": pw.firefox, "webkit": pw.webkit}[engine].launch()
    report["browser"] = engine
    report["version"] = browser.version
    for width, height in [(1920, 1080), (1440, 900), (1280, 800), (1024, 768), (768, 1024), (390, 844), (375, 667), (320, 568)]:
        context = browser.new_context(viewport={"width": width, "height": height},
                                      device_scale_factor=1, reduced_motion="reduce",
                                      is_mobile=width<500 and engine!="firefox", has_touch=width<500)
        page = context.new_page()
        errors = []
        page.on("pageerror", lambda error: print("Page error:", error.name))
        page.on("requestfailed", lambda r: print("Failed resource:", r.resource_type, r.failure))
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
        page.on("requestfailed", lambda r: errors.append(r.url + " failed"))
        response = page.goto(BASE, wait_until="networkidle", timeout=60000)
        require(response is not None and response.ok, f"{width}: homepage HTTP failed")
        page.locator("h1").wait_for()
        heading = page.locator("h1").inner_text()
        require(heading.strip()=="Security Product Management", f"{width}: stale headline")
        require(page.locator(".hero-role-line").inner_text().strip()=="AI Security, Identity & Access Management (IAM) · Architecture & Product Decisions", f"{width}: stale role line")
        require(page.title()=="Pooja Kiran | Security Product Management | AI Security, Identity & Access Management (IAM) | Architecture & Product Decisions", f"{width}: title drift")
        require(page.get_by_role("heading", level=1).count()==1, f"{width}: duplicate H1")
        levels = page.locator("main h1, main h2, main h3, main h4").evaluate_all("(hs) => hs.filter(h => h.offsetParent !== null).map(h => Number(h.tagName[1]))")
        require(all(b - a <= 1 for a, b in zip(levels, levels[1:])), f"{width}: skipped heading level {levels}")
        require(page.locator(".capabilities h3").count()==3, f"{width}: capability groups missing")
        require(page.locator('#research a[href="https://www.iosrjournals.org/iosr-jce/papers/Vol25-issue4/Ser-1/A2504010108.pdf"]').is_visible(), f"{width}: publisher PDF missing")
        outcomes = page.locator("#outcomes .outcomes-grid > li")
        require(outcomes.count()==6, f"{width}: outcome count")
        require(page.locator("#outcomes .evidence-tag").get_by_text("Partner-verified", exact=True).count()==1, f"{width}: verified outcome label")
        require(page.locator("#outcomes .evidence-tag").get_by_text("Candidate-reported", exact=True).count()==5, f"{width}: reported outcome labels")
        require(page.locator("#outcomes").get_by_text("tests passed", exact=False).count()==0, f"{width}: test count shown as outcome")
        require(page.locator("#outcomes").get_by_text("Not a budget, spending, funding or savings", exact=False).is_visible(), f"{width}: cost boundary missing")
        studies = page.locator("#case-studies .case-study")
        require(studies.count()==5, f"{width}: case study count")
        for sid in ["partner", "delivery", "gateway", "discovery", "governance"]:
            card = page.locator(f"#case-{sid}")
            require(card.count()==1 and card.locator(".delivery-case-note").is_visible(), f"{width}: case {sid} evidence status")
            link = page.locator(f'.decision-map a[href="#case-{sid}"]')
            require(link.count()==1 and link.is_visible(), f"{width}: missing decision link {sid}")
            disclosure = card.locator(".case-study-details > summary")
            disclosure.focus()
            disclosure.press("Enter")
            require(card.locator(".case-study-sections").is_visible(), f"{width}: case {sid} did not open by keyboard")
            require(card.locator(".case-study-sections dt").get_by_text("Limitations", exact=True).count()==1, f"{width}: case {sid} limitations missing")
            disclosure.press("Enter")
        require(page.locator("#case-partner").get_by_text("External collaboration verification available upon request.", exact=True).count()==1, f"{width}: verification statement")
        require(page.locator("main").get_by_text("@cerberushq", exact=False).count()==0, f"{width}: partner contact exposed")
        require(page.locator(".experience-row").count()==6, f"{width}: experience selection drift")
        require(page.locator("#experience").get_by_text("Honeywell Aerospace × Arizona State University", exact=True).count()==1, f"{width}: externship missing")
        require(page.locator("#experience").get_by_text("AI Security & Governance (Contributor)", exact=True).count()==1, f"{width}: EPS designation")
        require(page.locator("#education").get_by_text("Master of Science in Information Technology", exact=True).count()==1, f"{width}: degree title")
        require(page.locator("main").get_by_text("(Security)", exact=False).count()==0, f"{width}: unsupported degree wording")
        require(page.locator("#education").get_by_text("GPA:", exact=False).count()==0, f"{width}: grade visible")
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
            expect(page).to_have_url(urljoin(BASE, "#experience"))
            require(page.locator(".mobile-navigation").get_attribute("open") is None, f"{width}: menu did not close")
        else:
            require(page.get_by_role("navigation", name="Primary navigation").is_visible(),
                    f"{width}: desktop navigation missing")
            nav_links = page.get_by_role("navigation", name="Primary navigation").get_by_role("link")
            require([nav_links.nth(i).inner_text() for i in range(nav_links.count()) if nav_links.nth(i).is_visible()]
                    == ["Case Studies", "Security Products", "Experience", "Research", "Resume", "Contact"],
                    f"{width}: primary navigation items")
        require(page.locator("main").get_by_text("Private Company (Confidential Employer)", exact=False).count()>0,
                f"{width}: Private Company (Confidential Employer) missing")
        brand = page.locator(".brand")
        byline = brand.locator("small")
        expected_name = "POOJA KIRAN" + (" " + byline.inner_text() if byline.is_visible() else "")
        expect(brand).to_have_accessible_name(expected_name)
        expect(page.locator(".role-option-action")).to_have_accessible_name("View Resume PDF, " + page.locator(".role-option h3").inner_text() + " (opens in a new tab)")
        require(page.locator(".role-option-action").count()==len(roles), f"{width}: resume count")
        require(page.locator(".role-option-action:visible").count()==1, f"{width}: primary resume not isolated")
        require(page.locator("#work .leadership-project:visible").count()==4, f"{width}: featured project selection drift")
        require(page.locator(".architecture-explorer:visible").count()==0, f"{width}: technical detail should start collapsed")
        anchors = page.locator('a[href^="#"]').evaluate_all(
            "(links) => links.map(a => a.getAttribute('href')).filter(h=>h.length>1)"
        )
        for target in set(anchors):
            require(page.locator(target).count()==1, f"{width}: missing or duplicate {target}")
        primary_resume = page.get_by_role("link", name="View primary resume", exact=True)
        require(primary_resume.is_visible() and
                urljoin(BASE, primary_resume.get_attribute("href") or "") == urljoin(BASE, roles[0]["filename"]),
                f"{width}: primary resume link failed")
        page.locator(".hero-role-links").get_by_role("link", name="Partner co-development", exact=True).click()
        expect(page).to_have_url(urljoin(BASE, "#case-partner"))
        page.locator("#resume").scroll_into_view_if_needed()
        require(page.locator("#resume").is_visible(), f"{width}: resume navigation failed")
        page.screenshot(path=str(OUT/f"resumes-{width}.png"), animations="disabled")
        for section in ["#outcomes","#case-studies","#work","#experience","#research","#resume","#contact"]:
            locator=page.locator(section)
            require(locator.count()==1, f"{width}: section missing {section}")
            if locator.count()==1:
                locator.scroll_into_view_if_needed()
        require(page.locator(".leadership-project .poster-object").count()==0, f"{width}: legacy poster still visible")
        page.locator("#additional-projects > summary").click()
        for disclosure in page.locator(".project-details > summary").all():
            disclosure.click()
        explorers = page.locator(".architecture-explorer")
        require(explorers.count()==4, f"{width}: architecture explorer count")
        for explorer in explorers.all():
            nodes = explorer.locator(".architecture-nodes button")
            require(nodes.count()==6, f"{width}: incorrect architecture stage count")
            initial = explorer.locator(".architecture-detail h5").inner_text()
            nodes.nth(2).scroll_into_view_if_needed()
            nodes.nth(2).focus()
            expect(nodes.nth(2)).to_be_focused()
            nodes.nth(2).press("Enter")
            expect(nodes.nth(2)).to_have_attribute("aria-pressed", "true")
            require(explorer.locator(".architecture-detail h5").inner_text()!=initial, f"{width}: stage details did not change")
            explorer.get_by_role("button", name="Next stage").click()
            expect(nodes.nth(3)).to_have_attribute("aria-pressed", "true")
            explorer.get_by_role("button", name="Previous").click()
            expect(nodes.nth(2)).to_have_attribute("aria-pressed", "true")
            nodes.last.click()
            require(explorer.get_by_role("button", name="Next stage").is_disabled(), f"{width}: end state failed")
            nodes.first.click()
            require(explorer.get_by_role("button", name="Previous").is_disabled(), f"{width}: initial state failed")
        page.locator(".architecture-explorer").first.screenshot(path=str(OUT/f"architecture-{width}.png"), animations="disabled")
        for disclosure in page.locator(".project-details summary").all():
            require(disclosure.evaluate("(e) => e.parentElement.open"), f"{width}: project details failed to expand")
            disclosure.click()
            require(not disclosure.evaluate("(e) => e.parentElement.open"), f"{width}: project details failed to close")
        page.locator("#additional-projects > summary").click()
        page.locator("main img").evaluate_all("(imgs) => imgs.forEach(i => i.loading = 'eager')")
        for image in page.locator("main img").all():
            expect(image).to_have_js_property("complete", True)
            require(image.evaluate("(i) => i.naturalWidth > 0"), f"{width}: image decode failed")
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
    for retired in ["Pooja_Kiran_TPM_Resume.pdf", "Pooja_Kiran_Security_Engineer_Resume.pdf", "Pooja_Kiran_Software_Engineer_Resume.pdf"]:
        response = request.get(urljoin(BASE, retired) + "?retired=20261201", timeout=30000)
        require(response.status in (404,410), f"Retired PDF still served: {retired}")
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
print("Browser and exact asset checks passed; screenshots are supplied for visual review.")
