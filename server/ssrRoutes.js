export const SSR_ROUTES = ["/"];

export function isSSRRoute(url) {
  const path = url.split("?")[0];
  return SSR_ROUTES.includes(path);
}
