// src/utils/supabase/route.ts

import { createServerClient } from "@supabase/ssr";
import { NextRequest, NextResponse } from "next/server";

export function createRouteClient(req: NextRequest) {
  // ✅ In a route handler, create a plain response (NOT NextResponse.next())
  const res = new NextResponse();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      // ✅ New cookie API (no deprecated get/set/remove)
      cookies: {
        getAll() {
          return req.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            res.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  // We'll forward the Set-Cookie headers from `res` in your redirect
  return { supabase, res };
}
