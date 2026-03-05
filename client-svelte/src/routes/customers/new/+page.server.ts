import type { Actions } from './$types';
import { fail, error, redirect } from '@sveltejs/kit';
import { ApiError } from '$lib/types/api-error';
import { formatErrors } from "$lib/utils/form";
import { postCustomer } from "$lib/api/customers";
import { CustomerSchema } from "$lib/types/customer";

export const actions = {
  default: async ({ request, fetch }) => {
    const formData = await request.formData();
    const data = Object.fromEntries(formData);

    const validation = CustomerSchema.safeParse(data);
    if (!validation.success) {
      return fail(400, { errors: formatErrors(validation.error) });
    }
    try {
      await postCustomer(fetch, validation.data);
    } catch (err) {
      if (err instanceof ApiError) {
        error(err.status, err.message);
      }
      error(500, "システムエラーが発生しました");
    }

    redirect(303, "/customers");
  }
} satisfies Actions;
