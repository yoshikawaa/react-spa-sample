import type { PageLoad } from './$types';
import { error } from '@sveltejs/kit';
import { ApiError } from "$lib/types/api-error";
import { getCustomer } from '$lib/api/customers';

export const load: PageLoad = async ({ fetch, params }) => {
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