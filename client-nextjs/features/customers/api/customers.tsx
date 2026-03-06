import { ApiError } from "@/components/types/api-error";
import type { Customer } from "@/features/customers/types/customer";
import { getCsrfToken } from "@/components/utils/form";

const IS_SERVER = typeof window === "undefined";
const BASE_URL = IS_SERVER ? "http://localhost:8080" : "/api";

const getHeaders = async (additionalHeaders: Record<string, string> = {}) => {
  const headers: Record<string, string> = {
    accept: "application/json",
    "Content-Type": "application/json",
    ...additionalHeaders,
  };

  if (IS_SERVER) {
    const { cookies } = await import("next/headers");
    const cookieStore = await cookies();
    headers["Cookie"] = cookieStore.toString();
  }
  
  return headers;
};

export const getCustomers =  async () => {
  const response = await fetch(
    `${BASE_URL}/customers`,
    {
      method: "GET",
      headers: await getHeaders(),
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new ApiError(response.status, "顧客情報の取得に失敗しました");
  }

  const res = (await response.json()) as {
    _embedded: { customers: Customer[] };
  };

  return res._embedded.customers;
};

export const postCustomer =  async (customer: Customer) => {
  const response = await fetch(
    `${BASE_URL}/customers`,
    {
      method: "POST",
      headers: await getHeaders({
        "X-XSRF-TOKEN": (await getCsrfToken()) ?? "",
      }),
      body: JSON.stringify(customer),
    }
  );

  if (!response.ok) {
    throw new ApiError(response.status, "登録に失敗しました");
  }

  return response;
};

export const getCustomer =  async (email: string) => {
  const response = await fetch(
    `${BASE_URL}/customers/${email}`,
    {
      method: "GET",
      headers: await getHeaders(),
      cache: "no-store",
    }
  );

  if (!response.ok) {
	  if (response.status === 404) {
      throw new ApiError(response.status, "指定された顧客は見つかりませんでした");
	  }
	  throw new ApiError(response.status, "顧客情報の取得に失敗しました");
  }

  const res = (await response.json()) as Customer;

  return res;
};

export const putCustomer =  async (customer: Customer) => {
  const response = await fetch(
    `${BASE_URL}/customers/${customer.email}`,
    {
      method: "PUT",
      headers: await getHeaders({
        "X-XSRF-TOKEN": (await getCsrfToken()) ?? "",
      }),
      body: JSON.stringify(customer),
    }
  );

  if (!response.ok) {
  	if (response.status === 404) {
      throw new ApiError(response.status, "指定された顧客は見つかりませんでした");
	  }
	  throw new ApiError(response.status, "更新に失敗しました");
  }

  return response;
};

export const deleteCustomer =  async (email: string) => {
  const response = await fetch(
    `${BASE_URL}/customers/${email}`,
    {
      method: "DELETE",
      headers: await getHeaders({
        "X-XSRF-TOKEN": (await getCsrfToken()) ?? "",
      }),
    }
  );

  if (!response.ok) {
  	if (response.status === 404) {
      throw new ApiError(response.status, "指定された顧客は見つかりませんでした");
	  }
	  throw new ApiError(response.status, "削除に失敗しました");
  }

  return response;
};
