import Button from "./Button";
import { whatsappLink } from "@/data/site";

/** Reusable call-to-action banner. Change the text with props wherever you use it. */
export default function CtaBand({
  title = "Ready to talk about your website?",
  text = "Tell me about your business and I will reply with a clear plan and a written quote.",
  primary = "Get a Free Quote",
}) {
  return (
    <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl bg-brand-light p-8 sm:flex-row sm:items-center sm:p-10">
      <div className="max-w-xl">
        <h3 className="font-serif text-2xl font-semibold">{title}</h3>
        <p className="mt-2 text-slate-600">{text}</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button href="/#contact">{primary}</Button>
        <Button href={whatsappLink()} variant="secondary">Chat on WhatsApp</Button>
      </div>
    </div>
  );
}
