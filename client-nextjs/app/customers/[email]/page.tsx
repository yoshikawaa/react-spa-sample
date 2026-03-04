"use client";

import { use } from "react";
import { CustomerDetail } from "@/features/customers/customer-detail";

interface PageProps {
  params: Promise<{ email: string }>;
}

export default function Page({ params }: PageProps) {
  const { email } = use(params);

  return <CustomerDetail email={decodeURIComponent(email)} />;
}
