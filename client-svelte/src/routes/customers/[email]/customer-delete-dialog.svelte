<script lang="ts">
  import { applyAction, enhance } from '$app/forms';
  import type { SubmitFunction } from "./$types";
  import * as AlertDialog from "$lib/components/ui/alert-dialog";
  import { buttonVariants } from "$lib/components/ui/button";
  import { LoaderCircle } from "lucide-svelte";

  let { action }: { action: string } = $props();

  let isDeleting = $state(false);

  const handleDefault: SubmitFunction = () => {
    isDeleting = true;
    return async ({ result }) => {
      await applyAction(result);
      isDeleting = false;
    };
  };
</script>

<AlertDialog.Root>
  <AlertDialog.Trigger class={buttonVariants({ variant: "outline" })}>Delete Customer</AlertDialog.Trigger>
  <AlertDialog.Content>
    <AlertDialog.Header>
      <AlertDialog.Title>Are you absolutely sure?</AlertDialog.Title>
      <AlertDialog.Description>
        This action cannot be undone. This will permanently delete this
        customer from our servers.
      </AlertDialog.Description>
    </AlertDialog.Header>
    <AlertDialog.Footer>
      <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
      <form method="POST" {action} use:enhance={handleDefault}>
        <AlertDialog.Action type="submit" disabled={isDeleting}>
          {#if isDeleting}
            <LoaderCircle class="mr-2 h-4 w-4 animate-spin" />
            Deleting...
          {:else}
            Continue
          {/if}
        </AlertDialog.Action>
      </form>
    </AlertDialog.Footer>
  </AlertDialog.Content>
</AlertDialog.Root>