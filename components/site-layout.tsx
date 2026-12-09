import Link from "next/link";
import type { ReactNode } from "react";
import { navigation, site } from "@/content/site";
import { officialEmail } from "@/lib/seo";
import { Arrow, Mark } from "./mark";

export function Action({ href, children, primary = false, external = false }: {
  href: string;
  children: ReactNode;
  primary?: boolean;
  external?: boolean;
}) {
  const className = "action " + (primary ? "action-primary" : "action-secondary");
  const content = <>{children}<Arrow diagonal={external} /></>;
  return href.startsWith("/")
    ? <Link prefetch={false} className={className} href={href}>{content}</Link>
    : <a className={className} href={href}>{content}</a>;
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} prefetch={false} className="text-link">{children}<Arrow /></Link>;
}

export function RootLine({ className, variant }: { className?: string; variant: "rail" | "branch" }) {
  if (variant === "rail") {
    return (
      <svg className={className} viewBox="0 0 1000 85" fill="none" aria-hidden="true">
        <path d="M0 65h140l44-44h260l34 34h206l54-54h262M480 55l-27 27H349" stroke="currentColor" vectorEffect="non-scaling-stroke" />
        <circle cx="184" cy="21" r="4" fill="currentColor" /><circle cx="738" cy="1" r="4" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg className={className} viewBox="0 0 580 330" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d="M-20 212h236l100-100h284M216 212l59 59h169l65 65M402 112l74-74h125" stroke="currentColor" vectorEffect="non-scaling-stroke" />
      <circle cx="216" cy="212" r="4.5" fill="currentColor" /><circle cx="402" cy="112" r="4.5" fill="currentColor" />
    </svg>
  );
}

export function Collaboration() {
  return (
    <section className="frame collaboration">
      <h2>Las grandes ideas crecen cuando construimos juntos.</h2>
      <Action href="/contacto">Hablemos</Action>
    </section>
  );
}

export function Footer({ projects }: { projects: { slug: string; name: string }[] }) {
  const email = officialEmail();
  const currentYear = new Intl.DateTimeFormat("es-CO", { year: "numeric", timeZone: "America/Bogota" }).format(new Date());
  return (
    <footer className="site-footer">
      <div className="frame footer-grid">
        <div className="footer-brand">
          <Link className="wordmark" href="/" prefetch={false}><Mark /> DigitalRoot</Link>
          <p>Organización tecnológica<br />desde el Cauca, Colombia.</p>
        </div>
        <nav aria-label="Pie de página">
          <h2>Navegación</h2>
          {navigation.map(({ href, label }) => <Link key={href} href={href} prefetch={false}>{label}</Link>)}
        </nav>
        <nav aria-label="Proyectos en el pie de página">
          <h2>Proyectos</h2>
          {projects.map(({ slug, name }) => <Link key={slug} href={`/proyectos/${slug}`} prefetch={false}>{name}</Link>)}
          {projects.length === 0 && <Link href="/proyectos" prefetch={false}>Ver catálogo</Link>}
        </nav>
        <div className="footer-contact">
          <h2>Contacto</h2>
          <Link href="/contacto" prefetch={false}>Colaboraciones</Link>
          {email && <a href={`mailto:${email}`}>{email}</a>}
          <p>{site.location}</p>
        </div>
      </div>
      <div className="frame footer-bottom"><small>© <time data-current-year>{currentYear}</time> DigitalRoot</small></div>
    </footer>
  );
}

export function Intro({ title, children }: { title: string; children: ReactNode }) {
  return <header className="frame page-intro"><h1>{title}</h1><div>{children}</div></header>;
}
