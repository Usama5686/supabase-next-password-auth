// src/app/page.tsx

import { redirect } from "next/navigation";
import { getUserServer } from "../utils/auth/getUserServer";
import HeroTitleImage from "@/components/ui/HeroTitleImage";

export default async function Home() {
  const { user } = await getUserServer();
  if (!user) redirect("/auth/login"); // or show a guest view

  return (
    <div className="relative inset-0 m-auto flex h-screen w-full max-w-3xl flex-col items-center justify-center px-4 -mt-16">
      <HeroTitleImage />
    </div>
  );
}
