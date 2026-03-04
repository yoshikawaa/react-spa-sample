"use client";

import { use } from "react";
import { CustomerEdit } from "@/features/customers/customer-edit";

export default function Page({ params }: { params: Promise<{ email: string }> }) {
  const { email } = use(params);
  return <CustomerEdit email={decodeURIComponent(email)} />;
}
