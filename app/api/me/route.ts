import { requireUserId, authorizationResponse } from "@/lib/auth/authorization";
import { ConfigurationError } from "@/lib/env";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  try {
    const userId = await requireUserId();
    const supabase = createSupabaseAdminClient();

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .upsert({ clerk_user_id: userId }, { onConflict: "clerk_user_id" })
      .select(
        "clerk_user_id,email,display_name,avatar_url,default_market_id,created_at,updated_at",
      )
      .single();

    if (profileError) {
      throw new Error(`Could not load the user profile: ${profileError.code}`);
    }

    const { data: memberships, error: membershipError } = await supabase
      .from("retailer_members")
      .select("retailer_id,role,status,created_at")
      .eq("clerk_user_id", userId)
      .eq("status", "active");

    if (membershipError) {
      throw new Error(
        `Could not load retailer memberships: ${membershipError.code}`,
      );
    }

    return Response.json({ profile, memberships });
  } catch (error) {
    const denied = authorizationResponse(error);
    if (denied) return denied;

    if (error instanceof ConfigurationError) {
      return Response.json({ error: error.message }, { status: 503 });
    }

    console.error("Account endpoint failed", error);
    return Response.json({ error: "Could not load the account." }, { status: 500 });
  }
}
