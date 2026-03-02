import { ApiError } from "@/components/types/api-error";
import type { Customer } from "@/features/customers/types/customer";
import { getCsrfToken } from "@/components/utils/form";

export const getCustomers =  async () => {
  const response = await fetch(
    "/api/customers",
    {
      method: "GET",
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
      },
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

export const postCustomer =  async ({ customer }: { customer: Customer }) => {
  const response = await fetch(
    "/api/customers",
    {
      method: "POST",
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
        "X-XSRF-TOKEN": getCsrfToken() ?? "",
      },
      body: JSON.stringify(customer),
    }
  );

  if (!response.ok) {
    throw new ApiError(response.status, "登録に失敗しました");
  }

  return;
};

export const getCustomer =  async ({ email }: { email: string }) => {
  const response = await fetch(
    `/api/customers/${email}`,
    {
      method: "GET",
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
      },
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

export const putCustomer =  async ({ customer }: { customer: Customer }) => {
  const response = await fetch(
    `/api/customers/${customer.email}`,
    {
      method: "PUT",
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
        "X-XSRF-TOKEN": getCsrfToken() ?? "",
      },
      body: JSON.stringify(customer),
    }
  );

  if (!response.ok) {
  	if (response.status === 404) {
      throw new ApiError(response.status, "指定された顧客は見つかりませんでした");
	  }
	  throw new ApiError(response.status, "更新に失敗しました");
  }

  return;
};

export const deleteCustomer =  async ({ email }: { email: string }) => {
  const response = await fetch(
    `/api/customers/${email}`,
    {
      method: "DELETE",
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
        "X-XSRF-TOKEN": getCsrfToken() ?? "",
      },
    }
  );

  if (!response.ok) {
  	if (response.status === 404) {
      throw new ApiError(response.status, "指定された顧客は見つかりませんでした");
	  }
	  throw new ApiError(response.status, "削除に失敗しました");
  }

  return;
};
