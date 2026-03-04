"use client";

import { useEffect, useState } from "react";
import type { Customer } from "@/features/customers/types/customer";
import { getCustomers } from "@/features/customers/api/customers";
import { LoaderCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FilterableCustomerTable } from "@/features/customers/data-table";

export const CustomerList = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);

  if (error) throw error;

  useEffect(() => {
    const fetchStyles = async () => {
      try {
        const data = await getCustomers();
        setCustomers(data);
      } catch (err) {
        setError(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStyles();
  }, []);

  if (isLoading) {
    return <div className="flex justify-center"><LoaderCircle className="animate-spin" /></div>;
  }  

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
