import { useState, type FormEvent } from "react";
import { profile } from "../data/profile";

const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;
const field = "mt-1 w-full rounded-md border border-line bg-paper px-3 py-2.5 text-base";

export function ContactForm() {
  const [status, setStatus] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (!endpoint) {
      const body = `${data.get("message")}\n\n${data.get("name")} (${data.get("email")})`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Portfolio enquiry")}&body=${encodeURIComponent(body)}`;
      setStatus(`Your email app should open. If it does not, write to ${profile.email}.`);
      return;
    }
    setStatus("Sending…");
    try {
      const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("Thank you. Your message was sent.");
    } catch {
      setStatus(`The message was not sent. Please email ${profile.email}.`);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold">Name<input className={field} name="name" required autoComplete="name" /></label>
        <label className="text-sm font-semibold">Email<input className={field} name="email" type="email" required autoComplete="email" /></label>
      </div>
      <label className="block text-sm font-semibold">Message<textarea className={field} name="message" rows={5} required /></label>
      <button className="btn btn-solid" type="submit">Send message</button>
      <p role="status" className="text-sm text-muted">{status}</p>
    </form>
  );
}
