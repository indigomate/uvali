"use client";
import { useEffect, useState } from "react";
import { Checkbox } from "./base/checkbox/checkbox";
import { Button } from "./ui/button";
export function Signup() {
  const [role, setRole] = useState("consumer"),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState("");
  useEffect(() => {
    function syncRole() {
      if (location.hash === "#retailer-access") {
        setRole("merchant");
        setMessage("");
      }
    }
    syncRole();
    window.addEventListener("hashchange", syncRole);
    return () => window.removeEventListener("hashchange", syncRole);
  }, []);
  return (
    <form
      id="retailer-access"
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        setBusy(true);
        setMessage("");
        try {
          const res = await fetch("/api/signup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...Object.fromEntries(new FormData(form)),
              role,
              updates: new FormData(form).get("updates") === "on",
            }),
          });
          const result = await res.json();
          setMessage(result.message);
          if (res.ok) form.reset();
        } catch {
          setMessage("Connection interrupted. Please try again.");
        } finally {
          setBusy(false);
        }
      }}
    >
      <fieldset disabled={busy}>
        <legend>Join early access</legend>
        <label>
          I’m joining as
          <select
            value={role}
            onChange={(e) => {
              setRole(e.target.value);
              setMessage("");
            }}
          >
            <option value="consumer">A shopper</option>
            <option value="merchant">A retailer</option>
          </select>
        </label>
        {role === "merchant" && (
          <label>
            Store name
            <input name="store" required maxLength={120} />
          </label>
        )}
        <label>
          Email address
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
          />
        </label>
        <Checkbox
          name="updates"
          label="Send me occasional Uvali product updates."
          hint="Optional. Receive news about Uvali features and availability."
        />
        <Button type="submit" loading={busy}>
          {busy ? "Submitting…" : "Request early access"}
        </Button>
      </fieldset>
      <p role="status">{message}</p>
    </form>
  );
}

