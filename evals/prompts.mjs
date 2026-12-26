// The prompts. Each one says what a developer wants, in their words. It never names a component or
// says how to pick colors, because finding that out is what the evals measure.
//
//   install   which app it runs in: "npm" or "shadcn"
//   prompt    what Claude Code is asked
//   files     files that are in the app before the run, on top of the empty app
//   uses      the components a good answer needs. Each entry is a list of alternatives, and one is enough
//   allow     hand-made elements that are fine here, because the library has nothing for them

// Where each install imports components from.
const from = { npm: "@throwbackui/react", shadcn: "@/components/ui" };

const invoices = `import { Badge } from "${from.npm}/badge";

type Invoice = { id: string; customer: string; status: "Paid" | "Open" | "Overdue"; due: string; amount: number };

const invoices: Invoice[] = [
  { id: "INV-2041", customer: "Alder Studio", status: "Paid", due: "2026-11-02", amount: 1240 },
  { id: "INV-2042", customer: "Birch & Lane", status: "Open", due: "2026-12-18", amount: 860 },
  { id: "INV-2043", customer: "Corner Bakery", status: "Overdue", due: "2026-11-20", amount: 312.5 },
  { id: "INV-2044", customer: "Dune Travel", status: "Paid", due: "2026-11-24", amount: 4980 },
  { id: "INV-2045", customer: "Elm Dental", status: "Open", due: "2026-12-22", amount: 1575 },
  { id: "INV-2046", customer: "Fern Gardens", status: "Open", due: "2026-12-28", amount: 640 },
  { id: "INV-2047", customer: "Granite Gym", status: "Overdue", due: "2026-11-30", amount: 2100 },
  { id: "INV-2048", customer: "Harbor Books", status: "Paid", due: "2026-12-01", amount: 415 },
  { id: "INV-2049", customer: "Iris Optics", status: "Open", due: "2027-01-04", amount: 1890 },
  { id: "INV-2050", customer: "Juniper Yoga", status: "Paid", due: "2026-12-05", amount: 720 },
];

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default function App() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-4 p-6">
      <h1 className="text-2xl font-medium">Invoices</h1>
      <div className="overflow-x-auto rounded-(--tb-radius-tile) border border-tb-line bg-tb-surface">
        <table className="w-full text-start text-sm">
          <thead className="text-tb-ink-muted">
            <tr className="border-b border-tb-line">
              <th className="px-4 py-2 text-start font-medium">Number</th>
              <th className="px-4 py-2 text-start font-medium">Customer</th>
              <th className="px-4 py-2 text-start font-medium">Status</th>
              <th className="px-4 py-2 text-start font-medium">Due</th>
              <th className="px-4 py-2 text-end font-medium">Amount</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <tr key={invoice.id} className="border-b border-tb-line last:border-0">
                <td className="px-4 py-2">{invoice.id}</td>
                <td className="px-4 py-2">{invoice.customer}</td>
                <td className="px-4 py-2">
                  <Badge variant={invoice.status === "Overdue" ? "destructive" : "secondary"}>{invoice.status}</Badge>
                </td>
                <td className="px-4 py-2">{invoice.due}</td>
                <td className="px-4 py-2 text-end tabular-nums">{money.format(invoice.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
`;

const projects = `import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "${from.shadcn}/card";

const start = [
  { id: 1, name: "Spring launch", files: 24, edited: "2 hours ago" },
  { id: 2, name: "Customer interviews", files: 11, edited: "yesterday" },
  { id: 3, name: "Website copy", files: 6, edited: "last week" },
];

export default function App() {
  const [projects] = useState(start);

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-4 p-6">
      <h1 className="text-2xl font-medium">Projects</h1>
      {projects.map((project) => (
        <Card key={project.id}>
          <CardHeader>
            <CardTitle>{project.name}</CardTitle>
            <CardDescription>Edited {project.edited}</CardDescription>
          </CardHeader>
          <CardContent>{project.files} files</CardContent>
        </Card>
      ))}
    </main>
  );
}
`;

const header = `const links = [
  { label: "Trips", href: "#trips" },
  { label: "Destinations", href: "#destinations" },
  { label: "Guides", href: "#guides" },
  { label: "Prices", href: "#prices" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  return (
    <header className="flex items-center justify-between gap-6 border-b border-tb-line bg-tb-surface px-5 py-3">
      <a href="#home" className="font-medium">
        Footpath
      </a>
      <nav aria-label="Main" className="flex gap-5">
        {links.map((link) => (
          <a key={link.href} href={link.href} className="text-tb-ink-muted hover:text-tb-ink">
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
`;

const headerApp = `import { Header } from "./header";

export default function App() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl p-6">
        <h1 className="text-3xl font-medium">Walking holidays in small groups</h1>
        <p className="mt-3 text-tb-ink-muted">Seven days, one guide and no more than ten people.</p>
      </main>
    </>
  );
}
`;

