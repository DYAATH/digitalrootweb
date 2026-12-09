import { execFileSync } from "node:child_process";
import { mkdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const origin = new URL(process.argv[2] ?? "http://127.0.0.1:3100");
const directory = "qa-artifacts/lighthouse";
await mkdir(directory, { recursive: true });

function median(values) {
  return values.sort((a, b) => a - b)[Math.floor(values.length / 2)];
}

const summaries = {};
for (const [name, pathname] of [["inicio", "/"], ["catalogo", "/proyectos"], ["conectaya", "/proyectos/conectaya"]]) {
  const reports = [];
  for (let run = 1; run <= 3; run++) {
    const output = join(directory, `${name}-${run}.json`);
    console.log(`Lighthouse móvil · ${name} · ejecución ${run} de 3`);
    execFileSync(process.execPath, [
      "node_modules/lighthouse/cli/index.js", new URL(pathname, origin).href,
      "--quiet", "--only-categories=performance,accessibility,best-practices,seo",
      "--output=json", `--output-path=${output}`, "--chrome-flags=--headless --disable-dev-shm-usage",
    ], { stdio: "inherit" });
    reports.push(JSON.parse(await readFile(output, "utf8")));
  }
  summaries[name] = {
    lighthouse: reports[0].lighthouseVersion,
    categoryScores: Object.fromEntries(Object.keys(reports[0].categories).map((category) =>
      [category, Math.round(median(reports.map((report) => report.categories[category].score)) * 100)])),
    lcpMs: Math.round(median(reports.map(({ audits }) => audits["largest-contentful-paint"].numericValue))),
    cls: median(reports.map(({ audits }) => audits["cumulative-layout-shift"].numericValue)),
    tbtMs: Math.round(median(reports.map(({ audits }) => audits["total-blocking-time"].numericValue))),
  };
}
console.log(JSON.stringify(summaries, null, 2));
