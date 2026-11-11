import "server-only";

import { auth } from "@clerk/nextjs/server";
import { ConfigurationError, isClerkConfigured } from "@/lib/env";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export type RetailerRole = "owner" | "admin" | "editor" | "viewer";

export class AuthorizationError extends Error {
  constructor(
    message: string,
    public readonly status: 401 | 403 = 403,
  ) {
    super(message);
    this.name = "AuthorizationError";
  }
}

export async function requireUserId() {
  if (!isClerkConfigured()) {
    throw new ConfigurationError("Clerk");
  }

  const { userId } = await auth();

  if (!userId) {
    throw new AuthorizationError("Authentication required.", 401);
  }

  return userId;
}

export async function requireRetailerRole(
  retailerId: string,
  allowedRoles: readonly RetailerRole[],
) {
  const userId = await requireUserId();
  const supabase = createSupabaseAdminClient();
  const { data, error } = await supabase
    .from("retailer_members")
    .select("role,status")
    .eq("retailer_id", retailerId)
    .eq("clerk_user_id", userId)
    .maybeSingle();

  if (error) {
    throw new Error(`Could not verify retailer membership: ${error.code}`);
  }

  if (
    !data ||
    data.status !== "active" ||
    !allowedRoles.includes(data.role as RetailerRole)
  ) {
    throw new AuthorizationError("You do not have access to this retailer.");
  }

  return { userId, role: data.role as RetailerRole };
}

export function authorizationResponse(error: unknown) {
  if (error instanceof AuthorizationError) {
    return Response.json({ error: error.message }, { status: error.status });
  }

  return null;
}
