"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { putCustomerAction } from "@/app/actions/customers"
import  { type Customer, CustomerSchema } from "@/features/customers/types/customer";
import { LoaderCircle } from "lucide-react";

export const CustomerEdit = ({ customer }: { customer: Customer }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<unknown>(null);

  if (error) throw error;

  const {
    register,
    handleSubmit,
    setError: setFieldErrors,
    formState: { errors },
  } = useForm<Customer>({
    resolver: zodResolver(CustomerSchema),
    defaultValues: customer,
    mode: "onBlur",
  });

  const onSubmit = async (data: Customer) => {
    setIsSubmitting(true);
    try {
      const result = await putCustomerAction(data);
      if (result?.errors) {
        Object.entries(result.errors).forEach(([name, message]) => {
          setFieldErrors(name as keyof Customer, {
            type: "server",
            message: message as string,
          });
        });
      }
    } catch (err: any) {
      if (err?.digest?.includes("NEXT_REDIRECT") || err?.message === "NEXT_REDIRECT") {
        throw err;
      }
      setError(err);
    } finally {
      setIsSubmitting(false);
    }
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
                <Button asChild variant="outline" type="button"><Link href={`/customers/${customer.email}`}>Cancel</Link></Button>
              </Field>
            </FieldGroup>
          </fieldset>
        </form>
      </div>
    </>
  );
}
