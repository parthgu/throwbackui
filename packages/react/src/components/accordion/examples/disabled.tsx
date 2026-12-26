"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@throwbackui/react/accordion";

export default function AccordionDisabled() {
  return (
    <Accordion className="max-w-md">
      <AccordionItem value="members">
        <AccordionTrigger>Members</AccordionTrigger>
        <AccordionContent>Maya, Jonas and four others can edit this project.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="transfer" disabled>
        <AccordionTrigger>Transfer the project (owners only)</AccordionTrigger>
        <AccordionContent>Choose who owns the project from now on.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
