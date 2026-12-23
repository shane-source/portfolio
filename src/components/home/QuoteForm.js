"use client";

import { useState } from "react";
import { track } from "../Analytics";
import { site, websiteTypes, budgetRanges } from "@/data/site";

const field =
  "mt-1 w-full rounded-xl border border-line bg-canvas px-4 py-3 text-base text-fg outline-none transition placeholder:text-muted focus:border-fg focus:ring-2 focus:ring-fg/10";

/** The quote request form. It sends through Web3Forms once NEXT_PUBLIC_WEB3FORMS_KEY is set. */
export default function QuoteForm({ bare = false }) {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [message, setMessage] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return; // hidden field that only bots fill in

    const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!key) {
      setStatus("error");
      setMessage(`The form is not connected yet. Please email ${site.email} or message me on WhatsApp.`);
      return;
    }
    setStatus("sending");
    setMessage("");
    data.append("access_key", key);
    data.append("subject", "New project enquiry from your portfolio");
    data.append("from_name", "Portfolio website");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      track("generate_lead", { website_type: data.get("website_type") || "", budget: data.get("budget") || "" });
      setStatus("success");
      setMessage("Thank you. Your message is in, and I will reply within a day.");
      form.reset();
    } catch {
      setStatus("error");
      setMessage(`The message could not be sent. Please email ${site.email} or use WhatsApp.`);
    }
  }

  return (
    <form onSubmit={onSubmit} className={bare ? "rounded-2xl bg-surface p-5 sm:p-6" : "rounded-3xl border border-line bg-surface p-6 shadow-xl sm:p-8"}>
      {!bare && <h3 className="font-serif text-2xl font-semibold tracking-tight">Request a quote</h3>}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className={`${bare ? "" : "mt-6 "}grid gap-4 sm:grid-cols-2`}>
        <label className="block text-sm font-medium">
          Your name *
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block text-sm font-medium">
          Business name
          <input name="business" autoComplete="organization" className={field} />
        </label>
        <label className="block text-sm font-medium">
          Email *
          <input type="email" name="email" required autoComplete="email" className={field} />
        </label>
        <label className="block text-sm font-medium">
          Phone or WhatsApp *
          <input type="tel" name="phone" required autoComplete="tel" className={field} />
        </label>
        <label className="block text-sm font-medium">
          What do you need? *
          <select name="website_type" required defaultValue="" className={field}>
            <option value="" disabled>Choose one</option>
            {websiteTypes.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label className="block text-sm font-medium">
          Budget
          <select name="budget" defaultValue="" className={field}>
            <option value="">Choose a range</option>
            {budgetRanges.map((b) => <option key={b}>{b}</option>)}
          </select>
        </label>
      </div>
      <label className="mt-4 block text-sm font-medium">
        Tell me about the project *
        <textarea
          name="message"
          rows={4}
          required
          className={field}
          placeholder="What does your business do, and what should this help you achieve?"
        />
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 w-full rounded-full bg-fg px-6 py-3 font-semibold text-canvas transition hover:opacity-90 disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send my request"}
      </button>
      <p role="status" aria-live="polite" className={`mt-3 text-sm ${status === "success" ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
        {message}
      </p>
    </form>
  );
}
