import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { isClerkConfigured, isSupabaseConfigured } from "@/lib/env";

export default async function DashboardPage() {
  if (!isClerkConfigured()) {
    return (
      <main className="auth-page">
        <div className="auth-setup">
          <strong>Connect Clerk to open the Uvali dashboard.</strong>
          <p>The required environment variables are listed in .env.example.</p>
          <a href="/">Return to Uvali</a>
        </div>
      </main>
    );
  }

  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const user = await currentUser();
  const name = user?.firstName || user?.username || "there";

  return (
    <main className="auth-page">
      <div className="auth-setup">
        <strong>Welcome, {name}.</strong>
        <p>
          Your Clerk session is active. Supabase is{" "}
          {isSupabaseConfigured() ? "connected" : "awaiting configuration"}.
        </p>
        <a href="/api/me">Check the protected account endpoint</a>
      </div>
    </main>
  );
}
