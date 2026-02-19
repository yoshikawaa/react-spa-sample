import { useNavigation, useActionData, Link, Form,  redirect } from "react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field"
import { postCustomer, CustomerSchema } from "@/features/customers/api";
import type { Customer } from "@/features/customers/api";
import { formatErrors } from "@/components/util/form";

export const customerNewAction = async ({ request, params }: { request: any, params: any }) => {
  const formData = await request.formData();
  const rawData = Object.fromEntries(formData);
  const validationResult = CustomerSchema.safeParse(rawData);
  if (!validationResult.success) {
    console.log(validationResult.error.issues);
    return { errors: formatErrors(validationResult.error) };
  }
  const customer: Customer = validationResult.data;
  const result = await postCustomer({ customer });
  if (result.error) {
    throw new Response(result.error, { status: 400 });
  }
  return redirect("/customers");
};

export const CustomerNew = () => {
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  const actionData = useActionData();

  return (
    <>
      <h1 id="page-title" className="text-3xl font-bold text-center text-gray-800 mb-6">New Customer</h1>
      <div className="w-full max-w-md">
        <Form method="post">
          <FieldGroup>
            <FieldSet>
              <Field>
                <FieldLabel>Email</FieldLabel>
                <Input name="email" disabled={isSubmitting} />
                <p className="text-red-500 text-sm">{actionData?.errors?.email}</p>
              </Field>
              <Field>
                <FieldLabel>Name</FieldLabel>
                <Input name="name" disabled={isSubmitting} />
                <p className="text-red-500 text-sm">{actionData?.errors?.name}</p>
              </Field>
              <Field>
                <FieldLabel>Password</FieldLabel>
                <Input name="password" type="password" disabled={isSubmitting} />
                <p className="text-red-500 text-sm">{actionData?.errors?.password}</p>
              </Field>
              <Field>
                <FieldLabel>Birth Date</FieldLabel>
                <Input name="birthDate" disabled={isSubmitting} />
                <p className="text-red-500 text-sm">{actionData?.errors?.birthDate}</p>
              </Field>
              <Field>
                <FieldLabel>Phone Number</FieldLabel>
                <Input name="phoneNumber" disabled={isSubmitting} />
                <p className="text-red-500 text-sm">{actionData?.errors?.phoneNumber}</p>
              </Field>
              <Field>
                <FieldLabel>Address</FieldLabel>
                <Textarea name="address" disabled={isSubmitting} />
                <p className="text-red-500 text-sm">{actionData?.errors?.address}</p>
              </Field>
            </FieldSet>
            <Field orientation="horizontal">
              <input type="hidden" name="registrationDate" value={new Date().toISOString().split("T")[0]} />
              <input type="hidden" name="role" value="USER" />
              <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Submitting..." : "Submit"}</Button>
              <Button asChild variant="outline" type="button"><Link to={"/customers/"}>Cancel</Link></Button>
            </Field>
          </FieldGroup>
        </Form>
      </div>
    </>
  );
}