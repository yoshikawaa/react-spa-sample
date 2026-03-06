import { getCustomer } from "@/features/customers/api/customers";
import { CustomerEdit } from "@/features/customers/customer-edit";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ email: string }>;
}

export default async function Page({ params }: PageProps) {
  const { email } = await params;
  const decodedEmail = decodeURIComponent(email);

  const customer = await getCustomer(decodedEmail);

  if (!customer) {
    notFound();
  }

  return <CustomerEdit customer={customer} />;
}