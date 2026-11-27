"use client";

import { useState, type FormEvent } from "react";
import { previewHostMessage, publicPath } from "@/lib/publicPath";

export function ContactForm() {
  const [sent, setSent] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch(publicPath("/api/enquiry"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(form.entries())),
    });
    const data = (await response.json().catch(() => ({}))) as { error?: string; id?: string };
    setBusy(false);
    if (!response.ok || !data.id) {
      setError(response.status === 404 ? previewHostMessage : data.error || "Could not save the note.");
      return;
    }
    setSent(data.id);
    event.currentTarget.reset();
  }

  if (sent) {
    return (
      <div className="empty">
        <h2>Note saved</h2>
        <p>Reference {sent}. The studio can read it from the desk.</p>
      </div>
    );
  }

  return (
    <form className="stack" onSubmit={onSubmit}>
      <label>
        Name
        <input name="name" required />
      </label>
      <label>
        Mobile
        <input name="phone" required inputMode="numeric" />
      </label>
      <label>
        Email
        <input name="email" type="email" required />
      </label>
      <label>
        Message
        <textarea name="message" required rows={5} />
      </label>
      {error && (
        <p className="alert" role="alert">
          {error}
        </p>
      )}
      <button className="btn ink" type="submit" disabled={busy}>
        {busy ? "Sending…" : "Send to the studio"}
      </button>
    </form>
  );
}
