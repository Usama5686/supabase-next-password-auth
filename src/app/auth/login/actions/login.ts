//src/app/auth/login/actions/login.ts
"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../../../../../utils/supabase/server";

type ActionResult = { ok: boolean; message: string };

export async function login(formData: FormData): Promise<ActionResult> {
  const email = String(formData.get("email"));
  const password = String(formData.get("password"));

  if (!email || !password) {
    return { ok: false, message: "Email and password are required" };
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { ok: false, message: error.message };
  }

  revalidatePath("/", "layout");
  return { ok: true, message: "Logged in successfully" };
}
