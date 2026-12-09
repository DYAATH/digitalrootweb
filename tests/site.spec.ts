import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("las rutas llegan con un título y un encabezado propios", async ({ page }) => {
  const routes = [
    ["/", "Desde nuestras raíces, construimos el futuro."],
    ["/nosotros", "Nosotros"],
    ["/proyectos", "Ecosistema de proyectos"],
    ["/proyectos/conectaya", "ConectaYa"],
    ["/proyectos/de-0-a-code", "De 0 a Code"],
    ["/proyectos/notitrack", "NotiTrack"],
    ["/servicios", "Lo que construimos"],
    ["/contacto", "Hablemos"],
  ];
  const titles = new Set<string>();
  for (const [url, heading] of routes) {
    const response = await page.goto(url);
    expect(response?.status()).toBe(200);
    await expect(page.locator("main h1")).toHaveText(heading);
    titles.add(await page.title());
    await expect(page.locator("meta[name=description]")).toHaveAttribute("content", /\S/);
  }
  expect(titles.size).toBe(routes.length);
});

test("404 reales para rutas directas no reconocidas", async ({ request }) => {
  for (const path of ["/404", "/ruta-inexistente", "/proyectos/proyecto-inexistente"]) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(404);
    expect(await response.text()).toContain("Página no encontrada");
  }
});

test("los enlaces y estados de los proyectos siguen el catálogo", async ({ page }) => {
  await page.goto("/proyectos");
  await page.getByRole("link", { name: "Conocer ConectaYa" }).click();
  await expect(page).toHaveURL("/proyectos/conectaya");
  await expect(page.getByRole("link", { name: "Descargar para Android" })).toHaveAttribute("href", /id=com\.conectaya\.app$/);
  await expect(page.getByRole("link", { name: "Sitio oficial" })).toHaveAttribute("href", "https://conectaya-online.netlify.app/");
  await expect(page.getByText("Próximamente en iOS")).toBeVisible();
  await expect(page.getByRole("list").filter({ hasText: "Marketplace" })).toBeVisible();
  await expect(page.locator(".detail-editorial > div").filter({ hasText: "Disponible hoy" })).not.toContainText("Marketplace");
  await expect(page.getByRole("img", { name: "Perfil oficial de ConectaYa y sus publicaciones recientes" })).toBeVisible();
  await page.goto("/proyectos/de-0-a-code");
  await expect(page.locator(".learning-path li")).toHaveText(["Computación básica", "Herramientas digitales", "Pensamiento lógico", "Programación", "Creación de proyectos"]);
  await page.goto("/proyectos/notitrack");
  await expect(page.getByText("Experimental en desarrollo")).toBeVisible();
  await expect(page.getByRole("link", { name: "Descargar para Android" })).toHaveCount(0);
});

test("tema de sistema, elección explícita y persistencia", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveCSS("color-scheme", "dark");
  await page.getByLabel("Tema").selectOption("light");
  await expect(page.locator("html")).toHaveCSS("color-scheme", "light");
  await page.reload();
  await expect(page.getByLabel("Tema")).toHaveValue("light");
  await expect(page.locator("html")).toHaveCSS("color-scheme", "light");
  await page.getByLabel("Tema").selectOption("dark");
  await page.getByRole("link", { name: "Nosotros" }).first().click();
  await expect(page.locator("html")).toHaveCSS("color-scheme", "dark");
  await page.getByLabel("Tema").selectOption("system");
  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("html")).toHaveCSS("color-scheme", "light");
});

