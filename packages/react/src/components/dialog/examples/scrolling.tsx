"use client";

import { Button } from "@throwbackui/react/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@throwbackui/react/dialog";

const rules = [
  ["Be kind", "Talk about the work, not the person who made it. Assume that others mean well, and ask before you conclude that something is wrong."],
  ["Stay on topic", "Each project has its own space. Start a new conversation when the subject changes, so people can find it again later."],
  ["Respect privacy", "Don't share names, addresses or photos of other people without asking them first. This also counts for screenshots."],
  ["Share your own work", "Only upload files that you made or that you have permission to use. Say where something comes from if it isn't yours."],
  ["No advertising", "You can link to something you made if it helps to answer a question. Posts that only sell something are removed."],
  ["Report problems", "Use the Report button when you see something that breaks these rules. A moderator looks at every report within two days."],
  ["What happens next", "The first time, a moderator sends you a message. If it happens again, your account can be closed for a while or for good."],
];

export default function DialogScrolling() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary" />}>Read the rules</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Community rules</DialogTitle>
          <DialogDescription>Last changed on December 1, 2026.</DialogDescription>
        </DialogHeader>
        {rules.map(([title, text]) => (
          <section key={title}>
            <h3 className="font-medium">{title}</h3>
            <p>{text}</p>
          </section>
        ))}
        <DialogFooter>
          <DialogClose render={<Button variant="secondary" />}>Not now</DialogClose>
          <DialogClose render={<Button />}>I agree</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
