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

export const getCsrfToken = () => {
  const name = 'XSRF-TOKEN';
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(';').shift();
};

export const getCsrfTokenFromHeaders = (h: HeadersInit | undefined): string => {
  if (!h) return "";
  // HeadersInit から Cookie 文字列を取得
  const cookieStr = (h as any)["Cookie"] || (h as any)["cookie"] || "";
  const match = cookieStr.match(/XSRF-TOKEN=([^;]+)/);
  return match ? match[1] : "";
};