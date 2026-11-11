import { SignIn } from "@clerk/nextjs";
import { isClerkConfigured } from "@/lib/env";

export default function SignInPage() {
  if (!isClerkConfigured()) {
    return <AuthSetupMessage />;
  }

  return (
    <main className="auth-page">
      <SignIn routing="path" path="/sign-in" />
    </main>
  );
}

function AuthSetupMessage() {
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
