import { redirect } from "react-router";
import { authApi } from "~/api/modules/auth";
import { registerSchema } from "~/validators/auth-validator";
import type { Route } from "./+types/landing-index";

// Rota índice da landing: existe para o form de username (`action="?index"`)
// ter um action próprio, sem o qual o submit resolve para o root.
export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const parsed = registerSchema.shape.username.safeParse(
    String(formData.get("username") ?? ""),
  );

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0].message,
      username: String(formData.get("username") ?? ""),
    };
  }

  const result = await authApi.validateUsername(parsed.data);
  if (!result.success) {
    return { error: result.error.message, username: parsed.data };
  }

  return redirect(`/auth/register?username=${encodeURIComponent(parsed.data)}`);
}

export default function LandingIndex() {
  return null;
}
