import { useLoaderData, Link, type LoaderFunctionArgs } from "react-router";
import { Button } from "@/components/ui/button";
import { getCustomers } from "@/features/customers/api/customers";
import type { Customer } from "@/features/customers/types/customer";
import { FilterableCustomerTable } from "@/features/customers/data-table";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const cookie = request.headers.get("Cookie");
  return await getCustomers(cookie ? { Cookie: cookie } : {});
};

export default function CustomerListPage() {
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
