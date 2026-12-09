import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { resolve } from "node:path";
import { setTimeout } from "node:timers/promises";
import { chromium } from "@playwright/test";

const seed = JSON.parse(await readFile("content/projects/conectaya.json", "utf8"));
const fixture = {
  ...seed, id: "proyecto-prueba", slug: "proyecto-prueba", name: "Proyecto de verificación",
  logo: { ...seed.logo, src: "/media/proyectos/proyecto-prueba/logo-v1.webp" },
  media: [], links: [], seo: { ...seed.seo, title: "Proyecto de verificación", image: "/media/proyectos/proyecto-prueba/logo-v1.webp" },
};
const bytes = await readFile("public/projects/conectaya/logo.webp");
let revision = "a";
let unauthorized = 0;
const github = createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  const commit = url.searchParams.get("ref")?.[0];
  const json = (value, status = 200) => {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(value));
  };
  if (req.headers.authorization !== "Bearer token-de-prueba") {
    unauthorized++;
    return json({}, 401);
  }
  if (url.pathname.endsWith("/git/ref/heads/publicacion")) return json({ object: { sha: revision.repeat(40) } });
  if (url.pathname.endsWith("/contents/projects")) {
    if (commit === "d") return json({}, 503);
    return json([
      { name: "conectaya.json", type: "file" },
      ...(commit !== "a" ? [{ name: "proyecto-prueba.json", type: "file" }] : []),
    ]);
  }
  if (url.pathname.endsWith("/projects/conectaya.json")) return json(seed);
  if (url.pathname.endsWith("/projects/proyecto-prueba.json")) {
    return json({ ...fixture, visibility: commit === "b" ? "public" : "hidden" });
  }
  if (url.pathname.endsWith("/media/proyecto-prueba/logo-v1.webp")) {
    res.writeHead(200, { "Content-Type": "image/webp" });
    return res.end(bytes);
  }
  return json({}, 404);
});

async function listen(server) {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  return server.address().port;
}

async function eventually(action, deadlineMs = 14_000) {
  const deadline = Date.now() + deadlineMs;
  let last;
  do {
    try { return await action(); } catch (error) { last = error; }
    await setTimeout(300);
  } while (Date.now() < deadline);
  throw last;
}

const fakePort = await listen(github);
const reservePort = createServer();
const appPort = await listen(reservePort);
await new Promise((done) => reservePort.close(done));
const app = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", String(appPort)], {
  env: {
    ...process.env,
    NODE_OPTIONS: "--require=" + resolve("tests/github-preload.cjs"),
    DIGITALROOT_FIXTURE_API: `http://127.0.0.1:${fakePort}`,
    GITHUB_CONTENT_REPO: `prueba/contenido-${process.pid}-${Date.now()}`,
    GITHUB_CONTENT_TOKEN: "token-de-prueba",
    GITHUB_CONTENT_BRANCH: "publicacion",
    GITHUB_CONTENT_REVALIDATE_SECONDS: "1",
    SITE_URL: "https://digitalroot.example",
  },
  stdio: ["ignore", "ignore", "pipe"],
});
app.stderr.on("data", (chunk) => process.stderr.write(chunk));

const url = `http://127.0.0.1:${appPort}`;
const target = "/proyectos/proyecto-prueba";
const image = "/media/proyectos/proyecto-prueba/logo-v1.webp";
const get = (path) => fetch(url + path);
const body = async (path) => (await get(path)).text();
try {
  await eventually(async () => assert.equal((await get("/")).status, 200));
  assert.equal((await get(target)).status, 404);
  assert.equal((await get(image)).status, 404);
  revision = "b";
  await eventually(async () => assert.equal((await get(target)).status, 200));
  assert.match(await body("/"), /Proyecto de verificación/);
  assert.match(await body("/proyectos"), /Proyecto de verificación/);
  const html = await body(target);
  assert.match(html, /https:\/\/digitalroot\.example\/proyectos\/proyecto-prueba/);
  assert.doesNotMatch(html, /token-de-prueba/);
  assert.match(await body("/sitemap.xml"), /\/proyectos\/proyecto-prueba/);
  const publishedImage = await get(image);
  assert.equal(publishedImage.headers.get("content-type"), "image/webp");
  assert.deepEqual(Buffer.from(await publishedImage.arrayBuffer()), bytes);
  assert.equal((await get("/media/proyectos/proyecto-prueba/otro.webp")).status, 404);

  revision = "c";
  await eventually(async () => assert.equal((await get(target)).status, 404));
  assert.equal((await get(image)).status, 404);
  assert.doesNotMatch(await body("/sitemap.xml"), /\/proyectos\/proyecto-prueba/);

  revision = "d";
  await eventually(async () => assert.equal((await get("/proyectos")).status, 500));
  assert.match(await body("/"), /El catálogo no está disponible/);
  assert.equal((await get(image)).status, 503);
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROME_PATH });
  try {
    const page = await browser.newPage();
    await page.goto(url + "/proyectos");
    const retry = page.getByRole("button", { name: "Reintentar" });
    await retry.waitFor();
    revision = "b";
    await eventually(async () => assert.match(await body("/"), /Proyecto de verificación/));
    await retry.click();
    await page.getByRole("heading", { name: "Ecosistema de proyectos" }).waitFor();
  } finally {
    await browser.close();
  }
  assert.equal(unauthorized, 0);
  console.log("Publicación y ocultación sin build, sitemap, canónica, recursos autorizados, fallo y reintento verificados.");
} finally {
  app.kill();
  github.close();
}
