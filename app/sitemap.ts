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
  return [
    ...navigation.map(({ href }) => ({ url: new URL(href, origin).href })),
    ...projects.map(({ slug, seo }) => ({
      url: new URL(`/proyectos/${slug}`, origin).href,
      ...(seo.lastModified ? { lastModified: seo.lastModified } : {}),
    })),
  ];
}
