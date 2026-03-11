<script lang="ts">
  import { Button } from "$lib/components/ui/button";

  // OIDCでは、バックエンドの /oauth2/authorization/azure (または指定したID) 
  // にアクセスすると、自動的にMicrosoftのログイン画面へリダイレクトされます。
  const loginUrl = "http://localhost:8080/oauth2/authorization/azure";
</script>

<h1 class="text-3xl font-bold text-center text-gray-800 mb-6">Login</h1>
<div class="w-full max-w-md flex flex-col items-center">
  <p class="mb-4 text-gray-600 text-center">
    社内アカウント（Microsoft Entra ID）でログインしてください。
  </p>
  <!-- 
    BFF構成では、SvelteKitのActionsを経由せず、
    直接ブラウザをSpring Bootのログイン開始URLへ遷移させます。
  -->
  <Button href={loginUrl} class="w-full">
    Microsoftアカウントでログイン
  </Button>
</div>