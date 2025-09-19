"use client";

import Link from "next/link";
import { redirect, usePathname } from "next/navigation";
import { createClient } from "../../utils/supabase/client";

export default function Navbar() {
  const supabase = createClient();
  const handleLogout = async () => {
    await supabase.auth.signOut();

    redirect("/auth/login");
  };
  const pathname = usePathname();

  return (
    <nav className="bg-base-100 shadow-sm">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        {/* Logo */}

        <Link href="/" className="text-lg font-bold text-gray-800">
          Auth App
        </Link>

        <ul className="flex items-center gap-6">
          <li>
            <Link
              href=""
              className={`transition-colors hover:text-gray-800 ${
                pathname === "/" ? "font-semibold text-gray-500" : ""
              }`}
            >
              Home
            </Link>
          </li>
          <li>
            <button
              onClick={handleLogout}
              className="btn btn-neutral transition-colors"
            >
              logout
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
