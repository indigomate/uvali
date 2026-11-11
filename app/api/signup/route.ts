import { z } from "zod";
import { ConfigurationError } from "@/lib/env";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const signupSchema = z
  .object({
    email: z.string().trim().toLowerCase().email().max(254),
    role: z.enum(["consumer", "merchant"]),
    store: z.string().trim().max(120).optional(),
    updates: z.boolean().optional().default(false),
    website: z.string().max(0).optional(),
  })
  .superRefine((value, context) => {
    if (value.role === "merchant" && !value.store) {
      context.addIssue({
        code: "custom",
        path: ["store"],
        message: "A store name is required for retailers.",
      });
    }
  });

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ message: "Invalid request." }, { status: 400 });
  }

  const parsed = signupSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { message: "Check your email and retailer details." },
      { status: 400 },
    );
  }

  if (parsed.data.website) {
    return Response.json({ message: "You’re on the early-access list. Thank you!" });
  }

  try {
    const supabase = createSupabaseAdminClient();
    const { email, role, store, updates } = parsed.data;
    const { error } = await supabase.from("early_access").upsert(
      {
        email,
        role,
        updates,
        store: role === "merchant" ? store : null,
      },
      {
        onConflict: "email,role",
        ignoreDuplicates: true,
      },
    );

    if (error) {
      console.error("Early access insert failed", { code: error.code });
      return Response.json(
        { message: "We could not confirm your signup. Please try again." },
        { status: 503 },
      );
    }

    return Response.json({ message: "You’re on the early-access list. Thank you!" });
  } catch (error) {
    if (!(error instanceof ConfigurationError)) {
      console.error("Early access endpoint failed", error);
    }

    return Response.json(
      {
        message:
          error instanceof ConfigurationError
            ? "Early access signup is awaiting setup. Your details have not been saved."
            : "We could not confirm your signup. Please try again.",
      },
      { status: 503 },
    );
  }
}
