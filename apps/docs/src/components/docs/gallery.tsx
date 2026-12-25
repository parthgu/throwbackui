import { examples } from "@/generated/examples";
import { allComponents } from "@/lib/components";
import { GalleryFilter } from "./gallery-filter";

/** Every component as a live, still picture. The filter only hides and shows them. */
export async function Gallery() {
  const items = await Promise.all(
    allComponents.map(async ({ name, title, group, description, example }) => {
      const { default: Component } = await examples[example]!.load();
      return { name, title, group, description, preview: <Component /> };
    }),
  );
  return <GalleryFilter items={items} />;
}
