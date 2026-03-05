import { useEffect } from "react";
import { useSubmit, useNavigation, useActionData, useNavigate, type ActionFunctionArgs, data } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field"
import { postLogin } from "@/features/auth/api/auth";
import  { type User, UserSchema } from "@/features/auth/types/user";
import { LoaderCircle } from "lucide-react";

export const action = async ({ request }: ActionFunctionArgs) => {
  const formData = await request.formData();
  const rawData = Object.fromEntries(formData);

  const validationResult = UserSchema.safeParse(rawData);
  if (!validationResult.success) {
    return { success: false, error: "入力内容が正しくありません" };
  }

  try {
    const apiResponse = await postLogin(validationResult.data);
    const setCookie = apiResponse.headers.get("set-cookie");

    return data(
      { success: true, username: validationResult.data.username },
      {
        headers: setCookie ? { "Set-Cookie": setCookie } : {},
      }
    );
  } catch (error) {
    return { success: false, error: "認証に失敗しました" };
  }
};

export default function LoginPage() {
  const submit = useSubmit();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  const actionData = useActionData() as { success: boolean; username?: string };
  const { login } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<User>({
    resolver: zodResolver(UserSchema),
    mode: "onBlur",
  });

  const onSubmit = (data: User) => {
    submit(data as any, { method: "post" });
  };

  useEffect(() => {
    if (navigation.state === "idle" && actionData?.success) {
      login({ username: actionData.username || "" });
      navigate("/customers", { replace: true });
    }
  }, [navigation.state, actionData]);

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