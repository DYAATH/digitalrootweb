// Solo se carga en el proceso de prueba, nunca en la aplicación.
const networkFetch = globalThis.fetch;
globalThis.fetch = (input, init) => {
  const url = new URL(typeof input === "string" || input instanceof URL ? input : input.url);
  if (url.origin === "https://api.github.com") {
    return networkFetch(new URL(url.pathname + url.search, process.env.DIGITALROOT_FIXTURE_API), init);
  }
  return networkFetch(input, init);
};
