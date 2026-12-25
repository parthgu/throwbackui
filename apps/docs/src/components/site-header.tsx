import { Button, buttonVariants } from "@throwbackui/react/button";
import Link from "next/link";
import { MenuIcon } from "./icons";
import { REPO } from "./site";
import { SiteMenu } from "./site-menu";

const links = [
  ["Docs", "/docs"],
  ["Components", "/docs/components"],
  ["GitHub", REPO],
] as const;

export function SiteHeader({ wide = false }: { wide?: boolean }) {
  return (
    <header className="sticky top-0 z-40 border-b border-tb-line bg-tb-canvas">
      <div className={`mx-auto flex h-16 items-center justify-between gap-4 px-5 ${wide ? "max-w-[90rem]" : "max-w-6xl"}`}>
        <Link href="/" className="rounded-md text-lg font-medium outline-offset-4 outline-tb-ring focus-visible:outline-2">
          Throwback UI
        </Link>
        <nav aria-label="Main" className="-mr-3.5 hidden md:flex">
          {links.map(([label, href]) => (
            <Link key={label} href={href} className={buttonVariants({ variant: "ghost", size: "sm" })}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="md:hidden">
          <SiteMenu
            trigger={
              <Button variant="secondary" size="icon" aria-label="Open menu">
                <MenuIcon />
              </Button>
            }
          />
        </div>
      </div>
    </header>
  );
}
