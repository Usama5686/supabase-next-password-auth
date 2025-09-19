// utils/runtime/getRedirectUrl.ts

// export async function getRedirectUrl(
//   path = "/auth/update-password"
// ): Promise<string> {
//   const baseUrl =
//     process.env.NEXT_PUBLIC_SITE_URL ?? // set this in Vercel
//     "http://localhost:3000";

//   return `${baseUrl.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
// }

export function getRedirectUrl(path = "/auth/update-password"): string {
  if (!process.env.NEXT_PUBLIC_SITE_URL) {
    throw new Error(
      "NEXT_PUBLIC_SITE_URL is not defined in environment variables"
    );
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL;

  return `${baseUrl.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}
