import Button from "./Button";
import Icon from "./Icon";

function formatPrice(plan, currency) {
  const amount = currency === "KES" ? plan.kes : plan.usd;
  if (amount == null) return null;
  return `${currency === "KES" ? "KES" : "USD"} ${amount.toLocaleString("en-US")}`;
}

export default function PricingCard({ plan, currency }) {
  const price = formatPrice(plan, currency);
  return (
    <article
      className={`relative flex flex-col rounded-3xl border p-8 ${
        plan.featured ? "border-brand bg-white shadow-xl shadow-brand/10" : "border-slate-200 bg-white"
      }`}
    >
      {plan.featured && (
        <span className="absolute -top-3 left-8 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">
          Most popular
        </span>
      )}
      <h3 className="font-serif text-2xl font-semibold">{plan.name}</h3>
      <p className="mt-2 min-h-[3rem] text-slate-600">{plan.description}</p>
      <div className="mt-6">
        {price ? (
          <>
            <p className="text-sm text-slate-500">Starting from</p>
            <p className="text-3xl font-semibold">{price}</p>
          </>
        ) : (
          <>
            <p className="text-sm text-slate-500">Pricing</p>
            <p className="text-3xl font-semibold">{"Let's talk"}</p>
          </>
        )}
      </div>
      <ul className="mt-6 flex-1 space-y-3">
        {plan.features.map((f) => (
          <li key={f} className="flex gap-3 text-slate-700">
            <Icon name="check" className="mt-0.5 h-5 w-5 flex-none text-brand" />
            {f}
          </li>
        ))}
      </ul>
      <Button href="/#contact" variant={plan.featured ? "primary" : "dark"} className="mt-8 w-full">
        {plan.cta}
      </Button>
    </article>
  );
}
