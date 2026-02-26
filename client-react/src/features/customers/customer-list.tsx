import { useLoaderData, Link } from "react-router";
import { Button } from "@/components/ui/button";
import { getCustomers } from "@/features/customers/api/customers";
import type { Customer } from "@/features/customers/types/customer";
import { FilterableCustomerTable } from "@/features/customers/data-table";

export const customerListLoader = async () => {
  return await getCustomers();
};

export const CustomerList = () => {
  const customers = useLoaderData() as Customer[];

  return (
    <>
      <h1 id="page-title" className="text-3xl font-bold text-center text-gray-800 mb-6">Customer List</h1>
      <Button asChild className="mb-4">
        <Link to={"/customers/new"}>New Customer</Link>
      </Button>
      <FilterableCustomerTable customers={customers} />
    </>
  );
}
