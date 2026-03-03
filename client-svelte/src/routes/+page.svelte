<script lang="ts">
  import { goto } from '$app/navigation';
  import { formatErrors } from "$lib/utils/form";
  import { type User, UserSchema } from "$lib/types/user";
  import { auth, type UserInfo } from '$lib/auth.svelte';
  import { postLogin } from "$lib/api/auth";
  import * as Field from "$lib/components/ui/field";
  import { Input } from "$lib/components/ui/input";
  import { Button } from "$lib/components/ui/button";
  import { LoaderCircle } from "lucide-svelte";
 
  let form = $state(UserSchema.parse({}) as User);
  let touched = $state<Record<string, boolean>>({});
  let isSubmitting = $state(false);

  const validation = $derived(UserSchema.safeParse(form));
  const errors = $derived(validation.success ? {} : formatErrors(validation.error));

  const onblur = (e: FocusEvent) => {
    const target = e.target as HTMLInputElement;
    touched[target.name] = true;
  };

  const onsubmit = async (e: SubmitEvent) => {
    e.preventDefault();
    touched = {
      username: true,
      password: true,
    };
    if (!validation.success) return;
  	isSubmitting = true;
	  try {
	    await postLogin(fetch, $state.snapshot(form));
      auth.login({ username: form.username } as UserInfo);
	    goto("/customers");
	  } catch (err) {
      goto("/error", { state: { error: err } });
    } finally {
	  isSubmitting = false;
	}
  };
</script>

<h1 id="page-title" class="text-3xl font-bold text-center text-gray-800 mb-6">New Customer</h1>
<div class="w-full max-w-md">
  <form {onsubmit}>
    <fieldset disabled={isSubmitting} class="contents">
      <Field.Group>
        <Field.Set>
          <Field.Field>
            <Field.Label>Name</Field.Label>
            <Input name="username" bind:value={form.username} {onblur} />
            {#if touched.username}<p class="text-red-500 text-sm">{errors?.username}</p>{/if}
          </Field.Field>
          <Field.Field>
            <Field.Label>Password</Field.Label>
            <Input name="password" type="password" bind:value={form.password} {onblur} />
            {#if touched.password}<p class="text-red-500 text-sm">{errors?.password}</p>{/if}
          </Field.Field>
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
        </Field.Field>
      </Field.Group>
    </fieldset>
  </form>
</div>