import { test, expect } from "@playwright/test";
import { mkdir } from "node:fs/promises";

const sizes = [
  { name: "escritorio", width: 1440, height: 1000 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "movil", width: 390, height: 844 },
];

for (const { name, width, height } of sizes) {
  for (const mode of ["light", "dark"] as const) {
    test(`capturas ${name} en ${mode}`, async ({ page }) => {
      await mkdir("qa-artifacts/capturas", { recursive: true });
      await page.setViewportSize({ width, height });
      await page.emulateMedia({ colorScheme: mode, reducedMotion: "reduce" });
      const paths = [
        ["inicio", "/"], ["catalogo", "/proyectos"], ["conectaya", "/proyectos/conectaya"],
        ["de-0-a-code", "/proyectos/de-0-a-code"], ["notitrack", "/proyectos/notitrack"],
        ["nosotros", "/nosotros"], ["servicios", "/servicios"], ["contacto", "/contacto"], ["404", "/404"],
      ];
      for (const [label, route] of paths) {
        await page.goto(route);
        await page.evaluate(async () => {
          for (const image of document.images) image.loading = "eager";
          await document.fonts.ready;
          await Promise.all(Array.from(document.images, (image) => image.decode()));
        });
        expect(await page.evaluate(() => document.documentElement.scrollWidth), route).toBe(width);
        await page.screenshot({ path: `qa-artifacts/capturas/${label}-${name}-${mode}.png`, fullPage: true, animations: "disabled" });
        if (label === "inicio") await page.screenshot({ path: `qa-artifacts/capturas/hero-${name}-${mode}.png` });
        if (name === "movil") {
          await page.setViewportSize({ width: 320, height });
          expect(await page.evaluate(() => document.documentElement.scrollWidth), route).toBe(320);
          await page.setViewportSize({ width, height });
        }
      }
    });
  }
}

test("fotogramas de desplazamiento y luz interactiva", async ({ page }) => {
  const directory = "qa-artifacts/movimiento";
  await mkdir(directory, { recursive: true });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "no-preference" });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const trace = page.locator("[data-root-trace]").first();
  await expect.poll(() => trace.evaluate((node) => parseFloat((node as SVGElement).style.strokeDashoffset))).toBeGreaterThan(.7);
  await page.waitForTimeout(680);
  await page.screenshot({ path: directory + "/01-raiz.png" });
  await page.evaluate(() => window.scrollTo(0, 390));
  await page.waitForTimeout(140);
  await page.screenshot({ path: directory + "/02-raiz-en-transicion.png" });
  await page.waitForTimeout(550);
  await page.screenshot({ path: directory + "/03-raiz-extendida.png" });

  await page.goto("/proyectos");
  const card = page.locator("[data-spotlight]").first();
  await card.scrollIntoViewIfNeeded();
  await page.waitForTimeout(720);
  const bounds = await card.boundingBox();
  if (!bounds) throw new Error("La tarjeta destacada no está visible.");
  await page.screenshot({ path: directory + "/04-tarjeta-reposo.png" });
  await card.hover({ position: { x: bounds.width * .28, y: bounds.height * .35 } });
  await page.waitForTimeout(360);
  await page.screenshot({ path: directory + "/05-luz-en-texto.png" });
  await card.hover({ position: { x: bounds.width * .78, y: bounds.height * .4 } });
  await page.waitForTimeout(360);
  await page.screenshot({ path: directory + "/06-luz-en-producto.png" });
  await page.mouse.move(1, 3);
  await page.waitForTimeout(360);
  await page.screenshot({ path: directory + "/07-luz-apagada.png" });
});
