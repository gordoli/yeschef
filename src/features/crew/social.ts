export function portfolioLink(value: string | undefined, kind: "website" | "instagram") {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password) return null;
    if (kind === "instagram" && (
      !["instagram.com", "www.instagram.com"].includes(url.hostname) ||
      !/^\/[a-z0-9._]{1,30}\/?$/i.test(url.pathname)
    )) return null;
    return url.href;
  } catch {
    return null;
  }
}
