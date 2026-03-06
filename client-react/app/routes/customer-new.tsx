import { useEffect } from "react";
import { useSubmit, useNavigation, Link, redirect, data, useActionData, type ActionFunctionArgs } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { formatErrors } from "@/components/utils/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field"
import { postCustomer } from "@/features/customers/api/customers";
import  { type Customer, CustomerSchema } from "@/features/customers/types/customer";
import { LoaderCircle } from "lucide-react";

export const action = async ({ request }: ActionFunctionArgs) => {
  const formData = await request.formData();
  const rawData = Object.fromEntries(formData);
  
  const validationResult = CustomerSchema.safeParse(rawData);
  if (!validationResult.success) {
    return data({ fieldErrors: formatErrors(validationResult.error) }, { status: 400 });
  }

  const cookie = request.headers.get("Cookie");
  try {
    const apiResponse = await postCustomer(
      validationResult.data,
      cookie ? { Cookie: cookie } : {}
    );
    
    const setCookie = apiResponse.headers.get("set-cookie");
    return redirect("/customers", {
      headers: setCookie ? { "Set-Cookie": setCookie } : {},
    });
  } catch (err: any) {
    return data(
      { error: err.message || "システムエラーが発生しました" }, 
      { status: err.status || 500 }
    );
  }
};


export default function CustomerNewPage() {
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
    defaultValues: {
      registrationDate: new Date().toISOString().split("T")[0],
      role: "USER" as any
    },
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