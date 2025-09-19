// src/app/auth/forget-password/actions/forget-password.ts

// "use server";
// import { createClient } from "../../../../utils/supabase/server";
// import { getRedirectUrl } from "../../../../utils/runtime/getRedirectUrl";

// export async function forgetPassword(formData: FormData) {
//   const email = String(formData.get("email"));
//   const supabase = await createClient();

//   const redirectTo = await getRedirectUrl("/auth/update-password"); // ← await

//   const { error } = await supabase.auth.resetPasswordForEmail(email, {
//     redirectTo,
//   });
//   if (error) return { ok: false, message: error.message };
//   return { ok: true, message: `Check your email ${email}` };
// }

"use server";
import { createClient } from "../../../../utils/supabase/server";
import { getRedirectUrl } from "../../../../utils/runtime/getRedirectUrl";

export async function forgetPassword(formData: FormData) {
  const email = String(formData.get("email"));
  const supabase = await createClient();

  const redirectTo = getRedirectUrl("/auth/update-password");

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo,
  });

  if (error) {
    return { ok: false, message: error.message };
  }

  return { ok: true, message: `Check your email ${email}` };
}