test("el menú móvil se usa por teclado a 320 px", async ({ page, browserName }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/");
  await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");
  await expect(page.getByRole("link", { name: "Ir al contenido" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  const menu = page.getByText("Menú", { exact: true });
  await menu.focus();
  await page.keyboard.press("Enter");
  const links = page.getByRole("navigation", { name: "Principal móvil" });
  await expect(links.getByRole("link", { name: "Nosotros" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(links).toBeHidden();
  await menu.click();
  await links.getByRole("link", { name: "Proyectos" }).click();
  await expect(page).toHaveURL("/proyectos");
  await expect(menu).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test("contenido inicial y menú sin JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 850 } });
  try {
    const page = await context.newPage();
    await page.goto(baseURL!);
    await expect(page.locator("main h1")).toBeVisible();
    await page.getByText("Menú", { exact: true }).click();
    await page.getByRole("navigation", { name: "Principal móvil" }).getByRole("link", { name: "Proyectos" }).click();
    await expect(page.getByRole("link", { name: "Conocer NotiTrack" })).toBeVisible();
  } finally {
    await context.close();
  }
});

test("modo de movimiento reducido y vista previa sin canónica ficticia", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("main h1")).toBeVisible();
  expect(await page.locator("[data-root-trace]").first().getAttribute("style")).toBeNull();
  await expect(page.locator("meta[name=robots]")).toHaveAttribute("content", /noindex/);
  await expect(page.locator("link[rel=canonical]")).toHaveCount(0);
});

test("la transición del ecosistema responde al desplazamiento real", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const artwork = page.locator(".ecosystem-art");
  const trace = page.locator("[data-root-trace]").first();
  await expect.poll(() => trace.evaluate((node) => parseFloat((node as SVGElement).style.strokeDashoffset))).toBeGreaterThan(.7);
  await page.evaluate(() => scrollTo(0, 410));
  await expect.poll(() => trace.evaluate((node) => parseFloat((node as SVGElement).style.strokeDashoffset))).toBeLessThan(.65);
  await artwork.evaluate((node) => window.scrollBy(0, node.getBoundingClientRect().top - innerHeight * .5));
  await expect.poll(() => artwork.evaluate((node) => getComputedStyle(node).opacity)).toBe("1");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(() => artwork.evaluate((node) => (node as SVGElement).style.opacity)).toBe("");
});

test("el foco de luz sigue al puntero y se apaga fuera de la tarjeta", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference", colorScheme: "dark" });
  await page.goto("/proyectos");
  const card = page.locator("[data-spotlight]").first();
  await card.scrollIntoViewIfNeeded();
  await card.hover({ position: { x: 120, y: 160 } });
  await expect.poll(() => card.evaluate((node) => parseFloat(getComputedStyle(node, "::before").opacity))).toBeGreaterThan(.8);
  const first = await card.evaluate((node) => parseFloat((node as HTMLElement).style.getPropertyValue("--spot-x")));
  await card.hover({ position: { x: 640, y: 160 } });
  await expect.poll(() => card.evaluate((node) => parseFloat((node as HTMLElement).style.getPropertyValue("--spot-x")))).toBeGreaterThan(first + 20);
  await page.mouse.move(1, 3);
  await expect.poll(() => card.evaluate((node) => getComputedStyle(node, "::before").opacity)).toBe("0");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(() => card.evaluate((node) => (node as HTMLElement).style.getPropertyValue("--spot-x"))).toBe("");
});

test("siete anchos, ambos temas, historial y consola", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  const paths = ["/", "/proyectos", "/proyectos/conectaya", "/proyectos/de-0-a-code", "/proyectos/notitrack", "/nosotros", "/servicios", "/contacto"];
  for (const theme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
    for (const path of paths) {
      await page.goto(path);
      for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
        await page.setViewportSize({ width, height: 900 });
        expect(await page.evaluate(() => document.documentElement.scrollWidth), `${path} ${theme} ${width}`).toBe(width);
      }
    }
  }
  await page.goto("/proyectos");
  await page.getByRole("link", { name: "Conocer ConectaYa" }).click();
  await expect(page).toHaveURL("/proyectos/conectaya");
  await page.goBack();
  await expect(page).toHaveURL("/proyectos");
  expect(errors).toEqual([]);
});

test("React activa la transición del producto cuando el navegador la admite", async ({ page }) => {
  await page.addInitScript(() => {
    const start = document.startViewTransition;
    if (typeof start !== "function") return;
    document.startViewTransition = (...args) => {
      document.documentElement.dataset.productTransition = "active";
      return start.apply(document, args);
    };
  });
  await page.goto("/proyectos");
  test.skip(!(await page.evaluate(() => typeof document.startViewTransition === "function")), "El navegador abre el enlace sin transición nativa.");
  await page.getByRole("link", { name: "Conocer ConectaYa" }).click();
  await expect(page).toHaveURL("/proyectos/conectaya");
  await expect(page.locator("html")).toHaveAttribute("data-product-transition", "active");
});

for (const mode of ["light", "dark"] as const) {
  test(`auditoría axe de Inicio y ficha en tema ${mode}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: mode, reducedMotion: "reduce" });
    for (const url of ["/", "/proyectos/conectaya", "/contacto"]) {
      await page.goto(url);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
      expect(results.violations, url).toEqual([]);
    }
  });
}
