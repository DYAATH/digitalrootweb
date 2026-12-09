import { Action, Footer, Intro, RootLine, TextLink } from "@/components/site-layout";
import { site } from "@/content/site";
import { officialEmail, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Contacto y colaboraciones", "Conoce las opciones de colaboración con DigitalRoot en software, educación tecnológica e innovación.", "/contacto", "/brand/digitalroot/compartir-contacto.png");

export default function ContactPage() {
  const email = officialEmail();
  return (
    <>
      <main id="contenido" tabIndex={-1}>
        <Intro title="Hablemos"><p>Colaboramos con personas e instituciones interesadas en construir tecnología, impulsar la educación digital o explorar un problema de su comunidad.</p></Intro>
        <section className="frame story-panel contact-panel">
          <div>
            <h2>Colaboración institucional</h2>
            {email ? <><p>Cuéntanos qué quieres construir y en qué contexto nace la idea.</p><Action primary href={`mailto:${email}`}>Escribir a DigitalRoot</Action></>
              : <p>El canal de contacto institucional está pendiente de confirmación.</p>}
            <p>{site.location}.</p>
            <TextLink href="/proyectos/conectaya">Consultar soporte de ConectaYa</TextLink>
          </div>
          <div className="story-art"><RootLine variant="rail" /></div>
        </section>
      </main>
      <Footer projects={[]} />
    </>
  );
}
