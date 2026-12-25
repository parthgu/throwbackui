import type { ReactNode } from "react";
import { Field } from "@base-ui/react/field";
import { Bubble, BubbleContent } from "@throwbackui/react/bubble";
import { Button, buttonVariants } from "@throwbackui/react/button";
import { Input } from "@throwbackui/react/input";
import { SegmentedControl, SegmentedControlItem } from "@throwbackui/react/segmented-control";
import { Tile, TileDescription, TileMedia, TileTitle } from "@throwbackui/react/tile";
import { Chat } from "@/components/chat";
import { FeedbackForm } from "@/components/feedback-form";
import { CalendarExamples, DatePickerExamples } from "@/components/date-examples";
import { ArrowIcon, DownloadIcon, MenuIcon, PlanIcon, PlusIcon } from "@/components/icons";
import { LoadingButton } from "@/components/loading-button";
import { MenuPicture, SiteMenu } from "@/components/site-menu";
import { PLAN, REPO } from "@/components/site";

const nav = [
  ["Components", "#components"],
  ["Install", "#install"],
  ["Plan", PLAN],
  ["GitHub", REPO],
] as const;

export default function Page() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-tb-line bg-tb-canvas">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
          <a href="#top" className="rounded-md text-lg font-medium outline-offset-4 outline-tb-ring focus-visible:outline-2">
            Throwback UI
          </a>
          <nav aria-label="Main" className="-mr-3.5 hidden md:flex">
            {nav.map(([label, href]) => (
              <a key={label} href={href} className={buttonVariants({ variant: "ghost", size: "sm" })}>
                {label}
              </a>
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

      <main id="top">
        <section className="mx-auto max-w-6xl px-5 pt-16 pb-14 md:pt-24 md:pb-20">
          <h1 className="max-w-3xl text-5xl leading-[1.04] font-medium tracking-[-0.04em] text-balance md:text-7xl">
            React components in soft glass
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-tb-ink-muted md:text-xl">
            Pale glass for the small controls, flat pages for everything else, and one glossy blue
            for the main action.
          </p>
          <div className="mt-8 flex flex-wrap gap-2.5">
            <a href="#components" className={buttonVariants()}>
              See the components
            </a>
            <a href={REPO} className={buttonVariants({ variant: "secondary" })}>
              View on GitHub
            </a>
          </div>
        </section>

        <section aria-label="In use" className="mx-auto grid max-w-6xl gap-5 px-5 md:grid-cols-2 lg:grid-cols-[360px_1fr_1fr]">
          <div className="hidden justify-center md:flex md:max-lg:row-span-2">
            <MenuPicture />
          </div>
          <Card title="A short chat">
            <Chat />
          </Card>
          <Card title="Send feedback" id="feedback">
            <FeedbackForm />
          </Card>
        </section>

        <div id="components" className="mx-auto mt-20 max-w-6xl px-5 md:mt-28">
          <h2 className="mb-10 text-4xl font-medium tracking-[-0.035em] md:text-5xl">Eight components</h2>

          <Section
            id="button"
            title="Button"
            description="Blue is the main action, silver is any other, and red deletes. Flat ones are for quiet or crowded places."
          >
            <Row label="Variants">
              <Button>Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="link">Link</Button>
            </Row>
            <Row label="Sizes">
              <Button variant="secondary" size="xs">Extra small</Button>
              <Button variant="secondary" size="sm">Small</Button>
              <Button variant="secondary">Default</Button>
              <Button variant="secondary" size="lg">Large</Button>
            </Row>
            <Row label="Icons, loading and disabled">
              <Button variant="secondary">
                Next
                <ArrowIcon />
              </Button>
              <Button variant="secondary" size="icon" aria-label="Add">
                <PlusIcon />
              </Button>
              <LoadingButton />
              <Button loading>Saving</Button>
              <Button disabled>Disabled</Button>
            </Row>
          </Section>

          <Section
            id="input"
            title="Input"
            description="Flat and white, with an edge you can always see."
          >
            <div className="grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-6">
              <Field.Root className="flex flex-col gap-1.5">
                <Field.Label className="w-fit font-medium">Project name</Field.Label>
                <Input placeholder="My app" autoComplete="off" />
                <Field.Description className="text-sm text-tb-ink-muted">
                  You can change this later.
                </Field.Description>
              </Field.Root>
              <Field.Root invalid className="flex flex-col gap-1.5">
                <Field.Label className="w-fit font-medium">Package name</Field.Label>
                <Input defaultValue="My App" autoComplete="off" />
                <Field.Error match className="text-sm text-tb-danger">
                  Use lowercase letters and no spaces.
                </Field.Error>
              </Field.Root>
              <Field.Root disabled className="flex flex-col gap-1.5">
                <Field.Label className="w-fit font-medium">License</Field.Label>
                <Input defaultValue="MIT" />
                <Field.Description className="text-sm text-tb-ink-muted">
                  Set by the project.
                </Field.Description>
              </Field.Root>
            </div>
          </Section>

          <Section
            id="segmented-control"
            title="Segmented Control"
            description="One choice out of a few. The white thumb slides to it, and arrow keys work."
          >
            <Row>
              <SegmentedControl defaultValue="week" aria-label="Range">
                <SegmentedControlItem value="day">Day</SegmentedControlItem>
                <SegmentedControlItem value="week">Week</SegmentedControlItem>
                <SegmentedControlItem value="month">Month</SegmentedControlItem>
              </SegmentedControl>
              <SegmentedControl defaultValue="npm" aria-label="Install with" disabled>
                <SegmentedControlItem value="npm">npm</SegmentedControlItem>
                <SegmentedControlItem value="shadcn">shadcn</SegmentedControlItem>
              </SegmentedControl>
            </Row>
          </Section>

          <Section
            id="tile"
            title="Tile"
            description="A big link or button. Pill, default and tall, made to sit close together."
          >
            <div className="tb-dots grid max-w-xl grid-cols-2 gap-1.5 rounded-[40px] border border-tb-line p-5 sm:grid-cols-3">
              <Tile size="tall" render={<a href="#bubble" />}>
                <TileMedia className="bg-tb-soft p-3">
                  <span aria-hidden="true" className="tb-gel relative isolate h-9 w-20 rounded-[18px] rounded-ee-md" />
                </TileMedia>
                <span>
                  <TileTitle>Tall</TileTitle>
                  <TileDescription>With media</TileDescription>
                </span>
              </Tile>
              <div className="grid gap-1.5">
                <Tile size="pill" render={<a href="#install" />}>
                  <DownloadIcon />
                  Pill
                </Tile>
                <Tile size="pill" render={<a href={PLAN} />}>
                  <PlanIcon />
                  Pill
                </Tile>
                <Tile size="pill" disabled>
                  Disabled
                </Tile>
              </div>
              <div className="col-span-2 grid grid-cols-2 gap-1.5 sm:col-span-1 sm:grid-cols-1">
                <Tile render={<a href="#button" />}>Default</Tile>
                <Tile render={<a href="#input" />}>Default</Tile>
              </div>
            </div>
          </Section>

          <Section
            id="mobile-menu"
            title="Mobile Menu"
            description="A full screen menu made of tiles. Escape closes it, and focus goes back to the button that opened it."
          >
            <Row>
              <SiteMenu trigger={<Button variant="secondary">Open the menu</Button>} />
            </Row>
          </Section>

          <Section
            id="bubble"
            title="Bubble"
            description="Blue for your side, glass for the reply. The tighter corner shows who is speaking."
          >
            <div className="flex max-w-xl flex-col gap-3">
              <Bubble align="end">
                <BubbleContent>Default, on the end side</BubbleContent>
              </Bubble>
              <Bubble variant="secondary">
                <BubbleContent>
                  Secondary, on the start side. A longer reply wraps at 80% of the width, and the
                  light along the edges stays the same however tall it gets.
                </BubbleContent>
              </Bubble>
              <Bubble variant="tinted" align="end">
                <BubbleContent>Tinted</BubbleContent>
              </Bubble>
              <Bubble variant="muted">
                <BubbleContent>Muted</BubbleContent>
              </Bubble>
              <Bubble variant="outline">
                <BubbleContent>Outline</BubbleContent>
              </Bubble>
              <Bubble variant="destructive">
                <BubbleContent>Destructive, for a message that failed</BubbleContent>
              </Bubble>
              <Bubble variant="ghost">
                <BubbleContent>Ghost, for long replies with no frame</BubbleContent>
              </Bubble>
            </div>
          </Section>

          <Section
            id="calendar"
            title="Calendar"
            description="One day or a range. The days stay flat, and only the picked ones are blue. A dot marks today."
          >
            <CalendarExamples />
          </Section>

          <Section
            id="date-picker"
            title="Date Picker"
            description="A button that opens a calendar. A single date closes it, and a range waits for both ends."
          >
            <DatePickerExamples />
          </Section>

          <Section
            id="install"
            title="Install"
            description="Add one component at a time with shadcn. The code lands in your project, so you can change it. An npm package comes with v0.1."
          >
            <Command name="shadcn">npx shadcn@latest add parthgu/throwbackui/button</Command>
            <p className="max-w-xl leading-relaxed text-tb-ink-muted">
              You need React 19, Tailwind CSS 4 and a project where{" "}
              <code className="font-mono text-sm tracking-normal">shadcn init</code> has run. It adds a
              Button of its own, so say yes when shadcn asks to replace it.
            </p>
          </Section>
        </div>
      </main>

      <footer className="mx-auto mt-10 max-w-6xl px-5 text-sm text-tb-ink-muted">
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-tb-line py-8">
          <span>Throwback UI is MIT licensed.</span>
          <span>Early preview. Everything here can still change.</span>
        </div>
      </footer>
    </>
  );
}

function Card({ title, id, children }: { title: string; id?: string; children: ReactNode }) {
  return (
    <div id={id} className="flex flex-col gap-6 rounded-3xl border border-tb-line bg-tb-surface p-6">
      <h2 className="text-xl font-medium">{title}</h2>
      <div className="flex-1">{children}</div>
    </div>
  );
}

function Section({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="grid gap-x-10 gap-y-7 border-t border-tb-line py-10 md:grid-cols-[260px_1fr] md:py-14"
    >
      <div>
        <h3 id={`${id}-title`} className="text-2xl font-medium">
          {title}
        </h3>
        <p className="mt-2 max-w-sm leading-relaxed text-pretty text-tb-ink-muted">{description}</p>
      </div>
      <div className="flex min-w-0 flex-col gap-8">{children}</div>
    </section>
  );
}

function Row({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <div>
      {label ? <h4 className="mb-3 text-sm text-tb-ink-muted">{label}</h4> : null}
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}

function Command({ name, children }: { name: string; children: string }) {
  return (
    <div className="min-w-0">
      <h4 className="mb-2 font-medium">{name}</h4>
      <pre
        className="rounded-xl border border-tb-line bg-tb-surface px-4 py-3 font-mono text-sm tracking-normal wrap-anywhere whitespace-pre-wrap"
      >
        {children}
      </pre>
    </div>
  );
}
