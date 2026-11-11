import { verifyWebhook } from "@clerk/nextjs/webhooks";
import type { NextRequest } from "next/server";
import { ConfigurationError, isClerkWebhookConfigured } from "@/lib/env";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export async function POST(request: NextRequest) {
  if (!isClerkWebhookConfigured()) {
    return Response.json(
      { error: "Clerk webhook signing is not configured." },
      { status: 503 },
    );
  }

  let event: Awaited<ReturnType<typeof verifyWebhook>>;

  try {
    event = await verifyWebhook(request);
  } catch {
    console.warn("Clerk webhook signature rejected");
    return Response.json({ error: "Invalid webhook." }, { status: 400 });
  }

  try {
    const supabase = createSupabaseAdminClient();

    if (event.type === "user.created" || event.type === "user.updated") {
      const user = event.data;
      const primaryEmail = user.email_addresses.find(
        ({ id }) => id === user.primary_email_address_id,
      )?.email_address;
      const displayName =
        [user.first_name, user.last_name].filter(Boolean).join(" ") || null;

      const { error } = await supabase.from("profiles").upsert(
        {
          clerk_user_id: user.id,
          email: primaryEmail?.toLowerCase() ?? null,
          display_name: displayName,
          avatar_url: user.image_url || null,
          last_synced_at: new Date().toISOString(),
        },
        { onConflict: "clerk_user_id" },
      );

      if (error) {
        throw new Error(`Could not synchronize the Clerk user: ${error.code}`);
      }
    }

    if (event.type === "user.deleted" && event.data.id) {
      const { error } = await supabase
        .from("profiles")
        .delete()
        .eq("clerk_user_id", event.data.id);

      if (error) {
        throw new Error(`Could not remove the Clerk user: ${error.code}`);
      }
    }

    return Response.json({ received: true });
  } catch (error) {
    if (error instanceof ConfigurationError) {
      return Response.json({ error: error.message }, { status: 503 });
    }

    console.error("Clerk webhook processing failed", error);
    return Response.json(
      { error: "Webhook processing failed." },
      { status: 500 },
    );
  }
}
