import { Collaboration, Footer, Intro, RootLine } from "@/components/site-layout";
import { principles, site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Sobre DigitalRoot y su origen en el Cauca", "Conoce el origen de DigitalRoot en Cacahual, su misión, visión, principios y fundador.", "/nosotros", "/brand/digitalroot/compartir-nosotros.png");

export default function AboutPage() {
  return (
    <>
      <main id="contenido" tabIndex={-1}>
        <Intro title="Nosotros"><p>DigitalRoot desarrolla tecnología y promueve el conocimiento digital desde Cacahual, López de Micay.</p></Intro>
        <section className="frame story-panel">
          <div>
            <h2>Desde Cacahual</h2>
            <p>DigitalRoot nace de la experiencia de aprender y construir software en una vereda del Cauca. Hoy reúne una aplicación comunitaria, una iniciativa educativa y un proyecto experimental de productividad.</p>
            <p>El lugar donde surgen estas ideas influye en las preguntas que hacemos y en las soluciones que elegimos construir.</p>
          </div>
          <div className="story-art"><span>López de Micay,<br />Cauca.</span><RootLine variant="rail" /></div>
        </section>
        <section className="frame about-pair">
          <div><h2>Misión</h2><p>{site.mission}</p></div>
          <div><h2>Visión</h2><p>{site.vision}</p></div>
        </section>
        <section className="detail-band">
          <div className="frame about-principles">
            <h2>Nuestra filosofía</h2>
            <div>{principles.map(({ title, description }) => <div key={title}><h3>{title}.</h3><p>{description}</p></div>)}</div>
          </div>
        </section>
        <section id="fundador" className="frame founder">
          <h2>Fundador</h2>
          <div><h3>{site.founder}</h3><p>Desarrollador de software e impulsor de DigitalRoot. Creó ConectaYa para facilitar la comunicación local, impulsa la formación en De 0 a Code y desarrolla NotiTrack como una exploración de productividad en Android.</p></div>
        </section>
        <Collaboration />
      </main>
      <Footer projects={[]} />
    </>
  );
}
