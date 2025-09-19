import { redirect } from "next/navigation";
import { getUserServer } from "../../../utils/auth/getUserServer";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = await getUserServer();
  if (user) redirect("/");
  return <section>{children}</section>;
}
