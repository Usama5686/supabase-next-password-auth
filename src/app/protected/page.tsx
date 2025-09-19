// app/(protected)/page.tsx
import { redirect } from "next/navigation";
import { getUserServer } from "../../../utils/auth/getUserServer";

export default async function Page() {
  const { user } = await getUserServer();
  if (!user) redirect("/auth/login"); // or show a guest view

  return <div>Hi, {user.email}</div>;
}
