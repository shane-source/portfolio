import { notFound } from "next/navigation";
import ThemeShell from "@/components/home/ThemeShell";
import DoorRoom from "@/components/home/DoorRoom";
import { doors, projects } from "@/data/site";

// One page per door: /web-development, /app-development, /business-systems, /data-dashboards.
// Any other address gives the normal "page not found".
export const dynamicParams = false;

export function generateStaticParams() {
  return doors.map((d) => ({ door: d.slug }));
}

export async function generateMetadata({ params }) {
  const { door: slug } = await params;
  const door = doors.find((d) => d.slug === slug);
  if (!door) return {};
  return {
    title: `${door.title} in Nairobi, Kenya`,
    description: door.intro,
    alternates: { canonical: `/${door.slug}` },
  };
}

export default async function DoorPage({ params }) {
  const { door: slug } = await params;
  const door = doors.find((d) => d.slug === slug);
  if (!door) notFound();
  const items = [
    ...door.projects.map((s) => projects.find((p) => p.slug === s)).filter(Boolean),
    ...(door.extras || []),
  ];
  return (
    <ThemeShell>
      <DoorRoom door={door} items={items} />
    </ThemeShell>
  );
}
