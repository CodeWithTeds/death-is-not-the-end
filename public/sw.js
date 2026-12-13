const CACHE = "death-is-not-the-end-v4";
const PAGES = ["/", "/remember", "/what-happened", "/drug-war"];
const STATIC = [
  "/manifest.webmanifest",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-512-maskable.png",
  "/icons/apple-touch-icon.png",
];

async function cachePage(cache, page) {
  const response = await fetch(page, { cache: "reload" });
  if (!response.ok) return;

  await cache.put(page, response.clone());
  const html = await response.text();
  const assets = new Set();

  for (const match of html.matchAll(/(?:src|href)="(\/_next\/static\/[^"\\]+)"/g)) {
    assets.add(match[1]);
  }

  await Promise.all(
    [...assets].map(async (asset) => {
      try {
        const res = await fetch(asset, { cache: "reload" });
        if (!res.ok) return;

        await cache.put(asset, res.clone());
        if (!asset.endsWith(".css")) return;

        const css = await res.text();
        const fonts = new Set();
        for (const match of css.matchAll(/url\((\/_next\/static\/media\/[^)"']+)\)/g)) {
          fonts.add(match[1]);
        }

        await Promise.all(
          [...fonts].map(async (font) => {
            try {
              const res = await fetch(font, { cache: "reload" });
              if (res.ok) await cache.put(font, res);
            } catch {
              // Skip assets that cannot be fetched.
            }
          }),
        );
      } catch {
        // Skip assets that cannot be fetched.
      }
    }),
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);

      await Promise.allSettled(
        STATIC.map(async (url) => {
          const response = await fetch(url, { cache: "reload" });
          if (response.ok) await cache.put(url, response);
        }),
      );

      await Promise.allSettled(PAGES.map((page) => cachePage(cache, page)));
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request);
          if (response.ok) {
            const cache = await caches.open(CACHE);
            await cache.put(request, response.clone());
          }
          return response;
        } catch {
          const cache = await caches.open(CACHE);
          return (
            (await cache.match(request)) ||
            (await cache.match("/")) ||
            Response.error()
          );
        }
      })(),
    );
    return;
  }

  if (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/_next/image") ||
    url.pathname.startsWith("/icons/") ||
    url.pathname.startsWith("/issues/") ||
    url.pathname === "/manifest.webmanifest"
  ) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        const cached = await cache.match(request);
        if (cached) return cached;

        try {
          const response = await fetch(request);
          if (response.ok) await cache.put(request, response.clone());
          return response;
        } catch {
          return Response.error();
        }
      })(),
    );
  }
});
