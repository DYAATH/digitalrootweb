import { Collaboration, Footer, Intro } from "@/components/site-layout";
import { services } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Desarrollo de aplicaciones y soluciones digitales", "Capacidades de DigitalRoot en software móvil, web, soluciones digitales, educación e innovación.", "/servicios", "/brand/digitalroot/compartir-servicios.png");

export default function ServicesPage() {
  return (
    <>
      <main id="contenido" tabIndex={-1}>
        <Intro title="Lo que construimos"><p>Desarrollamos software y compartimos conocimiento para resolver problemas concretos.</p></Intro>
        <section className="frame" aria-label="Capacidades de DigitalRoot">
          <dl className="service-list">{services.map(({ title, description }) => <div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}</dl>
        </section>
        <Collaboration />
      </main>
      <Footer projects={[]} />
    </>
  );
}
