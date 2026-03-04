"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field"
import { postLogin } from "@/features/auth/api/auth";
import  { type User, UserSchema } from "@/features/auth/types/user";
import { LoaderCircle } from "lucide-react";

export const Login = () => {
  const { login } = useAuth();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<User>({
    resolver: zodResolver(UserSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data: User) => {
    setIsSubmitting(true);
    setErrorMessage(null);
    
    try {
      await postLogin(data);
      login({ username: data.username });
      router.replace("/customers");
    } catch (error) {
      setErrorMessage("認証に失敗しました");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <h1 id="page-title" className="text-3xl font-bold text-center text-gray-800 mb-6">Login</h1>
      <div className="w-full max-w-md">
        <form onSubmit={handleSubmit(onSubmit)}>
          <fieldset disabled={isSubmitting} className="contents">
            <FieldGroup>
              <FieldSet>
                <Field>
                  <FieldLabel>UserName</FieldLabel>
                  <Input {...register("username")} />
                  <p className="text-red-500 text-sm">{errors.username?.message}</p>
                </Field>
                <Field>
                  <FieldLabel>Password</FieldLabel>
                  <Input {...register("password")} type="password" />
                  <p className="text-red-500 text-sm">{errors.password?.message}</p>
                </Field>
              </FieldSet>
              <Field orientation="horizontal">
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
              </Field>
            </FieldGroup>
          </fieldset>
        </form>
      </div>
    </>
  );
}