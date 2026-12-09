import Link from "next/link";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import { LearningPath, ProjectArtwork, ProjectLinks, ResponsivePicture, projectAccent } from "@/components/projects";
import { Footer, TextLink } from "@/components/site-layout";
import { getProject, getProjects } from "@/lib/catalog";
import { pageMetadata, productionOrigin, serializeStructuredData } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();
  return pageMetadata(project.seo.title, project.seo.description, `/proyectos/${project.slug}`, project.seo.image);
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();
  const projects = await getProjects();
  const origin = productionOrigin();
  const support = project.links.filter(({ kind }) => kind === "support");
  const download = project.links.find(({ kind }) => kind === "download");
  const pageUrl = origin && `${origin}/proyectos/${slug}`;
  const structuredData = origin && {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: origin },
          { "@type": "ListItem", position: 2, name: "Proyectos", item: origin + "/proyectos" },
          { "@type": "ListItem", position: 3, name: project.name, item: pageUrl },
        ],
      },
      ...(slug === "conectaya" && download ? [{
        "@type": "MobileApplication", name: project.name, description: project.summary,
        operatingSystem: "Android", applicationCategory: "SocialNetworkingApplication", url: pageUrl, downloadUrl: download.url,
        ...(project.seo.image ? { image: new URL(project.seo.image, origin).href } : {}),
        ...(project.links.find(({ kind }) => kind === "website") ? { sameAs: project.links.filter(({ kind }) => kind === "website").map(({ url }) => url) } : {}),
      }] : []),
    ],
  };

  return (
    <>
      <main id="contenido" className={`project-detail palette-${project.theme}`} style={projectAccent(project)} tabIndex={-1}>
        <header className={`frame detail-hero detail-hero-${project.theme}`}>
          <div className="detail-hero-copy">
            <nav className="breadcrumbs" aria-label="Ruta de navegación"><Link href="/proyectos" prefetch={false}>Proyectos</Link><span aria-hidden="true">/</span><span aria-current="page">{project.name}</span></nav>
            <h1>{project.name}</h1>
            <p className="detail-summary">{project.summary}</p>
            <p className="detail-discipline">{project.discipline}</p>
            <p className="project-status"><span aria-hidden="true" />{project.status}</p>
            <ProjectLinks links={project.links} />
            {project.platformNote && <p className="platform-note">{project.platformNote}</p>}
          </div>
          <ViewTransition name={`product-${project.slug}`} share="product-cut" enter="product-enter" default="none">
            <ProjectArtwork project={project} eager />
          </ViewTransition>
        </header>
        <section className="frame detail-editorial" aria-label="Descripción y alcance">
          <div>
            <h2>Qué busca resolver</h2>
            <p>{project.problem}</p>
            {project.learningPath.length === 0 && <p>{project.description}</p>}
            <p>{project.purpose}</p>
          </div>
          <div>
            <h2>{project.category === "experimental" ? "Alcance experimental" : project.category === "educacion" ? "Áreas de formación" : "Disponible hoy"}</h2>
            {project.current.length > 0
              ? <ul className="editorial-list">{project.current.map((item) => <li key={item}>{item}</li>)}</ul>
              : <p>{project.description}</p>}
          </div>
          {project.future.length > 0 && <div>
            <h2>En evolución</h2>
            <ul className="editorial-list">{project.future.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>}
        </section>
        {project.learningPath.length > 0 && <section className="detail-band">
          <div className="frame">
            <h2>Ruta de aprendizaje</h2>
            <p>{project.description}</p>
            <LearningPath steps={project.learningPath} />
          </div>
        </section>}
        {project.media.length > 0 && <section className="detail-band">
          <div className="frame gallery-band-inner">
            <div>
              <h2>{project.slug === "conectaya" ? "ConectaYa en Android" : "Galería"}</h2>
              {project.mediaNote && <p>{project.mediaNote}</p>}
            </div>
            <div className="gallery">
              {project.media.map((image) => <figure key={image.src}>
                <ResponsivePicture image={image} sizes="(max-width: 620px) 65vw, 260px" />
                {image.caption && <figcaption>{image.caption}</figcaption>}
              </figure>)}
            </div>
          </div>
        </section>}
        {project.technology.length > 0 && <section className="frame project-tech">
          <h2>Tecnologías</h2>
          <ul>{project.technology.map((technology) => <li key={technology}>{technology}</li>)}</ul>
        </section>}
        {project.videos.length > 0 && <section className="frame project-tech">
          <h2>Videos oficiales</h2>
          <ul>{project.videos.map(({ url, label }) => <li key={url}><a href={url}>{label}</a></li>)}</ul>
        </section>}
        <div className="frame detail-back">
          <TextLink href="/proyectos">Ver todos los proyectos</TextLink>
          {support.map(({ url, label }) => <a className="text-link" key={url} href={url}>{label}</a>)}
        </div>
        {structuredData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeStructuredData(structuredData) }} />}
      </main>
      <Footer projects={projects} />
    </>
  );
}
