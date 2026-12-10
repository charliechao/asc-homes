const duplicateHosts = new Set(["asc-homes.pages.dev", "www.aschomes.co.nz"]);

export function onRequest({ request, next }) {
  const target = new URL(request.url);
  if (!duplicateHosts.has(target.hostname)) return next();

  target.protocol = "https:";
  target.hostname = "aschomes.co.nz";
  target.port = "";
  return Response.redirect(target.href, 301);
}