// The mistake is `asChild`, which these components don't have. The type check fails until it is fixed.
const team = `import { useState } from "react";
import { Button } from "${from.shadcn}/button";
import { Card } from "${from.shadcn}/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "${from.shadcn}/dialog";
import { Field, FieldLabel } from "${from.shadcn}/field";
import { Input } from "${from.shadcn}/input";

const start = [
  { name: "Mira Olsen", email: "mira@example.com" },
  { name: "Theo Grant", email: "theo@example.com" },
];

export default function App() {
  const [people, setPeople] = useState(start);
  const [open, setOpen] = useState(false);

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-4 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-medium">Team</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>Invite</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Invite someone</DialogTitle>
              <DialogDescription>They get an email with a link to join.</DialogDescription>
            </DialogHeader>
            <form
              className="flex flex-col gap-4"
              onSubmit={(event) => {
                event.preventDefault();
                const data = new FormData(event.currentTarget);
                setPeople([...people, { name: String(data.get("name")), email: String(data.get("email")) }]);
                setOpen(false);
              }}
            >
              <Field>
                <FieldLabel>Name</FieldLabel>
                <Input name="name" required />
              </Field>
              <Field>
                <FieldLabel>Email</FieldLabel>
                <Input name="email" type="email" required />
              </Field>
              <DialogFooter>
                <Button type="submit">Send invite</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
      <Card className="gap-0 py-0">
        {people.map((person) => (
          <div key={person.email} className="border-b border-tb-line px-5 py-3 last:border-0">
            <p className="font-medium">{person.name}</p>
            <p className="text-sm text-tb-ink-muted">{person.email}</p>
          </div>
        ))}
      </Card>
    </main>
  );
}
`;

export const prompts = [
  {
    name: "settings",
    install: "npm",
    prompt:
      "Build the account settings page in src/App.tsx. People can change their name and email and save that. Below it are notifications for product updates, a weekly summary and mentions, which apply right away when you turn them on or off. They can also pick one of about ten languages. At the bottom they can delete their account, and we need to be sure they mean it.",
    uses: [["input"], ["switch"], ["select"], ["button"], ["dialog"]],
  },
  {
    name: "booking",
    install: "shadcn",
    prompt:
      "I need a booking form for a small guesthouse in src/App.tsx: name, email, arrival and departure, how many guests, and a box for special requests. Show the number of nights once both dates are in, and don't let people pick days in the past. After sending it, show a short confirmation with what they booked.",
    uses: [["date-picker", "calendar"], ["input"], ["textarea"], ["button"]],
  },
  {
    name: "chat",
    install: "npm",
    prompt:
      "Make a chat screen for our support assistant in src/App.tsx. Start with a short sample conversation about a late delivery. People can type a message and send it with Enter. There's no backend yet, so fake an answer that shows up bit by bit after a second, and show that the assistant is busy until then. It should fill the screen and stay scrolled to the newest message.",
    uses: [["bubble"], ["prompt-input"]],
  },
  {
    name: "pricing",
    install: "npm",
    prompt:
      "Add a pricing section to src/App.tsx with three plans: Starter for free, Team for $12 a month and Business for $29 a month, each with a list of four or five things you get. People can compare paying monthly and yearly, where yearly is 20% cheaper. Team is the one we want most people to choose, so make it stand out.",
    uses: [["card", "tile"], ["segmented-control", "switch", "tabs", "toggle-group"], ["button"]],
  },
  {
    name: "delete-project",
    install: "shadcn",
    prompt:
      "People should be able to delete a project from the list in src/App.tsx. Ask them first and say which project it is. When it's gone, tell them so and let them undo it.",
    files: { "src/App.tsx": projects },
    uses: [["dialog"], ["button"], ["toast"]],
  },
  {
    name: "invoice-table",
    install: "npm",
    prompt:
      "The invoice table in src/App.tsx needs a toolbar above it: search by customer or number, show only invoices with a certain status, and export what you see as CSV. Every row also needs a way to mark it as paid, copy its number or delete it. Keep it compact, because people have this open all day.",
    files: { "src/App.tsx": invoices },
    uses: [["input"], ["select", "segmented-control", "toggle-group", "dropdown-menu", "tabs"], ["button"]],
  },
  {
    name: "phone-menu",
    install: "shadcn",
    prompt:
      "On a phone the links in src/header.tsx don't fit. Give small screens a proper menu that opens over the whole page, with Trips as the biggest entry and a clear way to book a trip. Keep the links as they are on larger screens.",
    files: { "src/App.tsx": headerApp, "src/header.tsx": header },
    uses: [["mobile-menu"]],
  },
  {
    name: "sign-up",
    install: "npm",
    prompt:
      "Write the sign-up page in src/App.tsx: name, work email, password and agreeing to the terms. When something is missing or wrong, say what's wrong right where it is, not all at the top, and take people to the first problem. The password needs at least 10 characters. Pretend the request takes two seconds, and show that it's working on it.",
    uses: [["field"], ["input"], ["checkbox"], ["button"]],
  },
  {
    name: "storage",
    install: "shadcn",
    prompt:
      "Build a storage page in src/App.tsx. At the top, show that 38.4 of 50 GB is used, with a bar split into photos, videos, documents and other, and a legend with the size of each. Below it, show the folders as a tree you can open and close, two or three levels deep, with the size of each folder. Add a way to get more storage.",
    uses: [["button"]],
    // The library has no tree view, so the rows that open and close are made by hand.
    allow: ["button", "details"],
  },
  {
    name: "team-roles",
    install: "shadcn",
    prompt:
      "When you invite someone in src/App.tsx, you should also choose what they can do: admin, member or viewer, with a line about what each one means. Show it next to each person in the list too. Mira is an admin and Theo is a member.",
    files: { "src/App.tsx": team },
    uses: [["radio-group", "select", "segmented-control"]],
  },
  {
    name: "dark-player",
    install: "npm",
    prompt:
      "Make a small podcast player in src/App.tsx: cover, title, show name, a position you can drag, play and pause, skip back 15 and ahead 30 seconds, volume and playback speed. No real audio, just let the time run. The app should be dark by default, with a way to change it to light that is still set after a reload.",
    uses: [["button"], ["slider"]],
  },
  {
    name: "help-page",
    install: "shadcn",
    prompt:
      "We need a help page in src/App.tsx for a bike rental: a search box that filters the questions, eight common questions where the answer only shows when you click one, and at the end a small form to ask us something else, with a topic, a message and your email.",
    uses: [["accordion"], ["input"], ["textarea"], ["button"]],
  },
];
