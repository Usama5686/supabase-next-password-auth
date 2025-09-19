// src/app/auth/update-password/actions/updatePassword.ts
"use server";

import { createClient } from "../../../../utils/supabase/server";

export const updatePassword = async (formData: FormData) => {
  const code = String(formData.get("code") || "");
  const password = String(formData.get("password") || "");

  if (!code) return { ok: false, message: "Reset link is missing or expired." };
  if (password.length < 6)
    return { ok: false, message: "Password must be at least 8 characters." };

  const supabase = await createClient();

  // 1) Validate the code and create a session (Supabase validation)
  const { error: exchangeErr } = await supabase.auth.exchangeCodeForSession(
    code
  );
  if (exchangeErr) return { ok: false, message: exchangeErr.message };

  // 2) Update password for that session’s user
  const { error: updateErr } = await supabase.auth.updateUser({ password });
  if (updateErr) return { ok: false, message: updateErr.message };

  // Optional: sign out server-side to force fresh login later
  await supabase.auth.signOut().catch(() => {});

  return { ok: true, message: "Password updated successfully." };
};
