<script lang="ts">
  import { Button } from "$lib/components/ui/button";
  import type { PageData } from './$types'; 
  import { columns } from "./columns";
  import DataTable from "./data-table.svelte";
 
  let { data }: { data: PageData } = $props();
</script>

<h1 id="page-title" class="text-3xl font-bold text-center text-gray-800 mb-6">Customer List</h1>
<Button class="mb-4">
    <a href={"/customers/new"}>New Customer</a>
</Button>

<DataTable data={data.customers} {columns} />