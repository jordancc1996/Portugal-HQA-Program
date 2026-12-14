import { defineMiddleware } from "astro:middleware";

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  const path = context.url.pathname;
  if (!path.startsWith("/keystatic") && !path.startsWith("/api/keystatic")) return response;

  const headers = new Headers(response.headers);
  headers.set("x-robots-tag", "noindex");
  const type = headers.get("content-type") ?? "";
  if (!type.includes("text/html")) {
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  }

  const html = await response.text();
  const meta = '<meta name="robots" content="noindex">';
  const withMeta = html.includes('name="robots"')
    ? html
    : html.includes("</head>")
      ? html.replace("</head>", `${meta}</head>`)
      : html.replace("<!DOCTYPE html>", `<!DOCTYPE html><head>${meta}</head>`);
  return new Response(withMeta, { status: response.status, statusText: response.statusText, headers });
});
