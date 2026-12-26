import type { ReactNode } from "react";
import { Bubble, BubbleContent } from "@throwbackui/react/bubble";
import { buttonVariants } from "@throwbackui/react/button";
import { Toaster } from "@throwbackui/react/toast";
import { CheckIcon } from "lucide-react";
import Link from "next/link";
import { Code } from "@/components/docs/code";
import { Commands } from "@/components/docs/commands";
import { Install } from "@/components/docs/install";
import { GitHubIcon } from "@/components/github-icon";
import { Anatomy } from "@/components/home/anatomy";
import { Board } from "@/components/home/board";
import {
  ButtonsPiece,
  DisplayPiece,
  FormsPiece,
  MenusPiece,
  NavigationPiece,
  PickersPiece,
} from "@/components/home/pieces";
import { Screens } from "@/components/home/screens";
import { Sheet } from "@/components/home/sheet";
import { Stay } from "@/components/home/stay";
import { REPO } from "@/components/site";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { allComponents } from "@/lib/components";

export const metadata = { alternates: { canonical: "/" } };

const usage = `import { Button } from "@throwbackui/react/button";

export default function Page() {
  return <Button>Save changes</Button>;
}`;

export default function Page() {
  return (
    <>
      <SiteHeader />

      <main id="content">
        <section className="px-3 pt-16 text-center md:px-5 md:pt-24">
          <h1 className="mx-auto max-w-4xl font-display text-[clamp(2.75rem,11.5vw,3.75rem)] leading-[1.12] font-medium tracking-[-0.045em] text-balance md:text-[5.5rem]">
            <span className="whitespace-nowrap">Retro-style</span> React{" "}
            <Link href="/docs/components" className="headline-button">
              components
            </Link>
          </h1>
          <p className="mx-auto mt-6 max-w-xl px-2 text-lg leading-relaxed text-balance text-tb-ink-muted md:text-xl">
            Throwback UI is an open source library of {allComponents.length} components, built on Base&nbsp;UI and
            Tailwind&nbsp;CSS. Install it from npm or with the shadcn CLI.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            <Link href="/docs/quick-start" className={buttonVariants({ size: "lg" })}>
              Get started
            </Link>
            <Link href="/docs/components" className={buttonVariants({ variant: "secondary", size: "lg" })}>
              View components
            </Link>
          </div>
          <div className="site-light mx-auto mt-14 max-w-[76rem] rounded-[36px] p-2.5 md:mt-20 md:rounded-[44px] md:p-6">
            <Board />
          </div>
        </section>

        <Section
          title="Components"
          text="Buttons, forms, date pickers, menus, chat and more. Components that are also in shadcn/ui have the same names, parts and props."
        >
          <div className="grid gap-2 max-md:-mx-3 max-md:snap-x max-md:snap-mandatory max-md:auto-cols-[min(21rem,86%)] max-md:grid-flow-col max-md:scroll-px-3 max-md:overflow-x-auto max-md:px-3 max-md:pb-2 md:grid-cols-2 lg:grid-cols-3">
            {pieces.map(({ title, groups, Piece }) => (
              <PieceCard key={title} title={title} groups={groups}>
                <Piece />
              </PieceCard>
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <Link href="/docs/components" className={buttonVariants({ variant: "secondary" })}>
              View all {allComponents.length} components
            </Link>
          </div>
        </Section>

        <section className="mt-28 px-3 text-center md:mt-40 md:px-5">
          <div className="site-light mx-auto max-w-[76rem] rounded-[36px] px-2.5 pt-14 pb-2.5 md:rounded-[44px] md:px-6 md:pt-20 md:pb-20">
            <h2 className={heading}>Example screens</h2>
            <p className="mx-auto mt-4 max-w-lg px-3 text-lg leading-relaxed text-pretty">
              A task list, a team page and a pricing page, built with Throwback UI. They’re all interactive.
            </p>
            <Screens />
          </div>
        </section>

        <Section
          title="How the gloss works"
          text="It’s all CSS gradients and shadows. The colors are CSS variables, so you can change the theme of every component in one file."
        >
          <div className="overflow-x-clip rounded-[36px] border border-tb-line px-5 pb-10 md:tb-dots md:rounded-[44px]">
            <Anatomy />
          </div>
          <div className="mt-8 flex justify-center">
            <Link href="/docs/design-principles" className={buttonVariants({ variant: "secondary" })}>
              Read the design principles
            </Link>
          </div>
        </Section>

        <Section
          title="Works with coding agents"
          text="Install the skill to give your agent the setup steps, component docs and design rules."
        >
          <div className="grid grid-cols-[minmax(0,1fr)] gap-2 lg:grid-cols-2">
            <div className="flex flex-col justify-between gap-10 rounded-[36px] border border-tb-line bg-tb-surface p-5 md:p-8">
              <div className="flex flex-col gap-3">
                <Bubble align="end">
                  <BubbleContent>
                    Make a booking form with dates, guests and a price range. Use Throwback UI.
                  </BubbleContent>
                </Bubble>
                <Bubble variant="ghost">
                  <BubbleContent>
                    <ul className="my-2 flex flex-col gap-1.5 text-tb-ink-muted">
                      {["Read the Throwback UI skill", "Added Date Picker, Select and Slider", "Ran the type checker"].map((step) => (
                        <li key={step} className="flex items-center gap-2">
                          <CheckIcon aria-hidden="true" className="size-4 text-tb-link" />
                          {step}
                        </li>
                      ))}
                    </ul>
                  </BubbleContent>
                </Bubble>
                <Bubble variant="secondary">
                  <BubbleContent>Done. The form is in booking-form.tsx, and the dates are required.</BubbleContent>
                </Bubble>
              </div>
              <div>
                <p className="mb-3 text-tb-ink-muted">Add the skill to your project:</p>
                <Commands code="npx skills add parthgu/throwbackui" />
                <p className="mt-4 text-tb-ink-muted">
                  You can also use the <A href="/docs/agents/mcp">MCP server</A> or{" "}
                  <A href="/llms.txt">llms.txt</A>.
                </p>
              </div>
            </div>
            <div className="site-light rounded-[36px] p-2.5 md:p-10">
              <Sheet className="mx-auto h-full max-w-md">
                <Stay />
              </Sheet>
            </div>
          </div>
        </Section>

        <section id="install" className="mx-auto mt-28 max-w-2xl scroll-mt-24 px-5 text-center md:mt-40">
          <h2 className={heading}>Installation</h2>
          <p className="mx-auto mt-4 max-w-lg text-lg leading-relaxed text-pretty text-tb-ink-muted">
            Use the shadcn CLI to copy the source into your project, or install the npm package. The components are the same.
          </p>
          <div className="mt-9 flex flex-col gap-3 text-left [&_[data-slot=segmented-control]]:mx-auto">
            <Install name="button" />
            <Code code={usage} />
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            <Link href="/docs/quick-start" className={buttonVariants({ size: "lg" })}>
              Read the quick start
            </Link>
            <a href={REPO} className={buttonVariants({ variant: "secondary", size: "lg" })}>
              <GitHubIcon />
              GitHub
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
      <Toaster />
    </>
  );
}

function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="rounded-sm text-tb-link underline underline-offset-4 outline-tb-ring focus-visible:outline-2 focus-visible:outline-offset-3"
    >
      {children}
    </a>
  );
}

const heading = "font-display text-[2.5rem] leading-[1.06] font-medium tracking-[-0.04em] text-balance wrap-break-word md:text-6xl";

function Section({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <section className="mx-auto mt-28 max-w-[78.5rem] px-3 md:mt-40 md:px-5">
      <div className="mb-10 grid grid-cols-[minmax(0,1fr)] items-end gap-x-10 gap-y-4 px-2 md:mb-12 md:grid-cols-[1.4fr_1fr]">
        <h2 className={`max-w-2xl ${heading}`}>{title}</h2>
        <p className="max-w-md text-lg leading-relaxed text-pretty text-tb-ink-muted md:justify-self-end">{text}</p>
      </div>
      {children}
    </section>
  );
}

const pieces = [
  { title: "Buttons and controls", groups: ["Buttons", "Controls"], Piece: ButtonsPiece },
  { title: "Forms", groups: ["Forms"], Piece: FormsPiece },
  { title: "Pickers", groups: ["Pickers"], Piece: PickersPiece },
  { title: "Menus and overlays", groups: ["Menus", "Overlays"], Piece: MenusPiece },
  { title: "Navigation", groups: ["Navigation"], Piece: NavigationPiece },
  { title: "Layout, status and chat", groups: ["Layout", "Feedback", "Data display", "AI"], Piece: DisplayPiece },
];

/** A few components that work, over links to the page of each one in the group. */
function PieceCard({ title, groups, children }: { title: string; groups: string[]; children: ReactNode }) {
  return (
    <div className="flex min-w-0 snap-start flex-col rounded-[32px] border border-tb-line bg-tb-surface p-1.5">
      <div className="tb-dots flex h-84 items-center justify-center overflow-hidden rounded-[26px] bg-tb-canvas p-6">{children}</div>
      <div className="px-4 pt-4 pb-3.5">
        <h3 className="text-lg font-medium">{title}</h3>
        <ul className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[0.9375rem]">
          {allComponents
            .filter(({ group }) => groups.includes(group))
            .map(({ name, title: label }) => (
              <li key={name}>
                <Link
                  href={`/docs/components/${name}`}
                  className="rounded-sm text-tb-ink-muted underline-offset-4 outline-tb-ring hover:text-tb-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  {label}
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}
