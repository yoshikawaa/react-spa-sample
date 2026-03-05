import { BACKEND_URL } from '$env/static/private'; // サーバー専用環境変数
import { type Handle, redirect } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
  const sessionCookie = event.cookies.get('JSESSIONID');
  const xsrfToken = event.cookies.get('XSRF-TOKEN');

  const isLoginPage = event.url.pathname === '/';
  const isApiRoute = event.url.pathname.startsWith('/api'); // SvelteKit内のAPIルートがある場合

  if (!sessionCookie && !isLoginPage && !isApiRoute) {
    throw redirect(303, '/');
  }

  const originalFetch = event.fetch;
  event.fetch = (input, init) => {
    // 🚩 1. URL, Method, Headers を統合的に取得
    let url: string;
    let method: string;
    let headers: Headers;

    if (input instanceof Request) {
      url = input.url;
      method = input.method;
      // init.headers があれば優先、なければ Request のヘッダーを使用
      headers = new Headers(init?.headers || input.headers);
    } else {
      url = input.toString();
      method = init?.method || 'GET';
      headers = new Headers(init?.headers);
    }
    
    // 🚩 2. バックエンドへのリクエスト判定（/api/ で始まる相対パスも考慮）
    const isBackend = url.startsWith(BACKEND_URL) || url.startsWith('/api/');

    if (isBackend && sessionCookie) {
      // Cookieを合成
      const cookieValue = [`JSESSIONID=${sessionCookie}`];
      if (xsrfToken) cookieValue.push(`XSRF-TOKEN=${xsrfToken}`);
      headers.set('Cookie', cookieValue.join('; '));

      // POST/PUT/DELETE の場合にトークンをセット
      if (['POST', 'PUT', 'DELETE'].includes(method.toUpperCase()) && xsrfToken) {
        headers.set('X-XSRF-TOKEN', xsrfToken);
      }

      // 🚩 3. 修正した情報を init に書き戻す
      init = { ...init, method, headers };
    }

    return originalFetch(input, init);
  };

  return await resolve(event);
};
