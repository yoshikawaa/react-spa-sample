import type { PageServerLoad, Actions } from './$types';
import { error, fail, redirect } from '@sveltejs/kit';
import { ApiError } from "$lib/types/api-error";
import { getCustomer, putCustomer } from '$lib/api/customers';
import { CustomerSchema } from "$lib/types/customer";
import { formatErrors } from "$lib/utils/form";

export const load: PageServerLoad = async ({ fetch, params }) => {
  try {
    const customer = await getCustomer(fetch, params.email);
    return { customer };
  } catch (err) {
    if (err instanceof ApiError) error(err.status, err.message);
    error(500, "システムエラーが発生しました");
  }
};

export const actions = {
  default: async ({ request, fetch, params }) => {
    const formData = await request.formData();

    const existingCustomer = await getCustomer(fetch, params.email);
    const data = {
      ...existingCustomer,
      ...Object.fromEntries(formData),
    };    

    const validation = CustomerSchema.safeParse({ ...data, email: params.email });
    if (!validation.success) {
      return fail(400, { errors: formatErrors(validation.error) });
    }

    try {
      await putCustomer(fetch, validation.data);
    } catch (err) {
      if (err instanceof ApiError) {
        error(err.status, err.message);
      }
      error(500, "システムエラーが発生しました");
    }

    redirect(303, `/customers/${params.email}`);
  }
} satisfies Actions;
