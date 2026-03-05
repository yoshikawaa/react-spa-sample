// src/routes/+page.server.ts
import type { Actions } from './$types';
import { fail, error, redirect } from '@sveltejs/kit';
import { ApiError } from '$lib/types/api-error';
import { formatErrors } from "$lib/utils/form";
import { postLogin, postLogout } from "$lib/api/auth";
import { UserSchema } from "$lib/types/user";

export const actions = {
  login: async ({ request, fetch }) => {
    const formData = await request.formData();
    const data = Object.fromEntries(formData);
    
    const validation = UserSchema.safeParse(data);
    if (!validation.success) {
      return fail(400, { errors: formatErrors(validation.error) });
    }

    try {
      await postLogin(fetch, validation.data);
    } catch (err) {
      if (err instanceof ApiError) {
        error(err.status, err.message);
      }
      error(500, "システムエラーが発生しました");
    }

    redirect(303, "/customers");
  },
  logout: async ({ fetch, cookies }) => {
    await postLogout(fetch);

    cookies.delete('JSESSIONID', { path: '/' });
    cookies.delete('XSRF-TOKEN', { path: '/' });

    throw redirect(303, '/');
  }
} satisfies Actions;
