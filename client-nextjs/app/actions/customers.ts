"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { postCustomer, getCustomer, putCustomer, deleteCustomer } from "@/features/customers/api/customers";
import { type Customer, CustomerSchema } from "@/features/customers/types/customer";

export async function postCustomerAction(data: Customer) {
  const validated = CustomerSchema.parse(data);
  await postCustomer(validated);
  revalidatePath("/customers");
  redirect("/customers");
}

export async function putCustomerAction(data: Customer) {
  const currentCustomer = await getCustomer(data.email);
  const updatedCustomer: Customer = {
    ...currentCustomer,
    name: data.name,
    birthDate: data.birthDate,
    phoneNumber: data.phoneNumber,
    address: data.address,
  };

  const validated = CustomerSchema.parse(updatedCustomer);
  await putCustomer(validated);
  revalidatePath(`/customers/${encodeURIComponent(data.email)}`);
  revalidatePath("/customers");  
  redirect(`/customers/${encodeURIComponent(data.email)}`);
}

export async function deleteCustomerAction(email: string) {
  await deleteCustomer(email);
  revalidatePath("/customers");
  redirect("/customers");
}