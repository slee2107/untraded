// The site moved to /siegeuntraded/. Anyone whose browser still holds the old
// copy gets this file instead of the old worker: it clears the old files and
// sends the open page to the new address. Saved matches are not touched.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil((async () => {
  for (const name of await caches.keys()) await caches.delete(name);
  await self.registration.unregister();
  for (const client of await self.clients.matchAll({ type: "window" })) {
    client.navigate("https://slee2107.github.io/siegeuntraded/");
  }
})()));
