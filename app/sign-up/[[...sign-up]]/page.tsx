import { SignUp } from "@clerk/nextjs";
import { isClerkConfigured } from "@/lib/env";

export default function SignUpPage() {
  if (!isClerkConfigured()) {
    return (
      <main className="auth-page">
        <div className="auth-setup">
          <strong>Authentication is awaiting setup.</strong>
          <p>Add the Clerk keys from .env.example, then restart the app.</p>
          <a href="/">Return to Uvali</a>
        </div>
      </main>
    );
  }

  return (
    <main className="auth-page">
      <SignUp routing="path" path="/sign-up" />
    </main>
  );
}
