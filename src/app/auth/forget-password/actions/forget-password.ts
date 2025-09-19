// src/app/auth/forget-password/actions/forget-password.ts

export async function getRedirectUrl(
  path = "/auth/update-password"
): Promise<string> {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? // set this in Vercel
    "http://localhost:3000";

  return `${baseUrl.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}
