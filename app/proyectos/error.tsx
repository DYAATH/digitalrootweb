"use client";

import Link from "next/link";

export default function ProjectError({ retry }: { retry: () => void }) {
  return (
    <main id="contenido" tabIndex={-1} className="frame missing-page">
      <div>
        <h1>Contenido temporalmente no disponible</h1>
        <p>Intenta de nuevo para consultar el catálogo de DigitalRoot.</p>
        <div className="action-group">
          <button className="action action-primary" type="button" onClick={retry}>Reintentar</button>
          <Link className="action action-secondary" href="/" prefetch={false}>Volver a Inicio</Link>
        </div>
      </div>
    </main>
  );
}
