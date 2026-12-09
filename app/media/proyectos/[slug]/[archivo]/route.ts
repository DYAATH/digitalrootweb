import { imageFilePattern, slugPattern } from "@/content/schema.mjs";
import { getPublishedImage } from "@/lib/catalog";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string; archivo: string }> }) {
  const { slug, archivo } = await params;
  if (!slugPattern.test(slug) || !imageFilePattern.test(archivo)) return new Response(null, { status: 404 });
  try {
    const image = await getPublishedImage(slug, archivo);
    if (!image) return new Response(null, { status: 404 });
    return new Response(image.bytes, {
      headers: {
        "Content-Type": image.mime,
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "public, max-age=300, s-maxage=300",
        "X-Robots-Tag": "noindex",
      },
    });
  } catch {
    return new Response(null, { status: 503, headers: { "Retry-After": "60", "Cache-Control": "no-store" } });
  }
}
