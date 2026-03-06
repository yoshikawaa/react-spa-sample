import { getCustomers } from "@/features/customers/api/customers";
import { CustomerList } from "@/features/customers/customer-list";

export default async function CustomersPage() {
  const customers = await getCustomers();
  return <CustomerList customers={customers} />;
}
