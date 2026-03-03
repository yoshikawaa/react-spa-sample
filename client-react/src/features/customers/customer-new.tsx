import { useSubmit, useNavigation, Link, redirect } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field"
import { postCustomer } from "@/features/customers/api/customers";
import  { type Customer, CustomerSchema } from "@/features/customers/types/customer";
import { LoaderCircle } from "lucide-react";

export const customerNewAction = async ({ request }: { request: any }) => {
  const formData = await request.formData();
  const rawData = Object.fromEntries(formData);
  const customer: Customer = CustomerSchema.parse(rawData);
  await postCustomer({ customer });
  return redirect("/customers");
};

export const CustomerNew = () => {
  const submit = useSubmit();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Customer>({
    resolver: zodResolver(CustomerSchema),
    defaultValues: {
      registrationDate: new Date().toISOString().split("T")[0],
      role: "USER" as any
    },
    mode: "onBlur",
  });

  const onSubmit = (data: Customer) => {
    submit(data as any, { method: "post" });
  };

  return (
    <>
      <h1 id="page-title" className="text-3xl font-bold text-center text-gray-800 mb-6">New Customer</h1>
      <div className="w-full max-w-md">
        <form onSubmit={handleSubmit(onSubmit)}>
          <fieldset disabled={isSubmitting} className="contents">
            <FieldGroup>
              <FieldSet>
                <Field>
                  <FieldLabel>Email</FieldLabel>
                  <Input {...register("email")} />
                  <p className="text-red-500 text-sm">{errors.email?.message}</p>
                </Field>
                <Field>
                  <FieldLabel>Name</FieldLabel>
                  <Input {...register("name")} />
                  <p className="text-red-500 text-sm">{errors.name?.message}</p>
                </Field>
                <Field>
                  <FieldLabel>Password</FieldLabel>
                  <Input {...register("password")} type="password" />
                  <p className="text-red-500 text-sm">{errors.password?.message}</p>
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
              </FieldSet>
              <Field orientation="horizontal">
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
                <Button asChild variant="outline" type="button"><Link to={"/customers/"}>Cancel</Link></Button>
              </Field>
            </FieldGroup>
          </fieldset>
        </form>
      </div>
    </>
  );
}