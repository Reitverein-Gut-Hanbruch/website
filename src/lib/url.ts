const base = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Prefix a site-root path ("/unterricht") with the deploy base path (e.g. GitHub Pages). */
export const url = (path: string) => (path.startsWith("/") && !path.startsWith("//") ? `${base}${path}` : path);

/** The current path without the deploy base, e.g. "/unterricht". */
export const sitePath = (pathname: string) => pathname.slice(base.length).replace(/\/$/, "") || "/";
