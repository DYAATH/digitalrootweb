import { connection } from "next/server";
import { ProjectList } from "@/components/projects";
import { Footer, Intro, RootLine, TextLink } from "@/components/site-layout";
import { getProjects } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Proyectos tecnológicos", "Explora los productos, iniciativas educativas y proyectos experimentales de DigitalRoot.", "/proyectos", "/brand/digitalroot/compartir-proyectos.png");

export default async function ProjectsPage() {
  await connection();
  const projects = await getProjects();
  const experimental = projects.filter(({ category }) => category === "experimental" || category === "investigacion");
  return (
    <>
      <main id="contenido" className="catalog-page" tabIndex={-1}>
        <RootLine className="catalog-thread" variant="rail" />
        <Intro title="Ecosistema de proyectos">
          <p>Software, educación e investigación aplicada desde Cacahual, López de Micay.</p>
        </Intro>
        <section className="frame project-catalog" aria-label="Catálogo">
          <ProjectList projects={projects} heading="h2" />
        </section>
        {experimental.length > 0 && (
          <section className="frame innovation" id="innovacion">
            <div>
              <h2>Innovación y experimentación</h2>
              <p>Exploramos problemas concretos mediante prototipos para entender qué vale la pena construir y cómo hacerlo.</p>
              {experimental.map(({ name, slug }) => <TextLink key={slug} href={`/proyectos/${slug}`}>Explorar {name}</TextLink>)}
            </div>
            <RootLine variant="rail" />
          </section>
        )}
      </main>
      <Footer projects={projects} />
    </>
  );
}
