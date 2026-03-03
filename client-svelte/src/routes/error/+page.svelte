<script lang="ts">
  import { page } from '$app/state';
  import { ApiError } from "$lib/types/api-error";

  const errorData = page.state.error;
  
  const status = errorData instanceof ApiError ? errorData.status : 500;
  const message = errorData?.message ?? "予期せぬエラーが発生しました";
</script>

<h1>{status} {message}</h1>