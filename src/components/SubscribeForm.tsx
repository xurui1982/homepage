"use client";

import { useState } from "react";

export default function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setState("loading");
    try {
      await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      setState("success");
      setEmail("");
    } catch {
      setState("error");
    }
  }

  return (
    <div className="subscribe-box">
      <p className="subscribe-text">
        Get notified when I publish something new. No spam.
      </p>
      {state === "success" ? (
        <p className="subscribe-success">Thanks for subscribing!</p>
      ) : (
        <form onSubmit={handleSubmit} className="subscribe-form">
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="subscribe-input"
          />
          <button
            type="submit"
            disabled={state === "loading"}
            className="subscribe-button"
          >
            {state === "loading" ? "..." : "Subscribe"}
          </button>
        </form>
      )}
      {state === "error" && (
        <p className="subscribe-error">Something went wrong. Try again.</p>
      )}
    </div>
  );
}
