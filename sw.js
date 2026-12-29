// Hanya kendalikan halaman permulaan. Tiada data guru atau RPH disimpan.
const home = new URL(self.registration.scope);
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.mode !== 'navigate' || url.origin !== home.origin ||
      ![home.pathname, home.pathname + 'index.html'].includes(url.pathname)) return;
  event.respondWith(fetch(event.request).catch(() => new Response(
    '<!doctype html><html lang="ms"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>e-RPH SeMSe</title><body style="font:1rem/1.6 system-ui;padding:8%;color:#30226f"><h1>e-RPH SeMSe</h1><p>Halaman tidak dapat dibuka. Semak sambungan Internet anda.</p><a href="./">Cuba lagi</a></body></html>',
    {headers: {'Content-Type': 'text/html; charset=utf-8'}}
  )));
});
