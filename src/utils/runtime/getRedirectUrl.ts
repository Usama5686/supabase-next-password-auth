// utils/runtime/getRedirectUrl.ts
import { headers as nextHeaders } from "next/headers";

export async function getRedirectUrl(
  path = "/auth/update-password",
): Promise<string> {
  // TS thinks this is a Promise in your project; await it.
  const h = (await nextHeaders()) as unknown as Headers;

  const xfProto = h.get("x-forwarded-proto");
  const xfHost = h.get("x-forwarded-host");
  const host = xfHost ?? h.get("host") ?? "localhost:3000";
  const protocol = xfProto ?? (host.startsWith("localhost") ? "http" : "https");

  const baseUrl = `${protocol}://${host}`;
  return `${baseUrl.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}
