import "server-only";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { cache } from "react";
import { z } from "zod";
import { parseCatalog, projectImages, projectSchema } from "@/content/schema.mjs";

export type Project = z.infer<typeof projectSchema>;
export type Picture = NonNullable<Project["logo"]>;

const contentDirectory = join(process.cwd(), "content", "projects");
const githubReference = z.object({ object: z.object({ sha: z.string().regex(/^[0-9a-f]{40}$/) }) });
const githubEntries = z.array(z.object({ name: z.string(), type: z.string() }));
const repoPattern = /^[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+$/;
const maxImageBytes = 3 * 1024 * 1024;
const supportedImages = {
  webp: "image/webp",
  avif: "image/avif",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
};

interface GitHubSource {
  repo: string;
  branch: string;
  token: string;
  revalidate: number;
}

function githubSource(): GitHubSource | null {
  const repo = process.env.GITHUB_CONTENT_REPO?.trim();
  const token = process.env.GITHUB_CONTENT_TOKEN?.trim();
  const branch = process.env.GITHUB_CONTENT_BRANCH?.trim() || "publicacion";
  const interval = Number(process.env.GITHUB_CONTENT_REVALIDATE_SECONDS);
  if (!repo && !token) return null;
  if (!repo || !repoPattern.test(repo) || !token) throw new Error("Configuración de catálogo incompleta.");
  return { repo, token, branch, revalidate: Number.isInteger(interval) && interval > 0 ? interval : 300 };
}

async function githubFetch(source: GitHubSource, path: string, revalidate: number | false, raw = false) {
  const response = await fetch(`https://api.github.com/repos/${source.repo}/${path}`, {
    headers: {
      Accept: raw ? "application/vnd.github.raw+json" : "application/vnd.github+json",
      Authorization: `Bearer ${source.token}`,
      "X-GitHub-Api-Version": "2022-11-28",
    },
    next: { revalidate },
    signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) throw new Error(`El proveedor de contenido respondió HTTP ${response.status}.`);
  return response;
}

async function localCatalog() {
  const files = (await readdir(contentDirectory)).filter((file) => file.endsWith(".json")).sort();
  const entries = await Promise.all(files.map(async (filename) => ({
    filename,
    value: JSON.parse(await readFile(join(contentDirectory, filename), "utf8")) as unknown,
  })));
  return parseCatalog(entries);
}

async function githubCatalog(source: GitHubSource) {
  const branch = source.branch.split("/").map(encodeURIComponent).join("/");
  const reference = await githubFetch(source, `git/ref/heads/${branch}`, source.revalidate);
  const revision = githubReference.parse(await reference.json()).object.sha;
  const directory = await githubFetch(source, `contents/projects?ref=${revision}`, false);
  const files = githubEntries.parse(await directory.json()).filter(({ name, type }) => type === "file" && name.endsWith(".json"));
  const entries = [];
  for (let offset = 0; offset < files.length; offset += 8) {
    const batch = await Promise.all(files.slice(offset, offset + 8).map(async ({ name: filename }) => {
      const response = await githubFetch(source, `contents/projects/${encodeURIComponent(filename)}?ref=${revision}`, false, true);
      return { filename, value: (await response.json()) as unknown };
    }));
    entries.push(...batch);
  }
  return { revision, projects: parseCatalog(entries).filter(({ visibility }) => visibility === "public") };
}

const readCatalog = cache(async () => {
  const source = githubSource();
  if (source) return githubCatalog(source);
  return { revision: null, projects: (await localCatalog()).filter(({ visibility }) => visibility === "public") };
});

export async function getProjects(): Promise<Project[]> {
  return (await readCatalog()).projects;
}

export const getProject = cache(async (slug: string) => (await getProjects()).find((project) => project.slug === slug));

function matchesImage(bytes: Uint8Array, extension: keyof typeof supportedImages) {
  const buffer = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (extension === "webp") return buffer.toString("ascii", 0, 4) === "RIFF" && buffer.toString("ascii", 8, 12) === "WEBP";
  if (extension === "avif") return buffer.toString("ascii", 4, 8) === "ftyp" && /^(avif|avis)$/.test(buffer.toString("ascii", 8, 12));
  if (extension === "png") return buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  return buffer[0] === 255 && buffer[1] === 216 && buffer[2] === 255;
}

async function readImage(response: Response) {
  if (!response.body || Number(response.headers.get("content-length")) > maxImageBytes) {
    await response.body?.cancel();
    throw new Error("Imagen de publicación inválida.");
  }
  const reader = response.body.getReader();
  const chunks = [];
  let length = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > maxImageBytes) {
        await reader.cancel();
        throw new Error("Imagen de publicación mayor de 3 MB.");
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return bytes;
}

export async function getPublishedImage(slug: string, filename: string) {
  const source = githubSource();
  if (!source) return null;
  const { revision, projects } = await readCatalog();
  const project = projects.find((entry) => entry.slug === slug);
  if (!project || !revision || !projectImages(project).includes(`/media/proyectos/${slug}/${filename}`)) return null;
  const extension = filename.split(".").at(-1)?.toLowerCase() as keyof typeof supportedImages;
  const mime = supportedImages[extension];
  if (!mime) return null;
  const response = await githubFetch(source, `contents/media/${encodeURIComponent(slug)}/${encodeURIComponent(filename)}?ref=${revision}`, 0, true);
  const bytes = await readImage(response);
  if (!matchesImage(bytes, extension)) throw new Error("Imagen de publicación inválida.");
  return { bytes, mime };
}
