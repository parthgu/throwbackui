/** An import from the npm package. The styles and the files in node_modules have the same path with either install. */
export const npmImport = /(?<!node_modules\/)@throwbackui\/react\/(?!styles)/g;

/** Where the shadcn CLI puts the components. */
export const shadcnPath = "@/components/ui/";
