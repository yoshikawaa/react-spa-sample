import { ApiError } from "@/components/types/api-error";
import type { User } from "@/features/auth/types/user";
import { getCsrfToken, getCsrfTokenFromHeaders } from "@/components/utils/form";

const IS_SERVER = typeof window === "undefined";
const BASE_URL = IS_SERVER ? "http://localhost:8080" : "/api";

export const postLogin = async (user: User): Promise<Response> => {
  const response = await fetch(
    `${BASE_URL}/login`,
    {
      method: "POST",
      headers: {
        accept: "application/json",
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams(user as any),
      credentials: "include",
    }
  );

  if (!response.ok) {
    throw new ApiError(response.status, "ログインに失敗しました");
  }

  return response;
};

export const postLogout = async (headers?: HeadersInit): Promise<Response> => {
  const response = await fetch(
    `${BASE_URL}/logout`,
    {
      method: "POST",
      headers: {
        "X-XSRF-TOKEN": IS_SERVER ? getCsrfTokenFromHeaders(headers) : (getCsrfToken() ?? ""),
      },
      credentials: "include",
    }
  );

  if (!response.ok) {
    throw new ApiError(response.status, "ログアウトに失敗しました");
  }

  return response;
};
