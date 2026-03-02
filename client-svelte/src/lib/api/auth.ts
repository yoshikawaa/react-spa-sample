import { ApiError } from "$lib/types/api-error";
import type { User } from "$lib/types/user";
import { getCsrfToken } from "$lib/utils/form";

export const postLogin =  async (fetch: typeof globalThis.fetch, user: User) => {
  const response = await fetch(
    "/api/login",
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

  return;
};

export const postLogout =  async (fetch: typeof globalThis.fetch) => {
  const response = await fetch(
    "/api/logout",
    {
      method: "POST",
      headers: {
        "X-XSRF-TOKEN": getCsrfToken() ?? "",
      },
      credentials: "include",
    }
  );

  if (!response.ok) {
    throw new ApiError(response.status, "ログアウトに失敗しました");
  }

  return;
};
