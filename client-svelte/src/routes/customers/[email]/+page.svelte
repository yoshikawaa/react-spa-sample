<script lang="ts">
  import type { PageData } from './$types';
  import { goto } from '$app/navigation';
  import { error } from '@sveltejs/kit';
  import { ApiError } from "$lib/types/api-error";
  import { deleteCustomer } from '$lib/api/customers';
  import { Button } from "$lib/components/ui/button";
  import CustomerDeleteDialog from "./customer-delete-dialog.svelte";
 
  let { data }: { data: PageData } = $props();

  const onDelete = async (fetch: typeof window.fetch, email: string) => {
    try {
      await deleteCustomer(fetch, email);
      goto("/customers");
  	} catch (err) {
      if (err instanceof ApiError) {
        error(err.status, err.message);
      }
      error(500, "システムエラーが発生しました");
    }
  };
</script>

<h1 id="page-title" class="text-3xl font-bold text-center text-gray-800 mb-6">Customer Detail</h1>
<div class="my-6 w-full overflow-y-auto">
  <table class="w-full">
    <tbody>
      <tr class="even:bg-muted m-0 border-t p-0">
        <td class="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
          Email
        </td>
        <td class="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
          {data.customer.email}
        </td>
      </tr>
      <tr class="even:bg-muted m-0 border-t p-0">
        <td class="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
          Name
        </td>
        <td class="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
          {data.customer.name}
        </td>
      </tr>
      <tr class="even:bg-muted m-0 border-t p-0">
        <td class="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
          Registration Date
        </td>
        <td class="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
          {data.customer.registrationDate}
        </td>
      </tr>
      <tr class="even:bg-muted m-0 border-t p-0">
        <td class="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
          Birth Date
        </td>
        <td class="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
          {data.customer.birthDate}
        </td>
      </tr>
      <tr class="even:bg-muted m-0 border-t p-0">
        <td class="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
          Phone Number
        </td>
        <td class="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
          {data.customer.phoneNumber}
        </td>
      </tr>
      <tr class="even:bg-muted m-0 border-t p-0">
        <td class="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
          Address
        </td>
        <td class="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
          {data.customer.address}
        </td>
      </tr>
      <tr class="even:bg-muted m-0 border-t p-0">
        <td class="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
          Role
        </td>
        <td class="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
          {data.customer.role}
        </td>
      </tr>
    </tbody>
  </table>
</div>
<Button><a href={`/customers/${data.customer.email}/edit`}>Edit Customer</a></Button>
<CustomerDeleteDialog onDelete={() => onDelete(fetch, data.customer.email)} />
