import type { MetadataRoute } from "next";
import { productionOrigin } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const origin = productionOrigin();
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(origin ? { sitemap: `${origin}/sitemap.xml` } : {}),
  };
}
