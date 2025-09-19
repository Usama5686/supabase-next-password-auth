// app/auth/update-password/page.tsx (Server Component)
import { getUserServer } from "@/utils/auth/getUserServer";
import { createClient } from "../../../utils/supabase/server";
import UpdatePasswordForm from "../components/update-password/UpdatePasswordForm";
import { redirect } from "next/navigation";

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
