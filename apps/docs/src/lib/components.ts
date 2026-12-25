import components from "@/generated/components.json";
import nav from "@/generated/nav.json";

export type ComponentInfo = (typeof components)[number];

export const allComponents: ComponentInfo[] = components;
export const getComponent = (name: string) => components.find((component) => component.name === name);

/** Every page in the order of the sidebar, for "previous" and "next". */
export const sidebar: { title: string; component?: boolean; items: { title: string; url: string }[] }[] = nav;
export const pagesInOrder = nav.flatMap((section) => section.items);
