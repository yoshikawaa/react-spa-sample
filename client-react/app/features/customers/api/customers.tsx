import { ApiError } from "@/components/types/api-error";
import type { Customer } from "@/features/customers/types/customer";
import { getCsrfToken, getCsrfTokenFromHeaders } from "@/components/utils/form";

const IS_SERVER = typeof window === "undefined";
const BASE_URL = IS_SERVER ? "http://localhost:8080" : "/api";

export const getCustomers = async (headers?: HeadersInit): Promise<Customer[]> => {
  const response = await fetch(
    `${BASE_URL}/customers`, 
    {
      method: "GET",
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
        ...(headers || {}),
      },
      credentials: "include",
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

export const postCustomer = async (customer: Customer, headers?: HeadersInit): Promise<Response> => {
  const response = await fetch(
    `${BASE_URL}/customers`,
    {
      method: "POST",
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
        "X-XSRF-TOKEN": IS_SERVER ? getCsrfTokenFromHeaders(headers) : (getCsrfToken() ?? ""),
        ...(headers || {}),
      },
      body: JSON.stringify(customer),
      credentials: "include",
    }
  );

  if (!response.ok) {
    throw new ApiError(response.status, "登録に失敗しました");
  }
  return response;
};

export const getCustomer = async (email: string, headers?: HeadersInit): Promise<Customer> => {
  const response = await fetch(
    `${BASE_URL}/customers/${email}`,
    {
      method: "GET",
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
        ...(headers || {}),
      },
      credentials: "include",
    }
  );

  if (!response.ok) {
    if (response.status === 404) {
      throw new ApiError(response.status, "指定された顧客は見つかりませんでした");
    }
    throw new ApiError(response.status, "顧客情報の取得に失敗しました");
  }

  return (await response.json()) as Customer;
};

export const putCustomer = async (customer: Customer, headers?: HeadersInit): Promise<Response> => {
  const response = await fetch(
    `${BASE_URL}/customers/${customer.email}`,
    {
      method: "PUT",
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
        "X-XSRF-TOKEN": IS_SERVER ? getCsrfTokenFromHeaders(headers) : (getCsrfToken() ?? ""),
        ...(headers || {}),
      },
      body: JSON.stringify(customer),
      credentials: "include",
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

export const deleteCustomer = async (email: string, headers?: HeadersInit): Promise<Response> => {
  const response = await fetch(
    `${BASE_URL}/customers/${email}`,
    {
      method: "DELETE",
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
        "X-XSRF-TOKEN": IS_SERVER ? getCsrfTokenFromHeaders(headers) : (getCsrfToken() ?? ""),
        ...(headers || {}),
      },
      credentials: "include",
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
