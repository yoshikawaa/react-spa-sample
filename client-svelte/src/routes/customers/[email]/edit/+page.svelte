<script lang="ts">
  import { applyAction, enhance } from '$app/forms';
  import type { SubmitFunction } from './$types';
  import { formatErrors } from "$lib/utils/form";
  import { CustomerSchema, type Customer } from "$lib/types/customer";
  import * as Field from "$lib/components/ui/field";
  import { Input } from "$lib/components/ui/input";
  import { Textarea } from "$lib/components/ui/textarea";
  import { Button } from "$lib/components/ui/button";
  import { LoaderCircle } from "lucide-svelte";

  let { data, form: actionResult } = $props();
  let form = $state(CustomerSchema.parse({}) as Customer);
  $effect(() => {
    form = { ...data.customer };
  });
  let touched = $state<Record<string, boolean>>({});
  let isSubmitting = $state(false);

  const validation = $derived(CustomerSchema.safeParse(form));
  const errors = $derived({
    ...actionResult?.errors,
    ...(validation.success ? {} : formatErrors(validation.error))
  });
  
  const onblur = (e: FocusEvent) => {
    const target = e.target as HTMLInputElement | HTMLTextAreaElement;
    touched[target.name] = true;
  };

  const handleSubmit: SubmitFunction = () => {
    touched = {
      name: true,
      birthDate: true,
      phoneNumber: true,
      address: true
    };
    if (!validation.success) return;

    isSubmitting = true;

    return async ({ result }) => {
      await applyAction(result);
      isSubmitting = false;
    };
  };
</script>

<h1 class="text-3xl font-bold text-center text-gray-800 mb-6">Edit Customer</h1>
<div class="w-full max-w-md">
  <form method="POST" use:enhance={handleSubmit}>
    <fieldset disabled={isSubmitting} class="contents">
      <Field.Group>
        <Field.Set>
          <Field.Legend>Email</Field.Legend>
          <Field.Description>{data.customer.email}</Field.Description>
          <Field.Group>
            <Field.Field>
              <Field.Label>Name</Field.Label>
              <Input name="name" bind:value={form.name} {onblur} />
              {#if touched.name}<p class="text-red-500 text-sm">{errors?.name}</p>{/if}
            </Field.Field>
            
            <Field.Field>
              <Field.Label>Birth Date</Field.Label>
              <Input name="birthDate" bind:value={form.birthDate} {onblur} />
              {#if touched.birthDate}<p class="text-red-500 text-sm">{errors?.birthDate}</p>{/if}
            </Field.Field>
            
            <Field.Field>
              <Field.Label>Phone Number</Field.Label>
              <Input name="phoneNumber" bind:value={form.phoneNumber} {onblur} />
              {#if touched.phoneNumber}<p class="text-red-500 text-sm">{errors?.phoneNumber}</p>{/if}
            </Field.Field>
            
            <Field.Field>
              <Field.Label>Address</Field.Label>
              <Textarea name="address" bind:value={form.address} {onblur} />
              {#if touched.address}<p class="text-red-500 text-sm">{errors?.address}</p>{/if}
            </Field.Field>
          </Field.Group>
        </Field.Set>

        <Field.Field orientation="horizontal">
          <Button type="submit">
            {#if isSubmitting}
              <LoaderCircle class="mr-2 h-4 w-4 animate-spin" />
              Submitting...
            {:else}
              Submit
            {/if}
          </Button>
          <Button variant="outline" type="button">
            <a href={`/customers/${data.customer.email}`}>Cancel</a>
          </Button>
        </Field.Field>
      </Field.Group>
    </fieldset>
  </form>
</div>
