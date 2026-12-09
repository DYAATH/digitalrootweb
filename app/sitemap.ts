import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { navigation } from "@/content/site";
import { getProjects } from "@/lib/catalog";
import { productionOrigin } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const origin = productionOrigin();
  if (!origin) return [];
  const projects = await getProjects();
  return [...navigation.map(({ href }) => href), ...projects.map(({ slug }) => `/proyectos/${slug}`)]
    .map((path) => ({ url: new URL(path, origin).href }));
}
