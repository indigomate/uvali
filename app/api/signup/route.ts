export async function POST(req: Request) {
  const reply = (message: string, status: number) =>
    Response.json({ message }, { status });
  let data;
  try {
    data = await req.json();
  } catch {
    return reply("Invalid request.", 400);
  }
  const email =
    typeof data?.email === "string" ? data.email.trim().toLowerCase() : "";
  const role = data?.role;
  if (data?.updates !== undefined && typeof data.updates !== "boolean")
    return reply("Invalid updates preference.", 400);
  const updates = data?.updates === true;
  const store = typeof data?.store === "string" ? data.store.trim() : "";
  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    !["consumer", "merchant"].includes(role) ||
    (role === "merchant" && (!store || store.length > 120))
  )
    return reply("Check your email and retailer details.", 400);
  const url = process.env.SUPABASE_URL,
    key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key)
    return reply(
      "Early access signup is awaiting setup. Your details have not been saved.",
      503,
    );
  try {
    const res = await fetch(
      url + "/rest/v1/early_access?on_conflict=email,role",
      {
        method: "POST",
        headers: {
          apikey: key,
          Authorization: "Bearer " + key,
          "Content-Type": "application/json",
          Prefer: "resolution=ignore-duplicates,return=minimal",
        },
        body: JSON.stringify({
          email,
          role,
          updates,
          store: role === "merchant" ? store : null,
        }),
        signal: AbortSignal.timeout(8000),
      },
    );
    if (res.ok)
      return reply("You’re on the early-access list. Thank you!", 200);
  } catch {}
  return reply("We could not confirm your signup. Please try again.", 503);
}
