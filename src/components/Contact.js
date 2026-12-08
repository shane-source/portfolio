"use client";

import { useState } from "react";
import Button from "./Button";
import Icon from "./Icon";
import { track } from "./Analytics";
import { site, websiteTypes, budgetRanges, whatsappLink } from "@/data/site";

const field =
  "mt-1 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";

export default function Contact() {
  // status: idle | sending | success | error
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: real people never see or fill this field, bots do.
    if (data.get("botcheck")) return;

    const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!key) {
      setStatus("error");
      setMessage(
        `The form is not connected yet. Please email ${site.email} or message me on WhatsApp.`
      );
      return;
    }

    setStatus("sending");
    setMessage("");
    data.append("access_key", key);
    data.append("subject", "New website enquiry from your portfolio");
    data.append("from_name", "Portfolio website");

    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (json.success) {
        track("generate_lead", { website_type: data.get("website_type") || "", budget: data.get("budget") || "" });
        setStatus("success");
        setMessage("Thank you! I have received your message and will reply within 24 hours.");
        form.reset();
      } else {
        throw new Error(json.message || "Something went wrong");
      }
    } catch {
      setStatus("error");
      setMessage(`Sorry, the message could not be sent. Please email ${site.email} or use WhatsApp.`);
    }
  }

  return (
    <section id="contact" className="section bg-ink text-white" aria-labelledby="contact-title">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="eyebrow !text-gold">Get a free quote</p>
          <h2 id="contact-title" className="h2 !text-white">{"Let's build your website."}</h2>
          <p className="lead !text-slate-300">
            Tell me about your business and what you need. I reply within 24 hours with next steps
            and a clear written quote.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Button href={whatsappLink()} variant="whatsapp">
              <Icon name="whatsapp" className="h-5 w-5" /> WhatsApp me
            </Button>
            <Button href={`mailto:${site.email}`} variant="light">
              <Icon name="mail" className="h-5 w-5" /> {site.email}
            </Button>
            <Button href={`tel:${site.phoneRaw}`} variant="light">
              <Icon name="phone" className="h-5 w-5" /> Call {site.phone}
            </Button>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-slate-400">
            <Icon name="pin" className="h-4 w-4" /> Based in {site.location}. Working with clients worldwide.
          </p>
        </div>

        <form onSubmit={onSubmit} className="rounded-3xl bg-white p-6 text-ink sm:p-8" noValidate={false}>
          <h3 className="font-serif text-2xl font-semibold">Request a Quote</h3>

          {/* Honeypot field (hidden from people) */}
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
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
              Phone / WhatsApp *
              <input type="tel" name="phone" required autoComplete="tel" className={field} />
            </label>
            <label className="block text-sm font-medium">
              Type of website *
              <select name="website_type" required defaultValue="" className={field}>
                <option value="" disabled>Select one</option>
                {websiteTypes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-medium">
              Estimated budget
              <select name="budget" defaultValue="" className={field}>
                <option value="">Select a range</option>
                {budgetRanges.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </label>
          </div>

          <label className="mt-4 block text-sm font-medium">
            Tell me about your project *
            <textarea name="message" rows={5} required className={field} placeholder="What does your business do, and what should the website help you achieve?" />
          </label>

          <Button type="submit" className="mt-6 w-full" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Request a Quote"}
          </Button>

          <p role="status" aria-live="polite" className={`mt-4 text-sm ${status === "success" ? "text-brand" : "text-red-600"}`}>
            {message}
          </p>
        </form>
      </div>
    </section>
  );
}
