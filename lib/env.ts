import "server-only";

import { z } from "zod";

const supabaseServerSchema = z.object({
  SUPABASE_URL: z.url(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(20),
});

export type SupabaseServerEnv = z.infer<typeof supabaseServerSchema>;

export class ConfigurationError extends Error {
  constructor(service: string) {
    super(`${service} is not configured.`);
    this.name = "ConfigurationError";
  }
}

export function getSupabaseServerEnv(): SupabaseServerEnv {
  const result = supabaseServerSchema.safeParse(process.env);

  if (!result.success) {
    throw new ConfigurationError("Supabase");
  }

  return result.data;
}

export function isSupabaseConfigured() {
  return supabaseServerSchema.safeParse(process.env).success;
}

export function isClerkConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY &&
      process.env.CLERK_SECRET_KEY,
  );
}

export function isClerkWebhookConfigured() {
  return Boolean(process.env.CLERK_WEBHOOK_SIGNING_SECRET);
}
