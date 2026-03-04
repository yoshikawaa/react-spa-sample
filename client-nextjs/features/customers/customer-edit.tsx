"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { getCustomer, putCustomer } from "@/features/customers/api/customers";
import  { type Customer, CustomerSchema } from "@/features/customers/types/customer";
import { LoaderCircle } from "lucide-react";

export const CustomerEdit = ({ email }: { email: string }) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<unknown>(null);

  if (error) throw error;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Customer>({
    resolver: zodResolver(CustomerSchema),
    mode: "onBlur",
  });

  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        const data = await getCustomer({ email });
        reset(data);
      } catch (err) {
        setError(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCustomer();
  }, [email, reset]);

  const onSubmit = async (data: Customer) => {
    setIsSubmitting(true);
    try {
      await putCustomer({ customer: data });
      router.push(`/customers/${data.email}`);
      router.refresh();
    } catch (err) {
      setError(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return <div className="flex justify-center"><LoaderCircle className="animate-spin" /></div>;
  }

  return (
    <>
      <h1 id="page-title" className="text-3xl font-bold text-center text-gray-800 mb-6">Edit Customer</h1>
      <div className="w-full max-w-md">
        <form onSubmit={handleSubmit(onSubmit)}>
          <fieldset disabled={isSubmitting} className="contents">
            <FieldGroup>
              <FieldSet>
                <FieldLegend>Email</FieldLegend>
                <FieldDescription>{email}</FieldDescription>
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
                <Button asChild variant="outline" type="button"><Link href={`/customers/${email}`}>Cancel</Link></Button>
              </Field>
            </FieldGroup>
          </fieldset>
        </form>
      </div>
    </>
  );
}
