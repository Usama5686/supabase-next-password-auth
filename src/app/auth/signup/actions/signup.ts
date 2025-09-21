"use server";

import { createClient } from "../../../../utils/supabase/server";
import { getRedirectUrl } from "@/utils/runtime/getRedirectUrl";

export async function signup(formData: FormData) {
  const supabase = await createClient();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { ok: false, message: "Email and password are required." };
  }

  const redirectTo = await getRedirectUrl("/auth/login");

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: { emailRedirectTo: redirectTo },
  });
  if (error) return { ok: false, message: error.message };

  return { ok: true, message: "Check your email to confirm your account." };
}
