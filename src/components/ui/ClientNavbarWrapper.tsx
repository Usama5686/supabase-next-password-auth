"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";

export default function ClientNavbarWrapper() {
  const pathname = usePathname();

  // Hide navbar on all `/auth/*` routes
  const hideNavbar = pathname.startsWith("/auth");

  if (hideNavbar) return null;

  return <Navbar />;
}
