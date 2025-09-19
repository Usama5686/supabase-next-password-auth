// utils/runtime/getRedirectUrl.ts
export function getRedirectUrl(path = "/auth/update-password"): string {
  const baseUrl = process.env.SITE_URL ?? "http://localhost:3000";
  return `${baseUrl.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}
