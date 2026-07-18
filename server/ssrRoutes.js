export const SSR_ROUTES = ["/"];

export function isSSRRoute(url) {
  return SSR_ROUTES.includes(url);
}
