// app/auth/update-password/page.tsx (Server Component)

import { createClient } from "../../../utils/supabase/server";
import UpdatePasswordForm from "../components/update-password/UpdatePasswordForm";

export default async function Page({
  searchParams,
}: {
  searchParams: { code?: string };
}) {
  const { code } = await searchParams;

  const supabase = await createClient();
  // const { user } = await getUserServer();
  // if (user) redirect("/");
  await supabase.auth.signOut(); // clean session first
  return <UpdatePasswordForm code={code || ""} />;
}
