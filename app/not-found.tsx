import { Action, Footer, RootLine } from "@/components/site-layout";

export const metadata = { title: "Página no encontrada | DigitalRoot", robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <>
      <main id="contenido" tabIndex={-1} className="frame missing-page">
        <div>
          <p className="error-code">404</p>
          <h1>Página no encontrada</h1>
          <p>La dirección puede haber cambiado. Encuentra los proyectos de DigitalRoot o regresa al inicio.</p>
          <div className="action-group"><Action href="/" primary>Volver a Inicio</Action><Action href="/proyectos">Ver proyectos</Action></div>
        </div>
        <RootLine variant="branch" />
      </main>
      <Footer projects={[]} />
    </>
  );
}
