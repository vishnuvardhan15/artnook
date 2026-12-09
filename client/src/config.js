// Settings (Google client ID, Cloudinary) are served by the backend at /api/config,
// so the build never has to be rebuilt when you change them.
let cached = null;

export function loadConfig() {
  if (!cached) {
    cached = fetch('/api/config')
      .then((r) => r.json())
      .catch(() => ({}));
  }
  return cached;
}
