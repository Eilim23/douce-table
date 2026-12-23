import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, Dish, BackButton } from "@/components/SiteLayout";
import { PhotoGallery } from "@/components/PhotoGallery";
import blanc from "@/assets/panna-cotta-chocolat-blanc.jpg";
import lait from "@/assets/panna-cotta-chocolat-lait.jpg";

export const Route = createFileRoute("/desserts")({
  head: () => ({
    meta: [
      { title: "Desserts — Douce Table" },
      { name: "description", content: "Panna cotta chocolat blanc framboise ou chocolat au lait fruits rouges." },
      { property: "og:title", content: "Desserts — Douce Table" },
      { property: "og:description", content: "Les desserts de Douce Table." },
    ],
  }),
  component: Desserts,
});

const photos = [
  { src: blanc, alt: "Panna cotta au chocolat blanc et framboise en verrines", fit: "contain" as const },
  { src: lait, alt: "Panna cotta au chocolat au lait et fruits rouges en verrines", fit: "contain" as const },
];

const dishes = [
  {
    name: "Panna cotta",
    items: ["Chocolat blanc, framboise", "Chocolat au lait, fruits rouges"],
    images: photos,
  },
];

function Desserts() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-6xl px-6 py-16 grid gap-12 md:grid-cols-2 items-start">
        <div>
          <BackButton />
          <h1 className="mt-6 text-5xl md:text-6xl">Desserts</h1>
          <div className="mt-8">{dishes.map((d) => <Dish key={d.name} {...d} />)}</div>
        </div>
        <PhotoGallery photos={photos} className="md:sticky md:top-24" />
      </section>
    </SiteLayout>
  );
}
