/* Réception d'un fichier partagé vers MaPatientèle (« Partager → MaPatientèle » sur Android).
 * Le fichier reste sur l'appareil : il est rangé un instant dans le cache local, puis
 * l'application l'ouvre et l'efface. */
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "POST" || !url.pathname.endsWith("/share-target")) return;
  event.respondWith(
    (async () => {
      const scope = self.registration.scope;
      try {
        const form = await event.request.formData();
        const file = form.getAll("file").find((f) => f && typeof f === "object");
        if (file) {
          const cache = await caches.open("mapatientele-recu");
          await cache.put(scope + "__fichier-recu__", new Response(file, { headers: { "x-nom": encodeURIComponent(file.name || "fichier-recu.dpsave") } }));
        }
      } catch (e) {
        /* rien : l'application s'ouvre normalement */
      }
      return Response.redirect(scope + "?recu=1", 303);
    })()
  );
});
