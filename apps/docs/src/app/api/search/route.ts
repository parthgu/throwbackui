import { createFromSource } from "fumadocs-core/search/server";
import { source } from "@/lib/source";

// Built once with the site and searched in the browser, so there is no server to run.
export const revalidate = false;
export const { staticGET: GET } = createFromSource(source);
