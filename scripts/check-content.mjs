import { lstat, readdir, readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { parseCatalog, projectImages } from "../content/schema.mjs";

const root = resolve(process.argv[2] ?? "content");
const directory = join(root, "projects");
try {
  const files = (await readdir(directory, { withFileTypes: true })).filter((file) => file.name.endsWith(".json"));
  const entries = await Promise.all(files.map(async ({ name: filename }) => ({
    filename,
    value: JSON.parse(await readFile(join(directory, filename), "utf8")),
  })));
  const projects = parseCatalog(entries);
  for (const project of projects) {
    for (const src of projectImages(project)) {
      const file = src.startsWith("/projects/")
        ? join(process.cwd(), "public", src)
        : join(root, "media", src.slice("/media/proyectos/".length));
      const info = await lstat(file);
      if (!info.isFile() || info.size > 3 * 1024 * 1024) throw new Error("Recurso inválido o mayor de 3 MB: " + file);
    }
  }
  console.log(`Catálogo válido: ${projects.length} proyectos.`);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
