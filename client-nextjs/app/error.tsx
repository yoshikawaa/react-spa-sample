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

  if (typeof error.status === 'number' && (error.message || error.statusText)) {
    return (
      <div style={{ color: 'red' }}>
        <h1>APIエラーが発生しました</h1>
        <p>ステータス: {error.status}</p>
        <p>メッセージ: {error.message}</p>
      </div>
    );
  }

  if (error.status && error.statusText) {
    return (
      <div style={{ color: 'red' }}>
        <h1>エラーが発生しました</h1>
        <p>ステータス: {error.status}</p>
        <p>メッセージ: {error.statusText}</p>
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
