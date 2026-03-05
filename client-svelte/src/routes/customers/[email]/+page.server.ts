import type { PageServerLoad, Actions } from './$types';
import { error, redirect } from '@sveltejs/kit';
import { ApiError } from "$lib/types/api-error";
import { getCustomer, deleteCustomer } from '$lib/api/customers';

export const load: PageServerLoad = async ({ fetch, params }) => {
  try {
    const customer = await getCustomer(fetch, params.email);
    return {
      customer
    };
  } catch (err) {
    if (err instanceof ApiError) {
      error(err.status, err.message);
    }
    error(500, "システムエラーが発生しました");
  }
};

export const actions = {
  delete: async ({ fetch, params }) => {
    try {
      await deleteCustomer(fetch, params.email);
    } catch (err) {
      if (err instanceof ApiError) {
        error(err.status, err.message);
      }
      error(500, "システムエラーが発生しました");
    }

    redirect(303, "/customers");
  }
} satisfies Actions;