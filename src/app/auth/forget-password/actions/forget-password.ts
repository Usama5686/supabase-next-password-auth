// src/app/auth/forget-password/actions/forget-password.ts

"use server";
import { createClient } from "../../../../utils/supabase/server";
// import { getRedirectUrl } from "../../../../utils/runtime/getRedirectUrl";

export async function forgetPassword(formData: FormData) {
  const email = String(formData.get("email"));
  const supabase = await createClient();

  // const redirectTo = await getRedirectUrl("/auth/update-password");

  // const redirectTo =
  //   "https://supabase-next-password-auth.vercel.app/auth/update-password";

  const redirectTo = "http://localhost:3000/auth/update-password";

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo,
  });
  if (error) return { ok: false, message: error.message, check: "" };
  return { ok: true, message: `Check your email ${email}`, check: redirectTo };
}
