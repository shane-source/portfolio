import ThemeShell from "@/components/home/ThemeShell";
import HomeHero from "@/components/home/HomeHero";
import Doors from "@/components/home/Doors";
import Story from "@/components/home/Story";
import HomeClosing from "@/components/home/HomeClosing";

// The home page: hero, the four doors, my story, then the closing panel with the footer.
// Each door opens its own page (src/app/[door]/page.js). Pricing and FAQ live on /pricing.
export default function HomePage() {
  return (
    <ThemeShell>
      <main id="main">
        <HomeHero />
        <Doors />
        <Story />
      </main>
      <HomeClosing />
    </ThemeShell>
  );
}
