import type { PageLoad } from './$types';
import { error } from '@sveltejs/kit';
import { ApiError } from "$lib/types/api-error";
import { getCustomers } from '$lib/api/customers';

export const load: PageLoad = async ({ fetch }) => {
  try {
    const customers = await getCustomers(fetch);
    return {
      customers
    };
  } catch (err) {
    if (err instanceof ApiError) {
      error(err.status, err.message);
    }
    error(500, "システムエラーが発生しました");
  }
};