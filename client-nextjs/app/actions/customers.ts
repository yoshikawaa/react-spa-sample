"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { formatErrors } from "@/components/utils/form";
import { postCustomer, getCustomer, putCustomer, deleteCustomer } from "@/features/customers/api/customers";
import { type Customer, CustomerSchema } from "@/features/customers/types/customer";

export async function postCustomerAction(data: Customer) {
  const validationResult = CustomerSchema.safeParse(data);
  if (!validationResult.success) {
    return {
      errors: formatErrors(validationResult.error)
    };
  }

  await postCustomer(validationResult.data);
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

  const validationResult = CustomerSchema.safeParse(updatedCustomer);
  if (!validationResult.success) {
    return {
      errors: formatErrors(validationResult.error)
    };
  }
  
  await putCustomer(validationResult.data);
  revalidatePath(`/customers/${encodeURIComponent(data.email)}`);
  revalidatePath("/customers");  
  redirect(`/customers/${encodeURIComponent(data.email)}`);
}

export async function deleteCustomerAction(email: string) {
  await deleteCustomer(email);
  revalidatePath("/customers");
  redirect("/customers");
}