import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Link, redirect, useNavigation, useSubmit } from "react-router";
import { z } from "zod";
import { authApi } from "~/api/modules/auth";
import { AuthModal } from "~/components/auth/AuthModal";
import { AlertMessage } from "~/components/ui/AlertMessage";
import { Checkbox } from "~/components/ui/Checkbox";
import { FormField } from "~/components/ui/FormField";
import { SubmitButton } from "~/components/ui/SubmitButton";
import { LINK_INK_CLASS } from "~/components/ui/classes";
import { useActionError } from "~/hooks/useActionError";
import { registerInitSchema, registerSchema } from "~/validators/auth-validator";
import { getPageBase } from "~/util/page-base";
import { pageTitle } from "~/util/page-title";
import type { Route } from "./+types/register";

export function meta({}: Route.MetaArgs) {
  return [{ title: pageTitle("Criar conta") }];
}

export async function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url);
  const candidate = url.searchParams.get("username") ?? "";
  const parsed = registerSchema.shape.username.safeParse(candidate);
  return {
    initialUsername: parsed.success ? parsed.data : "",
    pageBase: getPageBase(request),
  };
}

export async function action({ request }: Route.ActionArgs) {
  const url = new URL(request.url);
  const candidate = url.searchParams.get("username") ?? "";
  const parsedUsername = registerSchema.shape.username.safeParse(candidate);

  const formData = await request.formData();
  const parsed = registerInitSchema.safeParse({
    email: String(formData.get("email") ?? ""),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const result = await authApi.registerInit(parsed.data);
  if (!result.success) {
    return { error: result.error.message };
  }

  const params = new URLSearchParams({ email: parsed.data.email });
  if (parsedUsername.success) params.set("username", parsedUsername.data);

  return redirect(`/auth/verify-email?${params.toString()}`);
}

const registerFormSchema = registerInitSchema.extend({
  acceptedTerms: z.boolean().refine((v) => v, {
    message:
      "Aceite os Termos de Uso e a Política de Privacidade para continuar",
  }),
});

type RegisterFormValues = z.infer<typeof registerFormSchema>;

export default function Register({ loaderData, actionData }: Route.ComponentProps) {
  const { initialUsername, pageBase } = loaderData;
  const submit = useSubmit();
  const navigation = useNavigation();
  const loading = navigation.state === "submitting";
  const [apiError, clearApiError] = useActionError(actionData);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: { email: "", acceptedTerms: false },
  });

  const onSubmit = (data: RegisterFormValues) => {
    clearApiError();
    const formData = new FormData();
    formData.append("email", data.email);
    submit(formData, { method: "post" });
  };

  return (
    <AuthModal
      title="Comece a receber em minutos"
      lede="Informe seu e-mail para receber o código de confirmação."
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        onChange={() => clearApiError()}
        className="space-y-6"
      >
        {apiError && <AlertMessage variant="error" message={apiError} />}

        {initialUsername && (
          <div className="flex flex-col gap-1.5">
            <span className="text-[13px] font-medium text-ink/60">
              Sua página
            </span>
            <div className="flex min-w-0 items-center rounded-full bg-field px-4 py-2.5 text-sm font-medium">
              <span className="shrink-0 text-muted">{pageBase}</span>
              <span className="truncate text-ink">{initialUsername}</span>
            </div>
          </div>
        )}

        <FormField
          label="E-mail"
          {...register("email")}
          type="email"
          error={errors.email?.message}
          icon="letter"
          placeholder="email@email.com"
          disabled={loading}
          autoFocus
        />

        <label
          className={`flex cursor-pointer items-start gap-2.5 text-xs font-medium leading-5 ${
            errors.acceptedTerms
              ? "animate-[shake_0.4s_ease-in-out] text-error-solid"
              : "text-ink/50"
          }`}
        >
          <Controller
            control={control}
            name="acceptedTerms"
            render={({ field }) => (
              <Checkbox
                checked={field.value}
                onCheckedChange={field.onChange}
                disabled={loading}
                invalid={!!errors.acceptedTerms}
              />
            )}
          />
          <span>
            Aceito os{" "}
            <Link
              to="/termos"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="underline underline-offset-2"
            >
              Termos de Uso
            </Link>{" "}
            e a{" "}
            <Link
              to="/privacidade"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="underline underline-offset-2"
            >
              Política de Privacidade
            </Link>
            .
          </span>
        </label>

        <SubmitButton loading={loading}>
          Continuar
        </SubmitButton>

        <p className="text-center text-sm font-medium text-ink/40">
          Já tem uma conta?{" "}
          <Link to="/auth/login" className={LINK_INK_CLASS}>
            Entre aqui
          </Link>
        </p>
      </form>
    </AuthModal>
  );
}
