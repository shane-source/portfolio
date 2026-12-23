"use client";

import { useState } from "react";
import { track } from "../Analytics";
import { site, websiteTypes, budgetRanges } from "@/data/site";

const field =
  "mt-1 w-full rounded-xl border border-line bg-canvas px-4 py-3 text-base text-fg outline-none transition placeholder:text-muted focus:border-fg focus:ring-2 focus:ring-fg/10";

const ROLE_TYPES = ["Full-time", "Contract", "Part-time", "Freelance"];
const WORK_MODES = ["Remote", "Hybrid", "On-site in Nairobi", "On-site elsewhere"];

/**
 * One form, two versions:
 *  mode="hire"    for recruiters and companies with a job
 *  mode="project" for businesses that want something built
 * Messages are sent with Web3Forms once NEXT_PUBLIC_WEB3FORMS_KEY is set on your host.
 */
export default function QuoteForm({ mode = "project", bare = false }) {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [message, setMessage] = useState("");
  const hire = mode === "hire";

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
    data.append("subject", hire ? "Job opportunity from your portfolio" : "New project enquiry from your portfolio");
    data.append("from_name", "Portfolio website");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      track("generate_lead", hire ? { lead_type: "hiring", role_type: data.get("role_type") || "" } : { lead_type: "project", website_type: data.get("website_type") || "", budget: data.get("budget") || "" });
      setStatus("success");
      setMessage(hire ? "Thank you. I have your message and will reply within a day." : "Thank you. Your message is in, and I will reply within a day.");
      form.reset();
    } catch {
      setStatus("error");
      setMessage(`The message could not be sent. Please email ${site.email} or use WhatsApp.`);
    }
  }

  return (
    <form onSubmit={onSubmit} className={bare ? "rounded-2xl bg-surface p-5 sm:p-6" : "rounded-3xl border border-line bg-surface p-6 shadow-xl sm:p-8"}>
      {!bare && <h3 className="font-serif text-2xl font-semibold tracking-tight">{hire ? "Tell me about the role" : "Request a quote"}</h3>}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <input type="hidden" name="enquiry_type" value={hire ? "Hiring" : "Project"} />
      <div className={`${bare ? "" : "mt-6 "}grid gap-4 sm:grid-cols-2`}>
        <label className="block text-sm font-medium">
          Your name *
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block text-sm font-medium">
          {hire ? "Company *" : "Business name"}
          <input name={hire ? "company" : "business"} required={hire} autoComplete="organization" className={field} />
        </label>
        <label className="block text-sm font-medium">
          Email *
          <input type="email" name="email" required autoComplete="email" className={field} />
        </label>
        <label className="block text-sm font-medium">
          {hire ? "Phone (optional)" : "Phone or WhatsApp *"}
          <input type="tel" name="phone" required={!hire} autoComplete="tel" className={field} />
        </label>

        {hire ? (
          <>
            <label className="block text-sm font-medium sm:col-span-2">
              Role title *
              <input name="role_title" required placeholder="e.g. Android Developer, Full-Stack Engineer" className={field} />
            </label>
            <label className="block text-sm font-medium">
              Type of role
              <select name="role_type" defaultValue="Full-time" className={field}>
                {ROLE_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
            <label className="block text-sm font-medium">
              Where
              <select name="work_mode" defaultValue="Remote" className={field}>
                {WORK_MODES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
          </>
        ) : (
          <>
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
          </>
        )}
      </div>
      <label className="mt-4 block text-sm font-medium">
        {hire ? "Anything else? (link to the job post, salary range, next steps)" : "Tell me about the project *"}
        <textarea
          name="message"
          rows={4}
          required={!hire}
          className={field}
          placeholder={hire ? "Paste the job link or a short description." : "What does your business do, and what should this help you achieve?"}
        />
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 w-full rounded-full bg-fg px-6 py-3 font-semibold text-canvas transition hover:opacity-90 disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : hire ? "Send" : "Send my request"}
      </button>
      <p role="status" aria-live="polite" className={`mt-3 text-sm ${status === "success" ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
        {message}
      </p>
    </form>
  );
}
