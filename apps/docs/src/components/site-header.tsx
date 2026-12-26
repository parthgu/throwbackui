import { Button, buttonVariants } from "@throwbackui/react/button";
import { MenuIcon } from "lucide-react";
import Link from "next/link";
import { Search } from "./docs/search";
import { GitHubIcon } from "./github-icon";
import { Logo } from "./logo";
import { REPO } from "./site";
import { SiteMenu } from "./site-menu";
import { SiteNav } from "./site-nav";
import { ThemeToggle } from "./theme-toggle";

/** A bar of glass that floats over the page. The page fades out behind it. */
export function SiteHeader({ wide = false }: { wide?: boolean }) {
  return (
    <div className="site-fade pointer-events-none sticky top-0 z-40 px-3 pt-3 md:px-5">
      <a
        href="#content"
        className={buttonVariants({
          size: "sm",
          className: "pointer-events-auto fixed top-6 left-7 z-10 not-focus-visible:sr-only",
        })}
      >
        Skip to content
      </a>
      <header
        className={`site-bar pointer-events-auto relative isolate mx-auto grid min-h-15 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-full pr-2.5 pl-4 md:grid-cols-[1fr_auto_1fr] md:pl-5 ${wide ? "max-w-[88rem]" : "max-w-[76rem]"}`}
      >
        <Link href="/" className="justify-self-start rounded-md outline-offset-4 outline-tb-ring focus-visible:outline-2">
          <Logo />
        </Link>
        <div className="hidden md:block">
          <SiteNav />
        </div>
        <div className="flex items-center gap-1.5 justify-self-end">
          <Search />
          <ThemeToggle className="max-md:hidden" />
          <a
            href={REPO}
            aria-label="GitHub"
            className={buttonVariants({ variant: "ghost", size: "icon", className: "max-md:hidden" })}
          >
            <GitHubIcon />
          </a>
          <Link
            href="/docs/quick-start"
            className={buttonVariants({ variant: "secondary", className: "ml-1 max-lg:hidden" })}
          >
            Get started
          </Link>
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
    </div>
  );
}
