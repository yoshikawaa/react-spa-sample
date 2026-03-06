import { useEffect } from "react";
import { useLoaderData, useSubmit, useNavigation, Link, redirect, data, useActionData, type LoaderFunctionArgs, type ActionFunctionArgs } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { formatErrors } from "@/components/utils/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { getCustomer, putCustomer } from "@/features/customers/api/customers";
import  { type Customer, CustomerSchema } from "@/features/customers/types/customer";
import { LoaderCircle } from "lucide-react";

export const loader = async ({ params, request }: LoaderFunctionArgs) => {
  const email = params.email;
  if (!email) throw data("Email is required", { status: 400 });
  const cookie = request.headers.get("Cookie");
  return await getCustomer(email, cookie ? { Cookie: cookie } : {});
};

export const action = async ({ request }: ActionFunctionArgs) => {
  const formData = await request.formData();
  const rawData = Object.fromEntries(formData);
  const cookie = request.headers.get("Cookie");
  
  try {
    const currentCustomer = await getCustomer(
      String(rawData.email),
      cookie ? { Cookie: cookie } : {}
    );
    const updatedCustomer: Customer = {
      ...currentCustomer,
      name: String(rawData.name),
      birthDate: String(rawData.birthDate),
      phoneNumber: String(rawData.phoneNumber),
      address: String(rawData.address),
    };

    const validationResult = CustomerSchema.safeParse(updatedCustomer);
    if (!validationResult.success) {
      return data({ fieldErrors: formatErrors(validationResult.error) }, { status: 400 });
    }

    const apiResponse = await putCustomer(
      validationResult.data,
      cookie ? { Cookie: cookie } : {}
    );
    
    const setCookie = apiResponse.headers.get("set-cookie");
    return redirect(`/customers/${validationResult.data.email}`, {
      headers: setCookie ? { "Set-Cookie": setCookie } : {},
    });
  } catch (err: any) {
    return data(
      { error: err.message || "システムエラーが発生しました" }, 
      { status: err.status || 500 }
    );
  }
};

export default function CustomerEditPage() {
  const customer = useLoaderData() as Customer;
  const submit = useSubmit();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  const actionData = useActionData<{ fieldErrors?: Record<string, string> }>();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<Customer>({
    resolver: zodResolver(CustomerSchema),
    defaultValues: customer,
    mode: "onBlur",
  });

  useEffect(() => {
    if (actionData?.fieldErrors) {
      Object.entries(actionData.fieldErrors).forEach(([name, message]) => {
        setError(name as keyof Customer, {
          type: "server",
          message: message as string,
        });
      });
    }
  }, [actionData, setError]);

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
