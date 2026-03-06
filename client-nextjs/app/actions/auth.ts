"use server";

import { postLogin, postLogout } from "@/features/auth/api/auth";
import { type User } from "@/features/auth/types/user";
import { cookies } from "next/headers";
import parse from "set-cookie-parser";
import { redirect } from "next/navigation";

export async function loginAction(userData: User) {
  const response = await postLogin(userData);

  const setCookieHeader = response.headers.getSetCookie();  
  if (setCookieHeader.length > 0) {
    const cookieStore = await cookies();
    const parsedCookies = parse(setCookieHeader);
    // 2. 各CookieをNext.jsのcookieStoreにセット
    for (const cookie of parsedCookies) {
      cookieStore.set(cookie.name, cookie.value, {
        httpOnly: cookie.httpOnly,
        secure: cookie.secure || process.env.NODE_ENV === "production",
        sameSite: (cookie.sameSite as "lax" | "strict" | "none") || "lax",
        path: cookie.path || "/",
        maxAge: cookie.maxAge,
        expires: cookie.expires,
      });
    }
  }    
  
  redirect("/customers");
}

export async function logoutAction() {
  const response = await postLogout();

  const cookieStore = await cookies();
  const setCookie = response.headers.get("set-cookie");
  
  if (setCookie) {
    // 簡易的な実装例：実際にはパースが必要な場合がありますが、
    // Next.js 15等の最新では自動で反映されない場合、ここで手動セットします
  }

  redirect("/");
}
