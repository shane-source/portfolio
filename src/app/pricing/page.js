import ThemeShell from "@/components/home/ThemeShell";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import HomeClosing from "@/components/home/HomeClosing";

export const metadata = {
  title: "Website Prices and FAQ",
  description:
    "Starting prices for business websites, online stores and custom web applications in Kenya, plus answers to common questions.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <ThemeShell>
      <main id="main" className="pb-16 pt-16">
        <Pricing />
        <Faq />
      </main>
      <HomeClosing />
    </ThemeShell>
  );
}
