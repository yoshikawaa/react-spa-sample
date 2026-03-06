"use client";

import type { Customer } from "@/features/customers/types/customer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FilterableCustomerTable } from "@/features/customers/data-table";

export const CustomerList = ({ customers }: { customers: Customer[] }) => {
  return (
    <>
      <h1 id="page-title" className="text-3xl font-bold text-center text-gray-800 mb-6">Customer List</h1>
      <Button asChild className="mb-4">
        <Link href="/customers/new">New Customer</Link>
      </Button>
      <FilterableCustomerTable customers={customers} />
    </>
  );
}
