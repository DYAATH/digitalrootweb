import type { Metadata } from "next";
import { connection } from "next/server";
import { CapabilityDiagrams } from "@/components/capability-diagrams";
import { ProjectList } from "@/components/projects";
import { RootField, TerritoryContours } from "@/components/root-field";
import { Action, Collaboration, Footer, RootLine, TextLink } from "@/components/site-layout";
import { principles, site } from "@/content/site";
import { getProjects, type Project } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("Software e innovación tecnológica desde el Cauca", site.description, "/");

export default async function HomePage() {
  await connection();
  let projects: Project[] = [];
  let available = true;
  try {
    projects = await getProjects();
  } catch {
    available = false;
    console.error("No se pudo cargar el catálogo de Inicio.");
  }
  const featured = projects.filter(({ featured }) => featured);

  return (
    <>
      <main id="contenido" className="landing" tabIndex={-1}>
        <section className="hero">
          <div className="hero-wash" aria-hidden="true" />
          <div className="frame hero-inner">
            <div className="hero-copy">
              <h1><span>Desde nuestras</span>{" "}<span>raíces, construimos</span>{" "}<span>el futuro.</span></h1>
              <p>Desarrollamos tecnología, impulsamos el conocimiento y construimos soluciones para transformar nuestro entorno.</p>
              <div className="action-group">
                <Action href="/proyectos" primary>Explorar proyectos</Action>
                <Action href="/nosotros">Conoce DigitalRoot</Action>
              </div>
            </div>
            <RootField />
          </div>
        </section>
        <section className="purpose">
          <div className="frame purpose-inner">
            <RootLine className="purpose-thread" variant="rail" />
            <h2 data-title-reveal>Nuestro propósito</h2>
            <p>Aprendemos para construir. Construimos para transformar nuestro entorno.</p>
            <p>Desde Cacahual, creamos software y compartimos conocimiento para resolver problemas reales. Las ideas se convierten en proyectos útiles para las personas que los necesitan.</p>
          </div>
        </section>
        <section id="ecosistema" className="frame ecosystem">
          <div className="ecosystem-heading">
            <div>
              <h2 data-title-reveal>Ecosistema de proyectos</h2>
              <p>Comunicación comunitaria, educación y experimentación. Tres formas de convertir el conocimiento en herramientas.</p>
            </div>
            <RootLine className="ecosystem-art" variant="rail" />
          </div>
          {available ? <ProjectList projects={featured} /> : <p className="muted">El catálogo no está disponible en este momento.</p>}
          <div className="section-action"><TextLink href="/proyectos">Ver todos los proyectos</TextLink></div>
        </section>
        <section className="capabilities">
          <div className="frame capability-inner">
            <div>
              <h2 data-title-reveal>Lo que construimos</h2>
              <TextLink href="/servicios">Explorar capacidades</TextLink>
            </div>
            <CapabilityDiagrams />
          </div>
        </section>
        <section className="frame principles" aria-labelledby="filosofia">
          <h2 className="sr-only" id="filosofia">Nuestra filosofía</h2>
          {principles.map(({ title, description }) => <div key={title}><h3>{title}.</h3><p>{description}</p></div>)}
        </section>
        <section className="frame roots-section">
          <TerritoryContours />
          <h2>Nuestras raíces</h2>
          <p className="place" data-title-reveal>Cacahual,<br />López de Micay, Cauca.</p>
          <div className="roots-copy">
            <p>DigitalRoot nació en una vereda del Pacífico colombiano. Desde aquí desarrollamos software y compartimos lo que aprendemos con nuestra comunidad.</p>
            <div>
              <h3>{site.founder}</h3>
              <p>Fundador de DigitalRoot, creador de ConectaYa, impulsor de De 0 a Code y desarrollador de NotiTrack.</p>
              <TextLink href="/nosotros#fundador">Conocer al fundador</TextLink>
            </div>
          </div>
        </section>
        <Collaboration />
      </main>
      <Footer projects={projects} />
    </>
  );
}
