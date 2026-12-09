import type { Metadata } from "next";
import { site } from "@/content/site";

export const defaultSocialImage = "/brand/digitalroot/compartir.png";

export function productionOrigin() {
  try {
    const url = new URL(process.env.SITE_URL ?? "");
    return url.protocol === "https:" && url.pathname === "/" && !url.search && !url.hash &&
      !url.username && !url.password ? url.origin : undefined;
  } catch {
    return undefined;
  }
}

export function pageMetadata(title: string, description: string, path: string, image = defaultSocialImage): Metadata {
  const origin = productionOrigin();
  const fullTitle = title === site.name ? site.name : `${title} | ${site.name}`;
  const url = origin ? new URL(path, origin) : undefined;
  const imageUrl = origin ? new URL(image, origin) : undefined;
  return {
    title: fullTitle,
    description,
    ...(url ? { alternates: { canonical: url } } : { robots: { index: false, follow: false } }),
    openGraph: {
      title: fullTitle, description, url, siteName: site.name, locale: "es_CO", type: "website",
      ...(imageUrl ? { images: [{ url: imageUrl, alt: fullTitle }] } : {}),
    },
    twitter: {
      card: "summary_large_image", title: fullTitle, description,
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
  };
}

export function serializeStructuredData(data: object) {
  return JSON.stringify(data).replaceAll("<", "\\u003c");
}

export function officialEmail() {
  const email = process.env.DIGITALROOT_CONTACT_EMAIL?.trim();
  return email && /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email) ? email : undefined;
}
