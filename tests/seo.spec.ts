import { test, expect } from "@playwright/test";

const origin = process.env.SEO_TEST_ORIGIN;
const routes = ["/", "/nosotros", "/servicios", "/contacto", "/proyectos", "/proyectos/conectaya", "/proyectos/de-0-a-code", "/proyectos/notitrack"];

test("SEO de producción en HTML inicial, sitemap, robots y recursos sociales", async ({ request, page }) => {
  test.skip(!origin, "Requiere un build y servidor con SITE_URL configurado.");
  const titles = new Set();
  const descriptions = new Set();
  const images = new Set();
  const linked = new Set<string>();
  for (const path of routes) {
    const response = await request.get(path, { headers: { "User-Agent": "Googlebot" } });
    expect(response.status()).toBe(200);
    const html = await response.text();
    if (path === "/" && process.env.GOOGLE_SITE_VERIFICATION) {
      const head = html.match(/<head(?:\s[^>]*)?>([\s\S]*?)<\/head>/i)?.[1];
      const tags = [...(head ?? "").matchAll(/<meta name="google-site-verification" content="([^"]+)"\s*\/?\s*>/g)];
      expect(tags.map((tag) => tag[1])).toEqual([process.env.GOOGLE_SITE_VERIFICATION.trim()]);
    }
    expect(html).toMatch(/<main\b/);
    expect(html).toMatch(/<h1\b/);
    expect(html).not.toMatch(/name="robots"[^>]*noindex/);
    const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
    expect(canonical && new URL(canonical).href, path).toBe(new URL(path, origin!).href);
    expect(html).toMatch(/name="twitter:card" content="summary_large_image"/);
    const socialUrl = html.match(/property="og:image" content="([^"]+)"/)?.[1];
    expect(socialUrl).toBeTruthy();
    const image = await request.get(new URL(socialUrl!).pathname);
    expect(image.status()).toBe(200);
    expect(image.headers()["content-type"]).toMatch(/^image\//);
    images.add(socialUrl);
    titles.add(html.match(/<title>([^<]+)<\/title>/)?.[1]);
    descriptions.add(html.match(/name="description" content="([^"]+)"/)?.[1]);
    const internal = await page.evaluate((source) => Array.from(
      new DOMParser().parseFromString(source, "text/html").querySelectorAll('a[href^="/"]:not([href^="//"])'),
      (item) => item.getAttribute("href")!,
    ), html);
    internal.forEach((path) => linked.add(new URL(path, origin!).pathname));
    for (const match of html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)) {
      expect(JSON.parse(match[1])["@context"]).toBe("https://schema.org");
    }
    if (path.endsWith("/conectaya")) expect(html).toContain('"@type":"MobileApplication"');
  }
  expect(titles.size).toBe(routes.length);
  expect(descriptions.size).toBe(routes.length);
  expect(images.size).toBe(routes.length);
  expect([...linked].sort()).toEqual([...routes].sort());
  const missing = await request.get("/proyectos/inexistente");
  expect(missing.status()).toBe(404);
  expect(await missing.text()).not.toContain('rel="canonical"');
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain(`Sitemap: ${origin}/sitemap.xml`);
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  const locs = await page.evaluate((source) => {
    const doc = new DOMParser().parseFromString(source, "application/xml");
    if (doc.querySelector("parsererror")) throw new Error("Sitemap XML inválido.");
    return Array.from(doc.querySelectorAll("loc"), (loc) => loc.textContent);
  }, xml);
  expect(locs.sort()).toEqual(routes.map((path) => new URL(path, origin!).href).sort());
});
