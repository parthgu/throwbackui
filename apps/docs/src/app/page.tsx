import type { ReactNode } from "react";
import { Button, buttonVariants } from "@throwbackui/react/button";
import { Card, CardContent, CardHeader, CardTitle } from "@throwbackui/react/card";
import { SegmentedControl, SegmentedControlItem } from "@throwbackui/react/segmented-control";
import { Switch } from "@throwbackui/react/switch";
import { Toaster } from "@throwbackui/react/toast";
import Link from "next/link";
import { Code } from "@/components/docs/code";
import { Install } from "@/components/docs/install";
import { Chat } from "@/components/home/chat";
import { Plans } from "@/components/home/plans";
import { Settings } from "@/components/home/settings";
import { Stay } from "@/components/home/stay";
import { Team } from "@/components/home/team";
import { REPO } from "@/components/site";
import { SiteHeader } from "@/components/site-header";
import { MenuPicture } from "@/components/site-menu";
import release from "@/generated/release.json";
import { allComponents } from "@/lib/components";

export const metadata = { alternates: { canonical: "/" } };

const usage = `import { Button } from "@throwbackui/react/button";

export default function Page() {
  return <Button>Save changes</Button>;
}`;

export default function Page() {
  const groups = [...new Set(allComponents.map(({ group }) => group))];

  return (
    <>
      <SiteHeader />

      <main id="content">
        <section className="mx-auto max-w-6xl px-5 pt-16 pb-14 md:pt-24 md:pb-20">
          <h1 className="max-w-3xl text-5xl leading-[1.04] font-medium tracking-[-0.04em] text-balance md:text-7xl">
            React components in soft glass
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-tb-ink-muted md:text-xl">
            Pale glass for the small controls, flat pages for everything else, and one glossy blue
            for the main action.
          </p>
          <div className="mt-8 flex flex-wrap gap-2.5">
            <Link href="/docs/quick-start" className={buttonVariants()}>
              Get started
            </Link>
            <Link href="/docs/components" className={buttonVariants({ variant: "secondary" })}>
              See all components
            </Link>
          </div>
        </section>

        <section aria-label="Example screens" className="mx-auto grid max-w-6xl gap-5 px-5 md:grid-cols-2 lg:grid-cols-3">
          <div className="hidden justify-center md:flex">
            <MenuPicture />
          </div>
          <Screen title="A short chat">
            <Chat />
          </Screen>
          <Screen title="Find a place to stay">
            <Stay />
          </Screen>
          <Screen title="Your team" className="lg:col-span-2">
            <Team />
          </Screen>
          <Screen title="Notifications" className="max-lg:md:col-span-2">
            <Settings />
          </Screen>
        </section>

        <Section title="A pricing page" text="Only an example. Throwback UI is free and open source.">
          <Plans />
        </Section>

        <Section title="Three rules" text="They keep a screen calm, however much is on it.">
          <div className="grid gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-x-5">
            <Rule
              title="Glass is for small controls"
              text="Anything you press or switch has a highlight, a thin edge and a soft shadow."
            >
              <div className="flex flex-col items-center gap-4">
                <SegmentedControl defaultValue="week" aria-label="Range">
                  <SegmentedControlItem value="day">Day</SegmentedControlItem>
                  <SegmentedControlItem value="week">Week</SegmentedControlItem>
                  <SegmentedControlItem value="month">Month</SegmentedControlItem>
                </SegmentedControl>
                <div className="flex gap-4">
                  <Switch defaultChecked aria-label="First switch" />
                  <Switch aria-label="Second switch" />
                </div>
              </div>
            </Rule>
            <Rule
              title="Large things stay flat"
              text="Pages, cards and text never shine, so the controls are easy to find."
            >
              <Card size="sm" className="w-full max-w-50 lg:max-w-60">
                <CardHeader>
                  <CardTitle>Storage</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-tb-ink-muted">41 of 100 GB is in use.</CardContent>
              </Card>
            </Rule>
            <Rule title="One blue button at a time" text="It marks the main action. Everything next to it is silver or flat.">
              <div className="flex gap-2.5">
                <Button variant="secondary">Cancel</Button>
                <Button>Publish</Button>
              </div>
            </Rule>
          </div>
          <Link href="/docs/design-principles" className={buttonVariants({ variant: "outline", className: "mt-10" })}>
            Read the design principles
          </Link>
        </Section>

        <Section
          id="install"
          title="Two ways to install"
          text="Copy the source into your project with shadcn, or add the npm package. You get the same components."
        >
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="flex min-w-0 flex-col gap-3">
              <Install name="button" />
              <Code code={usage} />
            </div>
            <Card>
              <CardHeader>
                <CardTitle>
                  <h3>Working with a coding agent?</h3>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-4">
                <p className="leading-relaxed text-tb-ink-muted">
                  This skill teaches it which component to use when, and how the parts fit together.
                </p>
                <Code lang="bash" code="npx skills add parthgu/throwbackui" />
                <p className="mt-auto leading-relaxed text-tb-ink-muted">
                  Every page also has a plain text version. Start with <A href="/llms.txt">llms.txt</A>, or
                  set up the <A href="/docs/agents/mcp">MCP server</A>.
                </p>
              </CardContent>
            </Card>
          </div>
        </Section>

        <Section
          id="components"
          title={`${allComponents.length} components`}
          text="Where shadcn/ui has the same component, the name, parts and props match."
        >
          <div className="columns-2 gap-5 md:columns-4">
            {groups.map((group) => (
              <div key={group} className="mb-8 break-inside-avoid">
                <h3 className="mb-3 text-tb-ink-muted">{group}</h3>
                <ul className="flex flex-col items-start gap-2 text-lg">
                  {allComponents
                    .filter((component) => component.group === group)
                    .map(({ name, title }) => (
                      <li key={name}>
                        <Link
                          href={`/docs/components/${name}`}
                          className="rounded-md font-medium underline-offset-4 outline-tb-ring hover:underline focus-visible:outline-2 focus-visible:outline-offset-3"
                        >
                          {title}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>
      </main>

      <footer className="mx-auto mt-24 max-w-6xl px-5 text-sm text-tb-ink-muted md:mt-32">
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-tb-line py-8">
          <span>
            Throwback UI is MIT licensed. {release.unreleased ? "It is an early preview, so things can still change." : ""}
          </span>
          <A href={REPO}>GitHub</A>
        </div>
      </footer>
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

function Screen({ title, className, children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>
          <h2>{title}</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1">{children}</CardContent>
    </Card>
  );
}

function Section({ id, title, text, children }: { id?: string; title: string; text: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto mt-24 max-w-6xl px-5 md:mt-32">
      <h2 className="text-4xl font-medium tracking-[-0.035em] md:text-5xl">{title}</h2>
      <p className="mt-3 mb-10 max-w-xl text-lg leading-relaxed text-pretty text-tb-ink-muted">{text}</p>
      {children}
    </section>
  );
}

function Rule({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <div>
      <div className="tb-dots flex h-52 items-center justify-center rounded-3xl border border-tb-line px-2">{children}</div>
      <h3 className="mt-5 text-xl font-medium">{title}</h3>
      <p className="mt-1.5 max-w-sm leading-relaxed text-pretty text-tb-ink-muted">{text}</p>
    </div>
  );
}
