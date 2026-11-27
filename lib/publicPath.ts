/** Prefix for GitHub Pages project sites. Empty when the shop is served from /. */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function publicPath(path: string) {
  if (/^(https?:|data:|#)/.test(path)) return path;
  const suffix = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${suffix}`;
}

export const previewHostMessage =
  "This public copy is for viewing. Orders, notes, and the studio desk run when the shop is hosted with a server. The walkthrough shows those screens.";
