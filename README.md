# DigitalRoot

Sitio oficial de DigitalRoot, una organización tecnológica que desarrolla software y comparte conocimiento desde Cacahual, López de Micay, Cauca.

## Desarrollo local

Requiere Node.js 22 y npm. El catálogo incluido permite levantar el sitio sin credenciales.

```sh
npm ci
npm run dev
```

Abre `http://localhost:3000`. Copia `.env.example` como `.env.local` cuando necesites probar tus propios datos o un canal de contacto.

## Validaciones

```sh
npm run content:check
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm test
npm run test:runtime
```

Playwright levanta el build en el puerto 3100 y guarda capturas en `qa-artifacts/capturas`. Para usar Chrome instalado, asigna su ejecutable a `PLAYWRIGHT_CHROME_PATH`. Para usar WebKit, instala ese navegador con Playwright y ejecuta `DIGITALROOT_BROWSER=webkit npm test`. La prueba de publicación inicia dos servidores locales, simula la API de GitHub y verifica altas y ocultaciones sobre el mismo build.

`npm run perf -- http://127.0.0.1:3100` ejecuta Lighthouse contra un servidor local que esté abierto. Guarda tres mediciones móviles por ruta en `qa-artifacts/lighthouse` y muestra sus medianas. Usa `CHROME_PATH` si Lighthouse necesita la ruta al navegador.

## Guías

- [Arquitectura, edición de proyectos y Netlify](docs/ARQUITECTURA.md)
- [Identidad visual y sistema de diseño](docs/IDENTIDAD.md)
- [Fuentes, recursos y datos pendientes](docs/FUENTES.md)
- [Informe técnico y resultados de las pruebas](docs/INFORME.md)
- [Rediseño, animaciones y comparación con la versión anterior](docs/REDISENO.md)
