"use client";

import { useEffect } from "react";
import { ApiError } from "@/components/types/api-error";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string; status?: number; statusText?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const status = error.status ?? (error as any).cause?.status;
  const message = error.message || error.statusText || "エラーが発生しました";

  if (status) {
    return (
      <div style={{ color: 'red' }}>
        <h1>APIエラーが発生しました</h1>
        <p>ステータス: {status}</p>
        <p>メッセージ: {message}</p>
      </div>
    );
  }

  return (
    <div className="text-center">
      <h1 className="text-2xl font-bold text-gray-800">予期せぬエラー</h1>
      <p className="text-gray-500">システム管理者にお問い合わせください。</p>
    </div>
  );
}
