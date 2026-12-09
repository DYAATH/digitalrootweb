import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/header";
import { ExperienceMotion } from "@/components/motion";
import { site } from "@/content/site";
import { productionOrigin, serializeStructuredData } from "@/lib/seo";
import "./globals.css";
import "./experience.css";

const geist = localFont({
  src: "../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  variable: "--font-body", display: "swap", weight: "100 900", preload: false, adjustFontFallback: "Arial",
});
const space = localFont({
  src: "../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-display", display: "swap", weight: "300 700", adjustFontFallback: "Arial",
});

const metadataOrigin = productionOrigin();
const googleVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  title: site.name,
  description: site.description,
  ...(metadataOrigin ? {
    metadataBase: new URL(metadataOrigin),
    ...(googleVerification ? { verification: { google: googleVerification } } : {}),
  } : { robots: { index: false, follow: false } }),
};

const themeScript = `(()=>{try{const t=localStorage.getItem("digitalroot-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t;}catch{}document.addEventListener("DOMContentLoaded",()=>{const y=new Intl.DateTimeFormat("es-CO",{year:"numeric",timeZone:"America/Bogota"}).format(new Date());document.querySelectorAll("[data-current-year]").forEach(e=>{e.textContent=y;});});})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const origin = productionOrigin();
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization", name: site.name, description: site.description,
        ...(origin ? { "@id": origin + "/#organizacion", url: origin, logo: origin + "/brand/digitalroot/isotipo-negro.svg" } : {}),
        founder: origin ? { "@id": origin + "/nosotros#fundador" } : { "@type": "Person", name: site.founder },
        address: { "@type": "PostalAddress", addressLocality: "López de Micay", addressRegion: "Cauca", addressCountry: "CO" },
      },
      ...(origin ? [
        { "@type": "Person", "@id": origin + "/nosotros#fundador", name: site.founder, url: origin + "/nosotros#fundador" },
        { "@type": "WebSite", "@id": origin + "/#sitio", name: site.name, url: origin, inLanguage: "es-CO", publisher: { "@id": origin + "/#organizacion" } },
      ] : []),
    ],
  };
  return (
    <html lang="es-CO" className={`${geist.variable} ${space.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <a className="skip-link" href="#contenido">Ir al contenido</a>
        <Header />
        {children}
        <ExperienceMotion />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeStructuredData(data) }} />
      </body>
    </html>
  );
}
