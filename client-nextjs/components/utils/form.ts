export const getCsrfToken = async () => {
  const name = 'XSRF-TOKEN';

  // ブラウザ環境
  if (typeof window !== "undefined") {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(';').shift();
  }
  
  // サーバー環境
  const { cookies } = await import("next/headers");
  const cookieStore = await cookies();
  return cookieStore.get("XSRF-TOKEN")?.value ?? null;
};