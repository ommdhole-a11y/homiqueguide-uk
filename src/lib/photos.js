// srcSet values, so browsers can take the smallest file that fits.

// Our own photos in /images/home and /images/advisor have 480 and 760 pixel
// copies beside the original (name-480.webp, name-760.webp).
export const photoSet = (src, width) =>
  [480, 760].filter((w) => w < width).map((w) => `${src.replace(/\.webp$/, `-${w}.webp`)} ${w}w`).concat(`${src} ${width}w`).join(", ");

// Photos uploaded in the admin panel have 640 and 1080 pixel copies. Any other
// address has none, so it gets no srcSet.
export function uploadSet(url) {
  const u = String(url || "");
  if (!/^https:\/\/(res\.cloudinary\.com\/[^/]+\/image\/upload|(api|media)\.homiqueguide\.com)\/.+\.webp$/.test(u) || /-(640|1080)\.webp$/.test(u)) return undefined;
  const base = u.slice(0, -5);
  return `${base}-640.webp 640w, ${base}-1080.webp 1080w, ${u} 1920w`;
}
