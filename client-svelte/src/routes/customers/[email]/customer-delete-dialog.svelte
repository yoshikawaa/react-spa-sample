<script lang="ts">
  import * as AlertDialog from "$lib/components/ui/alert-dialog";
  import { buttonVariants } from "$lib/components/ui/button";
  import { LoaderCircle } from "lucide-svelte";

  let { onDelete }: { onDelete: () => Promise<void> } = $props();

  let open = $state(false);
  let isDeleting = $state(false);

  const onclick = async (e: MouseEvent) => {
    e.preventDefault();    
    isDeleting = true;
    try {
      await onDelete();
      open = false;
    } finally {
      isDeleting = false;
    }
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
      <AlertDialog.Action {onclick} disabled={isDeleting}>
      {#if isDeleting}
        <LoaderCircle class="mr-2 h-4 w-4 animate-spin" />
        Deleting...
      {:else}
        Continue
      {/if}
      </AlertDialog.Action>
    </AlertDialog.Footer>
  </AlertDialog.Content>
</AlertDialog.Root>