import Image from "next/image";
import Link from "next/link";
import { ViewTransition, type CSSProperties } from "react";
import type { Picture, Project } from "@/lib/catalog";
import { Arrow } from "./mark";
import { TextLink } from "./site-layout";

export function ResponsivePicture({ image, eager = false, decorative = false, className, sizes = "100vw" }: {
  image: Picture; eager?: boolean; decorative?: boolean; className?: string; sizes?: string;
}) {
  return (
    <picture className={className}>
      {image.compact && <source srcSet={`${image.compact} ${image.compactWidth}w, ${image.src} ${image.width}w`} sizes={sizes} />}
      <Image src={image.src} unoptimized alt={decorative ? "" : image.alt} width={image.width} height={image.height} loading={eager ? "eager" : "lazy"} />
    </picture>
  );
}

export function LearningPath({ steps }: { steps: string[] }) {
  return <ol className="learning-path">{steps.map((step) => <li key={step}>{step}</li>)}</ol>;
}

export function projectAccent(project: Project) {
  return project.color ? { "--project-color": project.color } as CSSProperties : undefined;
}

function ProductContours() {
  return (
    <svg className="product-contours" viewBox="0 0 620 460" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g stroke="currentColor" strokeWidth=".8">
        {[0, 1, 2, 3, 4, 5].map((ring) => <ellipse key={ring} cx="360" cy="296" rx={95 + ring * 37} ry={62 + ring * 27} transform="rotate(-23 360 296)" opacity={.58 - ring * .055} />)}
      </g>
    </svg>
  );
}

function LearningDiagram() {
  return <svg className="learning-diagram" viewBox="0 0 560 225" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth=".75" opacity=".26"><path d="M0 181C134 89 169 219 317 146S480 70 560 104M0 208c139-88 176 33 306-32S481 97 560 125M0 223c133-56 174 33 300-21s178-71 260-51" /></g>
    <path className="learning-route" d="M36 155C136 136 198 143 273 112S437 60 526 33" strokeWidth="1.5" pathLength="1" />
    <g className="learning-nodes" strokeWidth="1.8">
      <circle cx="36" cy="155" r="5.2" /><circle cx="157" cy="137" r="5.2" /><circle cx="273" cy="112" r="5.2" />
      <circle cx="401" cy="67" r="5.2" /><circle cx="526" cy="33" r="5.2" />
    </g>
  </svg>;
}

export function ProjectArtwork({ project, eager = false, showLogo = true }: { project: Project; eager?: boolean; showLogo?: boolean }) {
  const hasScreens = project.theme === "blue" && project.media.length > 0;
  const signal = project.category === "experimental" && !hasScreens;
  return (
    <div className={`project-art project-art-${project.theme}`}>
      <div className="product-visual" data-product-visual>
        <div className="product-depth">
          {project.theme === "education" ? <LearningDiagram /> : <ProductContours />}
          {signal && <div className="signal-stack" aria-hidden="true">
            <span className="signal-plane signal-plane-bottom" /><span className="signal-plane signal-plane-middle" />
            <span className="signal-plane signal-plane-top"><i /></span>
          </div>}
          {showLogo && project.logo && <ResponsivePicture className="project-logo" image={project.logo} eager={eager} />}
          {hasScreens && <div className="phone-pair" aria-hidden="true">
            {project.media.slice(0, 2).map((image, index) => <div className={`phone-frame phone-frame-${index === 0 ? "front" : "rear"}`} key={image.src}>
              <ResponsivePicture image={image} decorative eager={eager && index === 0} sizes="(max-width: 620px) 150px, (max-width: 1100px) 200px, 280px" />
            </div>)}
          </div>}
        </div>
      </div>
    </div>
  );
}

export function ProjectList({ projects, heading: Heading = "h3" }: { projects: Project[]; heading?: "h2" | "h3" }) {
  if (!projects.length) return <p className="muted empty-catalog">El catálogo aún no tiene proyectos publicados.</p>;
  return <div className="project-list">
    {projects.map((project) => {
      const path = `/proyectos/${project.slug}`;
      return (
        <article className={`project-row project-row-${project.theme} palette-${project.theme}`} data-spotlight key={project.slug} style={projectAccent(project)}>
          {project.theme === "blue" && project.logo && <ResponsivePicture className="project-card-brand" image={project.logo} />}
          <div className="project-row-copy">
            <p className="project-discipline">{project.discipline}</p>
            <Heading className="project-row-title"><Link prefetch={false} href={path}>{project.name}</Link></Heading>
            <p>{project.summary}</p>
            <p className="project-status"><span aria-hidden="true" />{project.status}</p>
            <TextLink href={path}>Conocer {project.name}</TextLink>
          </div>
          <div className="project-row-media">
            <ViewTransition name={`product-${project.slug}`} share="product-cut" default="none">
              <ProjectArtwork project={project} showLogo={project.theme !== "blue"} />
            </ViewTransition>
            {project.learningPath.length > 0 && <LearningPath steps={project.learningPath} />}
          </div>
        </article>
      );
    })}
  </div>;
}

export function ProjectLinks({ links }: { links: Project["links"] }) {
  const actions = links.filter(({ kind }) => kind !== "support");
  if (actions.length === 0) return null;
  return (
    <div className="action-group">
      {actions.map(({ url, label, kind }) => (
        <a key={url} className={`action ${kind === "download" ? "action-primary" : "action-secondary"}`} href={url}>
          {label}<Arrow diagonal />
        </a>
      ))}
    </div>
  );
}
