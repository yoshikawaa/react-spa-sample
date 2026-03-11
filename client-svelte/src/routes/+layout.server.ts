import type { LayoutServerLoad } from './$types';
import { getMe } from '$lib/api/auth';

export const load: LayoutServerLoad = async ({ fetch }) => {
  const res = await getMe(fetch);
  return { user: res ? res : null };
};