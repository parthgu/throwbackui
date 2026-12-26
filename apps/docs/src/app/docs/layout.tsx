import type { ReactNode } from "react";
import { Sidebar } from "@/components/docs/sidebar";
import { SiteHeader } from "@/components/site-header";

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader wide />
      <div className="mx-auto max-w-[90rem] px-5 md:grid md:grid-cols-[14rem_minmax(0,1fr)] md:gap-10">
        <div className="sticky top-19 hidden h-[calc(100dvh-4.75rem)] overflow-y-auto py-8 pr-1 -ml-3 md:block">
          <Sidebar />
        </div>
        {children}
      </div>
    </>
  );
}
