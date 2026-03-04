"use client"; // 既存のコンポーネントがブラウザ動作前提のため

import { CustomerList } from "@/features/customers/customer-list";

export default function CustomersPage() {
  return <CustomerList />;
}
