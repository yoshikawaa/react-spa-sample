<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import { Button } from "$lib/components/ui/button";

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div class="bg-gray-900 min-h-dvh">
  <nav class="bg-gray-800 p-4 mb-8">
    <div class="container mx-auto flex items-center justify-between">
      <a href="/" class="text-white font-bold text-xl">Svelte SPA Sample</a>
      <ul class="flex space-x-4">
        <li>
          <a href="/customers" class="text-gray-300 hover:text-white">Customer List</a>
        </li>
      </ul>
    </div>
  </nav>
  <div class="container mx-auto px-4 flex items-center justify-center min-h-[80vh]">
    <div class="bg-white shadow-md rounded-lg p-8">
      {@render children()} <!-- ここに各ページのコンテンツが入ります -->
    </div>
  </div>
</div>
