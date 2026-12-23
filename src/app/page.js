import ThemeShell from "@/components/home/ThemeShell";
import HomeHero from "@/components/home/HomeHero";
import QuickView from "@/components/home/QuickView";
import Doors from "@/components/home/Doors";
import FeaturedWork from "@/components/home/FeaturedWork";
import Story from "@/components/home/Story";
import HomeClosing from "@/components/home/HomeClosing";

// The home page: hero, the 30-second version, the four doors, featured work, my story,
// then the closing panel with the footer.
// Each door opens its own page (src/app/[door]/page.js). Pricing and FAQ live on /pricing.
export default function HomePage() {
  return (
    <ThemeShell>
      <main id="main">
        <HomeHero />
        <QuickView />
        <Doors />
        <FeaturedWork />
        <Story />
      </main>
      <HomeClosing />
    </ThemeShell>
  );
}
