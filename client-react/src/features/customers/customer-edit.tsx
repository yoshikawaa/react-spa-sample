import { useLoaderData, useSubmit, useNavigation, Link, redirect } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { getCustomer, putCustomer } from "@/features/customers/api/customers";
import  { type Customer, CustomerSchema } from "@/features/customers/types/customer";
import { LoaderCircle } from "lucide-react";

export const customerEditLoader = async ({ params }: { params: any }) => {
  return await getCustomer({ email: params.email });
};

export const customerEditAction = async ({ request }: { request: any }) => {
  const formData = await request.formData();
  const rawData = Object.fromEntries(formData);
  const customer: Customer = CustomerSchema.parse(rawData);
  await putCustomer({ customer });
  return redirect(`/customers/${customer.email}`);
};

export const CustomerEdit = () => {
  const customer = useLoaderData() as Customer;
  const submit = useSubmit();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Customer>({
    resolver: zodResolver(CustomerSchema),
    defaultValues: customer,
    mode: "onBlur",
  });

  const onSubmit = (data: Customer) => {
    submit(data as any, { method: "put" });
  };

  return (
    <>
      <h1 id="page-title" className="text-3xl font-bold text-center text-gray-800 mb-6">Edit Customer</h1>
      <div className="w-full max-w-md">
        <form onSubmit={handleSubmit(onSubmit)}>
          <fieldset disabled={isSubmitting} className="contents">
            <FieldGroup>
              <FieldSet>
                <FieldLegend>Email</FieldLegend>
                <FieldDescription>{customer.email}</FieldDescription>
                <FieldGroup>
                  <Field>
                    <FieldLabel>Name</FieldLabel>
                    <Input {...register("name")} />
                    <p className="text-red-500 text-sm">{errors.name?.message}</p>
                  </Field>
                  <Field>
                    <FieldLabel>Birth Date</FieldLabel>
                    <Input {...register("birthDate")} />
                    <p className="text-red-500 text-sm">{errors.birthDate?.message}</p>
                  </Field>
                  <Field>
                    <FieldLabel>Phone Number</FieldLabel>
                    <Input {...register("phoneNumber")} />
                    <p className="text-red-500 text-sm">{errors.phoneNumber?.message}</p>
                  </Field>
                  <Field>
                    <FieldLabel>Address</FieldLabel>
                    <Textarea {...register("address")} />
                    <p className="text-red-500 text-sm">{errors.address?.message}</p>
                  </Field>
                </FieldGroup>
              </FieldSet>
              <Field orientation="horizontal">
                <input type="hidden" {...register("email")} />
                <input type="hidden" {...register("password")} />
                <input type="hidden" {...register("registrationDate")} />
                <input type="hidden" {...register("role")} />
                <Button type="submit">
                {isSubmitting ? (
                  <>
                    <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit"
                )}
                </Button>
                <Button asChild variant="outline" type="button"><Link to={`/customers/${customer.email}`}>Cancel</Link></Button>
              </Field>
            </FieldGroup>
          </fieldset>
        </form>
      </div>
    </>
  );
}
