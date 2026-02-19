import { useLoaderData, Link, redirect } from "react-router";
import { Button } from "@/components/ui/button";
import { getCustomer, deleteCustomer } from "@/features/customers/api";
import type { Customer } from "@/features/customers/api";
import { CustomerDeleteDialog } from "@/features/customers/customer-delete-dialog";

export const customerDetailLoader = async ({ params }: { params: any }) => {
  return await getCustomer({ email: params.email });
};

export const customerDeleteAction = async ({ request, params }: { request: any, params: any }) => {
  const result = await deleteCustomer({ email: params.email });
  if (result.error) {
    throw new Response(result.error, { status: 400 });
  }
  return redirect("/customers");
};

export const CustomerDetail = () => {
  const customer = useLoaderData() as Customer;
  
  return (
    <>
      <h1 id="page-title" className="text-3xl font-bold text-center text-gray-800 mb-6">Customer Detail</h1>
      <div className="my-6 w-full overflow-y-auto">
        <table className="w-full">
          <tbody>
            <tr className="even:bg-muted m-0 border-t p-0">
              <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
                Email
              </td>
              <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
                {customer.email}
              </td>
            </tr>
            <tr className="even:bg-muted m-0 border-t p-0">
              <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
                Name
              </td>
              <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
                {customer.name}
              </td>
            </tr>
            <tr className="even:bg-muted m-0 border-t p-0">
              <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
                Registration Date
              </td>
              <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
                {customer.registrationDate}
              </td>
            </tr>
            <tr className="even:bg-muted m-0 border-t p-0">
              <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
                Birth Date
              </td>
              <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
                {customer.birthDate}
              </td>
            </tr>
            <tr className="even:bg-muted m-0 border-t p-0">
              <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
                Phone Number
              </td>
              <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
                {customer.phoneNumber}
              </td>
            </tr>
            <tr className="even:bg-muted m-0 border-t p-0">
              <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
                Address
              </td>
              <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
                {customer.address}
              </td>
            </tr>
            <tr className="even:bg-muted m-0 border-t p-0">
              <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
                Role
              </td>
              <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
                {customer.role}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <Button><Link to={`/customers/${customer.email}/edit`}>Edit Customer</Link></Button>
      <CustomerDeleteDialog />
    </>
  );
}
