import { useLoaderData, useNavigation, useActionData, Link, Form,  redirect } from "react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { getCustomer, putCustomer, CustomerSchema } from "@/features/customers/api";
import type { Customer } from "@/features/customers/api";
import { formatErrors } from "@/components/util/form";

export const customerEditLoader = async ({ params }: { params: any }) => {
  return await getCustomer({ email: params.email });
};

export const customerEditAction = async ({ request, params }: { request: any, params: any }) => {
  const formData = await request.formData();
  const rawData = Object.fromEntries(formData);
  const validationResult = CustomerSchema.safeParse(rawData);
  if (!validationResult.success) {
    console.log(validationResult.error.issues);
    return { errors: formatErrors(validationResult.error) };
  }
  const customer: Customer = validationResult.data; 
  const result = await putCustomer({ customer });
  if (result.error) {
    throw new Response(result.error, { status: 400 });
  }
  return redirect(`/customers/${customer.email}`);
};

export const CustomerEdit = () => {
  const customer = useLoaderData() as Customer;
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  const actionData = useActionData();

  return (
    <>
      <h1 id="page-title" className="text-3xl font-bold text-center text-gray-800 mb-6">Edit Customer</h1>
      <div className="w-full max-w-md">
        <Form method="put">
          <FieldGroup>
            <FieldSet>
              <FieldLegend>Email</FieldLegend>
              <FieldDescription>{customer.email}</FieldDescription>
              <FieldGroup>
                <Field>
                  <FieldLabel>Name</FieldLabel>
                  <Input name="name" defaultValue={customer.name} disabled={isSubmitting} />
                  <p className="text-red-500 text-sm">{actionData?.errors?.name}</p>
                </Field>
                <Field>
                  <FieldLabel>Birth Date</FieldLabel>
                  <Input name="birthDate" defaultValue={customer.birthDate} disabled={isSubmitting} />
                  <p className="text-red-500 text-sm">{actionData?.errors?.birthDate}</p>
                </Field>
                <Field>
                  <FieldLabel>Phone Number</FieldLabel>
                  <Input name="phoneNumber" defaultValue={customer.phoneNumber} disabled={isSubmitting} />
                  <p className="text-red-500 text-sm">{actionData?.errors?.phoneNumber}</p>
                </Field>
                <Field>
                  <FieldLabel>Address</FieldLabel>
                  <Textarea name="address" defaultValue={customer.address} disabled={isSubmitting} />
                  <p className="text-red-500 text-sm">{actionData?.errors?.address}</p>
                </Field>
              </FieldGroup>
            </FieldSet>
            <Field orientation="horizontal">
              <input type="hidden" name="email" value={customer.email} />
              <input type="hidden" name="password" value={customer.password} />
              <input type="hidden" name="registrationDate" value={customer.registrationDate} />
              <input type="hidden" name="role" value={customer.role} />
              <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Submitting..." : "Submit"}</Button>
              <Button asChild variant="outline" type="button"><Link to={`/customers/${customer.email}`}>Cancel</Link></Button>
            </Field>
          </FieldGroup>
        </Form>
      </div>
    </>
  );
}
