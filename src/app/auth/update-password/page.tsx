// app/auth/update-password/page.tsx (Server Component)
import { createClient } from "../../../../utils/supabase/server";
import UpdatePasswordForm from "../components/update-password/UpdatePasswordForm";

export default async function Page({
  searchParams,
}: {
  searchParams: { code?: string };
}) {
  const supabase = await createClient();
  await supabase.auth.signOut(); // clean session first
  return <UpdatePasswordForm code={searchParams.code || ""} />;
}
