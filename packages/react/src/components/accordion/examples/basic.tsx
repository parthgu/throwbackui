"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@throwbackui/react/accordion";

export default function AccordionBasic() {
  return (
    <Accordion defaultValue={["delivery"]} headingLevel={2} className="max-w-md">
      <AccordionItem value="delivery">
        <AccordionTrigger>Delivery</AccordionTrigger>
        <AccordionContent>
          Orders placed before noon leave the same day and arrive in two to four days.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionTrigger>Returns</AccordionTrigger>
        <AccordionContent>
          Send anything back within 30 days. The label is in the box, and it is free.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="care">
        <AccordionTrigger>Care</AccordionTrigger>
        <AccordionContent>Wash at 30 degrees and let it dry flat, away from the sun.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
