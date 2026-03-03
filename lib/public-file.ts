export function publicFileUrl(filePath: string | null | undefined) {
  if (!filePath) return "";

  // normalize to "home-slider/xyz.jpg" (relative to /storage)
  let p = filePath.trim().replace(/^\/+/, "");

  // if DB stored "storage/....", strip it
  if (p.startsWith("storage/")) p = p.slice("storage/".length);

  // build /files/<...> URL (NOT querystring)
  return `/files/${p.split("/").map(encodeURIComponent).join("/")}`;
}
