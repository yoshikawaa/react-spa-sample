<script lang="ts">
  import { goto } from '$app/navigation';
  import { error } from '@sveltejs/kit';
  import { ApiError } from "$lib/types/api-error";
  import { formatErrors } from "$lib/utils/form";
  import { type Customer, CustomerSchema } from "$lib/types/customer";
  import { postCustomer } from "$lib/api/customers";
  import * as Field from "$lib/components/ui/field";
  import { Input } from "$lib/components/ui/input";
  import { Textarea } from "$lib/components/ui/textarea";
  import { Button } from "$lib/components/ui/button";
 
  let form = $state({
    email: "",
    name: "",
    password: "",
    birthDate: "",
    phoneNumber: "",
    address: "",
    registrationDate: new Date().toISOString().split("T")[0],
    role: "USER"
  } as Customer);
  let touched = $state<Record<string, boolean>>({}); 
  let isSubmitting = $state(false);

  const validation = $derived(CustomerSchema.safeParse(form));
  const errors = $derived(validation.success ? {} : formatErrors(validation.error));

  const onblur = (e: FocusEvent) => {
    const target = e.target as HTMLInputElement | HTMLTextAreaElement;
    touched[target.name] = true;
  };

  const onsubmit = async (e: SubmitEvent) => {
    e.preventDefault();
    touched = {
      email: true,
      name: true,
      password: true,
      birthDate: true,
      phoneNumber: true,
      address: true
    };
    if (!validation.success) return;
  	isSubmitting = true;
	  try {
	    await postCustomer(fetch, $state.snapshot(form));
	    goto(`/customers`);
	  } catch (err) {
      if (err instanceof ApiError) {
        error(err.status, err.message);
      }
      error(500, "システムエラーが発生しました");
    } finally {
	  isSubmitting = false;
	}
  };
</script>

<h1 id="page-title" class="text-3xl font-bold text-center text-gray-800 mb-6">New Customer</h1>
<div class="w-full max-w-md">
  <form {onsubmit}>
    <Field.Group>
      <Field.Set>
        <Field.Field>
          <Field.Label>Email</Field.Label>
          <Input name="email" bind:value={form.email} {onblur} disabled={isSubmitting} />
          {#if touched.email}<p class="text-red-500 text-sm">{errors?.email}</p>{/if}
        </Field.Field>
        <Field.Field>
          <Field.Label>Name</Field.Label>
          <Input name="name" bind:value={form.name} {onblur} disabled={isSubmitting} />
          {#if touched.name}<p class="text-red-500 text-sm">{errors?.name}</p>{/if}
        </Field.Field>
        <Field.Field>
          <Field.Label>Password</Field.Label>
          <Input name="password" type="password" bind:value={form.password} {onblur} disabled={isSubmitting} />
          {#if touched.password}<p class="text-red-500 text-sm">{errors?.password}</p>{/if}
        </Field.Field>
        <Field.Field>
          <Field.Label>Birth Date</Field.Label>
          <Input name="birthDate" type="date" bind:value={form.birthDate} {onblur} disabled={isSubmitting} />
          {#if touched.birthDate}<p class="text-red-500 text-sm">{errors?.birthDate}</p>{/if}
        </Field.Field>
        <Field.Field>
          <Field.Label>Phone Number</Field.Label>
          <Input name="phoneNumber" bind:value={form.phoneNumber} {onblur} disabled={isSubmitting} />
          {#if touched.phoneNumber}<p class="text-red-500 text-sm">{errors?.phoneNumber}</p>{/if}
        </Field.Field>
        <Field.Field>
          <Field.Label>Address</Field.Label>
          <Textarea name="address" bind:value={form.address} {onblur} disabled={isSubmitting} />
          {#if touched.address}<p class="text-red-500 text-sm">{errors?.address}</p>{/if}
        </Field.Field>
      </Field.Set>
      <Field.Field orientation="horizontal">
        <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Submitting..." : "Submit"}</Button>
        <Button variant="outline" type="button"><a href={"/customers/"}>Cancel</a></Button>
      </Field.Field>
    </Field.Group>
  </form>
</div>