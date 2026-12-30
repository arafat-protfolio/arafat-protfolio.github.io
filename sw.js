// Kono cache nei: notun deploy shathe shathe dekha jabe.
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request));
});
