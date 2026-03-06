import { ApiError } from "@/components/types/api-error";
import type { User } from "@/features/auth/types/user";
import { getCsrfToken } from "@/components/utils/form";

const IS_SERVER = typeof window === "undefined";
const BASE_URL = IS_SERVER ? "http://localhost:8080" : "/api";

export const postLogin =  async (user: User) => {
  const response = await fetch(
    `${BASE_URL}/login`,
    {
      method: "POST",
      headers: {
        accept: "application/json",
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams(user),
      credentials: "include",
    }
  );

  if (!response.ok) {
    throw new ApiError(response.status, "ログインに失敗しました");
  }

  return response;
};

export const postLogout =  async () => {
  const headers: Record<string, string> = {
    "X-XSRF-TOKEN": (await getCsrfToken()) ?? "",
  };

  if (IS_SERVER) {
    const { cookies } = await import("next/headers");
    const cookieStore = await cookies();
    headers["Cookie"] = cookieStore.toString();
  }

  const response = await fetch(
    `${BASE_URL}/logout`,
    {
      method: "POST",
      headers,
      credentials: "include",
    }
  );

  if (!response.ok) {
    throw new ApiError(response.status, "ログアウトに失敗しました");
  }

  return response;
};
