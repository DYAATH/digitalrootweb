import { z } from "zod";

export const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const imageFilePattern = /^[a-z0-9][a-z0-9._-]*\.(?:webp|png|avif|jpe?g)$/i;
const assetPath = /^\/(?:projects|media\/proyectos)\/([a-z0-9-]+)\/([a-z0-9][a-z0-9._-]*\.(?:webp|png|avif|jpe?g))$/i;
const text = z.string().trim().min(1);
const https = z.url({ protocol: /^https$/ });
const copy = z.array(text).default([]);

const picture = z.object({
  src: z.string().regex(assetPath),
  compact: z.string().regex(assetPath).optional(),
  compactWidth: z.number().int().positive().optional(),
  alt: text,
  caption: text.optional(),
  width: z.number().int().positive().max(4000),
  height: z.number().int().positive().max(4000),
}).refine(({ compact, compactWidth, width }) =>
  compact ? compactWidth !== undefined && compactWidth < width : compactWidth === undefined,
  { message: "La variante compacta requiere un ancho menor que el original." },
);

export const projectSchema = z.object({
  id: text,
  slug: z.string().regex(slugPattern),
  name: text,
  category: z.enum(["producto", "educacion", "experimental", "terceros", "investigacion"]),
  discipline: text,
  status: text,
  summary: text,
  description: text,
  problem: text,
  purpose: text,
  theme: z.enum(["blue", "education", "neutral"]).default("neutral"),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
  logo: picture.optional(),
  media: z.array(picture).default([]),
  videos: z.array(z.object({ label: text, url: https })).default([]),
  technology: copy,
  current: copy,
  future: copy,
  learningPath: copy,
  links: z.array(z.object({
    label: text,
    url: https,
    kind: z.enum(["download", "website", "support", "other"]),
  })).default([]),
  platformNote: text.optional(),
  mediaNote: text.optional(),
  seo: z.object({ title: text, description: text, image: z.string().regex(assetPath).optional(), lastModified: z.iso.date().optional() }),
  order: z.number().int().nonnegative(),
  featured: z.boolean(),
  visibility: z.enum(["public", "hidden"]),
});

/** @typedef {z.infer<typeof projectSchema>} Project */

/** @param {{ filename: string, value: unknown }[]} entries */
export function parseCatalog(entries) {
  const slugs = new Set();
  const ids = new Set();
  const projects = entries.map(({ filename, value }) => {
    const parsed = projectSchema.safeParse(value);
    if (!parsed.success) throw new Error(filename + ": " + z.prettifyError(parsed.error));
    const project = parsed.data;
    if (filename !== project.slug + ".json") throw new Error("El archivo debe coincidir con el slug: " + filename);
    if (slugs.has(project.slug) || ids.has(project.id)) throw new Error("ID o slug duplicado: " + project.slug);
    for (const source of projectImages(project)) {
      if (assetPath.exec(source)?.[1] !== project.slug) throw new Error("El recurso pertenece a otro proyecto: " + source);
    }
    slugs.add(project.slug);
    ids.add(project.id);
    return project;
  });
  return projects.sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
}

/** @param {Project} project */
export function projectImages(project) {
  const pictures = project.logo ? [project.logo, ...project.media] : project.media;
  return [...new Set([
    ...pictures.flatMap(({ src, compact }) => compact ? [src, compact] : [src]),
    ...(project.seo.image ? [project.seo.image] : []),
  ])];
}
