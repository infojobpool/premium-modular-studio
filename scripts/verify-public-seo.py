"""Read-only crawl of a local production build or live website.
Run: python3 scripts/verify-public-seo.py http://127.0.0.1:43217
"""
from urllib.request import urlopen
from urllib.error import HTTPError
from urllib.parse import urlparse, urljoin
from html.parser import HTMLParser
from xml.etree import ElementTree as ET
from concurrent.futures import ThreadPoolExecutor
from collections import defaultdict
import sys
import json

base = (sys.argv[1] if len(sys.argv) > 1 else "https://www.vividin2erio.com").rstrip("/")
origin = "https://www.vividin2erio.com"
with urlopen(base + "/sitemap.xml", timeout=20) as response:
    root = ET.fromstring(response.read())
urls = [x.text for x in root.iter("{http://www.sitemaps.org/schemas/sitemap/0.9}loc")]
assert len(urls) == len(set(urls)) and urls, "Duplicate or empty sitemap."
assert all(url.startswith(origin) for url in urls), "Unexpected sitemap origin."

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.c = []
        self.title = ""
        self.mode = False
        self.h1 = 0
        self.description = ""
        self.schema = []
        self.in_json = False
        self.buf = ""
        self.links = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "title":
            self.mode = True
        elif tag == "h1":
            self.h1 += 1
        elif tag == "link" and a.get("rel") == "canonical":
            self.c.append(a.get("href"))
        elif tag == "meta" and a.get("name") == "description":
            self.description = a.get("content")
        elif tag == "script" and a.get("type") == "application/ld+json":
            self.in_json, self.buf = True, ""
        elif tag == "a" and "href" in a:
            self.links.append(a["href"])
    def handle_endtag(self, tag):
        if tag == "title":
            self.mode = False
        elif tag == "script" and self.in_json:
            self.schema.append(json.loads(self.buf))
            self.in_json = False
    def handle_data(self, data):
        if self.mode:
            self.title += data
        if self.in_json:
            self.buf += data

def inspect(url):
    path = urlparse(url).path or "/"
    with urlopen(base + path, timeout=20) as response:
        assert response.status == 200 and urlparse(response.geturl()).path == path, (path, response.status, response.geturl())
        body = response.read().decode()
        page = Page()
        page.feed(body)
        assert page.c == [url], (path, page.c, url)
        assert page.title and page.description and page.h1 == 1, (path, page.title, page.h1)
        assert "vividin2wrio.com" not in body, path
        if "/services/" in path or "/blog/" in path:
            types = {item.get("@type") for item in page.schema}
            assert "BreadcrumbList" in types, (path, types)
            if "/blog/" in path:
                assert "BlogPosting" in types, (path, types)
        return path, page

with ThreadPoolExecutor(max_workers=4) as pool:
    results = list(pool.map(inspect, urls))
titles, descriptions = defaultdict(list), defaultdict(list)
old_links = []
for path, page in results:
    titles[page.title].append(path)
    descriptions[page.description].append(path)
    for href in page.links:
        link = urlparse(urljoin(origin + path, href))
        if link.netloc == urlparse(origin).netloc and link.path.endswith(("/visit", "/process")):
            old_links.append((path, link.path))
assert not [(v, k) for k, v in titles.items() if len(v) > 1], "Duplicate titles."
assert not [(v, k) for k, v in descriptions.items() if len(v) > 1], "Duplicate descriptions."
assert not old_links, old_links
try:
    with urlopen(base + "/sitemap_index.xml", timeout=20) as response:
        assert response.geturl().endswith("/sitemap.xml"), "Old sitemap URL not redirected."
except HTTPError as error:
    # Python versions without automatic 308 handling expose this as an HTTPError.
    assert error.code == 308 and error.headers.get("Location", "").endswith("/sitemap.xml"), (error.code, error.headers.get("Location"))
print(f"PASS: {len(urls)} unique HTTP 200 URLs; correct canonicals, unique titles and descriptions, one H1 each, parseable blog/service structured data, direct internal links and legacy sitemap redirect.")
