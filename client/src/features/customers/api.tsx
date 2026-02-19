import { z } from "zod";

export const CustomerSchema = z.object({
  email: z.string().email(),
  name: z.string().nonempty(),
  password: z.string().nonempty(),
  registrationDate: z.string().date(),
  birthDate: z.string().date(),
  phoneNumber: z.string().nonempty(),
  address: z.string().nonempty(),
  role: z.enum(["USER", "ADMIN"]),
});

export type Customer = z.infer<typeof CustomerSchema>;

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
      },
      body: JSON.stringify(customer),
    }
  );
  console.log(response);
  if (!response.ok) {
    return { error: "登録に失敗しました" };
  }
  return { success: "登録に成功しました" };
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

  const res = (await response.json()) as Customer[];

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
      },
      body: JSON.stringify(customer),
    }
  );

  if (!response.ok) {
    return { error: "更新に失敗しました" };
  }
  return { success: "更新に成功しました" };
};

export const deleteCustomer =  async ({ email }: { email: string }) => {
  const response = await fetch(
    `/api/customers/${email}`,
    {
      method: "DELETE",
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
      },
    }
  );

  if (!response.ok) {
    return { error: "削除に失敗しました" };
  }
  return { success: "削除に成功しました" };
};
