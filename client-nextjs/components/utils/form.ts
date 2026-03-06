import { ZodError } from "zod";

/**
 * Zodの複雑なエラーを { フィールド名: メッセージ } の形に変換する
 */
export const formatErrors = (error: ZodError) => {
  return error.issues.reduce((acc, issue) => {
    const path = issue.path[0] as string; // フィールド名を取得
    if (!acc[path]) {
      acc[path] = issue.message; // 最初のエラーメッセージを採用
    }
    return acc;
  }, {} as Record<string, string>);
};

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